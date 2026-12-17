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
        <linearGradient id="vintage-phone-red" x1="0" y1="0" x2="0.9" y2="1">
          <stop offset="0" stopColor="#ff7770" />
          <stop offset=".42" stopColor="#ef2635" />
          <stop offset="1" stopColor="#a8071d" />
        </linearGradient>
        <linearGradient id="vintage-phone-gloss" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity=".55" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Classic curved handset */}
      <path
        d="M12 15 C9 12 10 7 14 5 L20 2 C24 0 28 2 30 6 L33 13 L27 19 L21 16 C18 17 16 19 16 22 L48 22 C48 19 46 17 43 16 L37 19 L31 13 L34 6 C36 2 40 0 44 2 L50 5 C54 7 55 12 52 15 L47 22 H17 Z"
        fill="url(#vintage-phone-red)"
        stroke="#a8071d"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path d="M15 8 L21 5 Q24 4 26 8" fill="none" stroke="url(#vintage-phone-gloss)" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M39 8 Q42 4 45 5 L50 8" fill="none" stroke="url(#vintage-phone-gloss)" strokeWidth="2.2" strokeLinecap="round" />

      {/* Rounded, slightly tapered telephone base */}
      <path
        d="M13 20 H51 C55 20 57 23 57 27 V51 C57 56 54 59 49 59 H15 C10 59 7 56 7 51 V27 C7 23 9 20 13 20 Z"
        fill="url(#vintage-phone-red)"
        stroke="#a8071d"
        strokeWidth="1.7"
      />
      <path d="M12 27 Q12 23 16 23 H48 Q52 23 52 27" fill="none" stroke="#ffaaa1" strokeWidth="2" strokeLinecap="round" opacity=".8" />
      <rect x="13" y="27" width="38" height="27" rx="4" fill="#a90b21" opacity=".34" />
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
      <path d="M12 56 Q32 60 52 56" fill="none" stroke="#ff8b82" strokeWidth="1.5" strokeLinecap="round" opacity=".85" />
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
