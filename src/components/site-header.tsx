"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import Link from "next/link";
import { Clock3, MapPin, Menu, Phone, X, ChevronRight, ChevronDown, Search as SearchIcon } from "lucide-react";
import { MAIN_NAVIGATION, type NavigationItem } from "@/navigation";
import { getRouteByPath } from "@/routing/route-resolver";
import { PHONE_HREF, SITE_ADDRESS, SITE_HOURS, SITE_LOGO, SITE_PHONE } from "@/config/site";
import { searchSitePages } from "@/lib/site-search";
import { HomeCallModalTrigger } from "@/components/home/home-call-modal";



function VintagePhoneIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 64 64"
      role="img"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id="vintage-phone-red" x1="0" y1="0" x2="0.15" y2="1">
          <stop offset="0" stopColor="#ff6666" />
          <stop offset=".48" stopColor="#ed1829" />
          <stop offset="1" stopColor="#b90820" />
        </linearGradient>
        <linearGradient id="vintage-phone-shine" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity=".65" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Receiver rests horizontally across the top edge of the phone */}
      <path
        d="M12 5 C8 5 6 8 7 12 L9 18 C10 21 13 23 17 22 L24 20 C27 19 29 16 28 13 L27 10 H37 L36 13 C35 16 37 19 40 20 L47 22 C51 23 54 21 55 18 L57 12 C58 8 56 5 52 5 H45 C42 5 40 7 39 10 L38 12 H26 L25 10 C24 7 22 5 19 5 Z"
        fill="url(#vintage-phone-red)"
        stroke="#a4071c"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path d="M11 9 Q10 12 13 17 Q14 19 17 18 L22 17" fill="none" stroke="url(#vintage-phone-shine)" strokeWidth="2" strokeLinecap="round" />
      <path d="M42 17 L47 18 Q50 19 51 17 Q54 12 53 9" fill="none" stroke="url(#vintage-phone-shine)" strokeWidth="2" strokeLinecap="round" />

      {/* Body directly beneath the receiver */}
      <path
        d="M13 18 H51 C55 18 58 21 58 25 V52 C58 57 55 60 50 60 H14 C9 60 6 57 6 52 V25 C6 21 9 18 13 18 Z"
        fill="url(#vintage-phone-red)"
        stroke="#a4071c"
        strokeWidth="1.7"
      />
      <path d="M11 24 Q12 21 16 21 H48 Q52 21 53 24" fill="none" stroke="#ffaaa1" strokeWidth="2" strokeLinecap="round" opacity=".8" />
      <rect x="12" y="27" width="40" height="27" rx="4" fill="#a9001c" opacity=".32" />
      {Array.from({ length: 12 }, (_, index) => {
        const col = index % 3;
        const row = Math.floor(index / 3);
        return (
          <rect
            key={index}
            x={17 + col * 11}
            y={29 + row * 6}
            width="7"
            height="4.5"
            rx="1.2"
            fill="#fff3e9"
            stroke="#9e1422"
            strokeWidth=".55"
          />
        );
      })}
      <path d="M12 56 Q32 60 52 56" fill="none" stroke="#ff8b82" strokeWidth="1.3" strokeLinecap="round" opacity=".8" />
    </svg>
  );
}

function HeaderSearch({ onNavigate }: { onNavigate?: () => void }) {
  const [query, setQuery] = useState("");
  const results = useMemo(() => searchSitePages(query, 6), [query]);

  return (
    <div className="header-search">
      <form className="header-search__field" action="/search/" method="get" role="search">
        <button type="submit" aria-label="Искать"><SearchIcon size={19} aria-hidden="true" /></button>
        <input
          type="search"
          name="q"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Поиск по сайту"
          aria-label="Поиск по сайту"
        />
        {query && (
          <button type="button" onClick={() => setQuery("")} aria-label="Очистить поиск">
            <X size={16} />
          </button>
        )}
      </form>
      {query.trim().length >= 2 && (
        <div className="header-search__results" aria-live="polite">
          {results.length ? results.map((result) => (
            <Link key={result.path} href={result.path} onClick={onNavigate}>
              <span>{result.label}</span><ChevronRight size={16} aria-hidden="true" />
            </Link>
          )) : <p>По вашему запросу ничего не найдено</p>}
          <Link className="header-search__all" href={`/search/?q=${encodeURIComponent(query.trim())}`} onClick={onNavigate}>
            Все результаты поиска <ChevronRight size={16} aria-hidden="true" />
          </Link>
        </div>
      )}
    </div>
  );
}

function getNavigationLabel(href: NavigationItem["href"]): string {
  return getRouteByPath(href)?.label ?? href;
}

