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
        <linearGradient id="vintage-phone-red" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ff5555" />
          <stop offset="1" stopColor="#b90920" />
        </linearGradient>
      </defs>
      <path d="M12 12 C9 8 11 4 16 3 L22 2 C26 1 29 4 30 8 L32 14 L25 20 L19 17 C16 19 14 22 15 25 L18 31 C20 34 23 36 26 37 L32 32 L38 35 L37 43 C36 48 32 50 28 48 C15 42 7 32 5 20 C4 16 7 13 12 12Z" fill="url(#vintage-phone-red)" stroke="#a90c20" strokeWidth="1.5" transform="translate(9 1) scale(1.05)" />
      <rect x="8" y="24" width="48" height="35" rx="7" fill="url(#vintage-phone-red)" stroke="#a90c20" strokeWidth="1.5" />
      <rect x="13" y="28" width="38" height="27" rx="4" fill="#d7192d" opacity=".55" />
      {Array.from({ length: 12 }, (_, index) => {
        const col = index % 3;
        const row = Math.floor(index / 3);
        return <rect key={index} x={17 + col * 11} y={31 + row * 6} width="6" height="4" rx="1" fill="#fff1e8" stroke="#9e1422" strokeWidth=".5" />;
      })}
      <path d="M5 57 Q32 63 59 57" fill="none" stroke="#9e1422" strokeWidth="2" strokeLinecap="round" />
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