function NavigationLinks({ items, onNavigate, className }: { items: readonly NavigationItem[]; onNavigate?: () => void; className?: string }) {
  return (
    <div className={className}>
      {items.map((item) => (
        <div className="mobile-nav-group" key={`${item.href}-${getNavigationLabel(item.href)}`}>
          {item.children?.length ? (
            <details className="mobile-nav-dropdown">
              <summary><span>{getNavigationLabel(item.href)}</span><ChevronDown size={18} aria-hidden="true" /></summary>
              <div className="mobile-nav-submenu">
                <Link href={item.href} onClick={onNavigate}>{getNavigationLabel(item.href)}</Link>
                <NavigationLinks items={item.children} onNavigate={onNavigate} />
              </div>
            </details>
          ) : <Link href={item.href} onClick={onNavigate}><span>{getNavigationLabel(item.href)}</span><ChevronRight size={19} aria-hidden="true" /></Link>}
        </div>
      ))}
    </div>
  );
}

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuToggleRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLElement>(null);
  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const drawer = drawerRef.current;
    const menuToggle = menuToggleRef.current;
    const focusableSelector = 'a[href], button:not([disabled]), summary, [tabindex]:not([tabindex="-1"])';
    const getFocusableElements = () =>
      Array.from(drawer?.querySelectorAll<HTMLElement>(focusableSelector) ?? [])
        .filter((element) => element.getAttribute("aria-hidden") !== "true");

    getFocusableElements()[0]?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        return;
      }

      if (event.key !== "Tab") return;

      const focusable = getFocusableElements();
      if (focusable.length === 0) {
        event.preventDefault();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
      menuToggle?.focus();
    };
  }, [menuOpen]);

  const mobileMenu =
    menuOpen && typeof document !== "undefined"
      ? createPortal(
          <>
            <button
              className="aibolit-mobile-backdrop"
              type="button"
              aria-label="Закрыть меню"
              onClick={closeMenu}
            />
            <nav
              ref={drawerRef}
              className="aibolit-mobile-drawer mobile-nav-panel"
              id="mobile-navigation"
              aria-label="Мобильная навигация"
              aria-modal="true"
              role="dialog"
            >
              <div className="mobile-nav-heading mobile-nav-heading--compact">
                <button
                  className="mobile-nav-close"
                  type="button"
                  onClick={closeMenu}
                  aria-label="Закрыть меню"
                >
                  <X size={25} />
                </button>
              </div>

              <div className="mobile-nav-search"><HeaderSearch onNavigate={closeMenu} /></div>
              <NavigationLinks items={MAIN_NAVIGATION} onNavigate={closeMenu} className="mobile-nav-links" />

              <div className="mobile-nav-call"><HomeCallModalTrigger variant="header" onOpen={closeMenu} /></div>

              <a
                className="mobile-nav-phone"
                href={PHONE_HREF}
                onClick={closeMenu}
              >
                <VintagePhoneIcon className="phone-link__icon" /> {SITE_PHONE}
              </a>
            </nav>
          </>,
          document.body,
        )
      : null;

  return (
    <>
      <header className="site-header" id="top">
        <div className="topline">
          <div className="container topline-inner">
            <span><MapPin size={15} /> г. {SITE_ADDRESS.city}, {SITE_ADDRESS.street}</span>
            <span className="hours"><Clock3 size={15} /> {SITE_HOURS.weekdays} · {SITE_HOURS.saturday}</span>
            <div className="topline-search"><HeaderSearch /></div>
          </div>
        </div>

        <div className="container header-main">
          <Link className="brand" href="/" aria-label="Айболит — главная">
            <Image
              src={SITE_LOGO}
              alt="Логотип детской медицинской службы «Айболит» — педиатрия в Томске"
              title="Айболит — детская медицинская служба, вызов педиатра на дом в Томске"
              width={431}
              height={147}
              priority
              unoptimized
              className="brand__logo"
            />
          </Link>

          <nav className="main-nav" aria-label="Основная навигация">
            {MAIN_NAVIGATION.map((item) => (
              <div className={item.children ? "main-nav-item has-dropdown" : "main-nav-item"} key={`${item.href}-${getNavigationLabel(item.href)}`}>
                <Link href={item.href}>
                  {getNavigationLabel(item.href)}
                  {item.children && <ChevronDown size={14} aria-hidden="true" />}
                </Link>
                {item.children && (
                  <div className="main-nav-dropdown">
                    {item.children.map((child) => (
                      <div className="main-nav-subgroup" key={`${child.href}-${getNavigationLabel(child.href)}`}>
                        <Link href={child.href}>{getNavigationLabel(child.href)}</Link>
                        {child.children?.length ? <div className="main-nav-dropdown main-nav-dropdown--nested">{child.children.map((nested) => <Link key={`${nested.href}-${getNavigationLabel(nested.href)}`} href={nested.href}>{getNavigationLabel(nested.href)}</Link>)}</div> : null}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>

          <div className="header-call-desktop"><HomeCallModalTrigger variant="header" /></div>

          <a
            className="phone-link"
            href={PHONE_HREF}
          >
            <VintagePhoneIcon className="phone-link__icon" /> {SITE_PHONE}
          </a>

          <button
            ref={menuToggleRef}
            className="mobile-menu-toggle"
            type="button"
            aria-label={menuOpen ? "Закрыть меню" : "Открыть меню"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={25} /> : <Menu size={25} />}
            
          </button>
        </div>
      </header>
      {mobileMenu}
    </>
  );
}
