"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Search, ArrowUpRight, Sparkles, X } from "lucide-react";
import { searchSitePages } from "@/lib/site-search";

const popularQueries = [
  "вызов педиатра",
  "справка в бассейн",
  "чек-ап",
  "вакцинация",
  "программы наблюдения",
];

export function SiteSearchPage() {
  const [query, setQuery] = useState("");
  const normalizedQuery = query.trim();
  const results = searchSitePages(normalizedQuery);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setQuery(params.get("q") ?? "");
  }, []);

  return (
    <section className="site-search-page" aria-labelledby="site-search-title">
      <div className="site-search-page__hero">
        <div className="site-search-page__intro">
          <span className="site-search-page__eyebrow">
            <Sparkles size={14} aria-hidden="true" />
            Поиск по сайту
          </span>
          <h2 id="site-search-title">Чем мы можем помочь?</h2>
          <p>
            Найдите нужную услугу, врача, программу наблюдения или полезную
            информацию для родителей.
          </p>
        </div>

        <form className="site-search-page__form" action="/search/" method="get" role="search">
          <Search className="site-search-page__form-icon" size={22} aria-hidden="true" />
          <input
            type="search"
            name="q"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Например, справка в бассейн"
            aria-label="Поиск по сайту"
          />
          {query && (
            <button
              className="site-search-page__clear"
              type="button"
              onClick={() => setQuery("")}
              aria-label="Очистить запрос"
            >
              <X size={18} aria-hidden="true" />
            </button>
          )}
          <button className="site-search-page__submit" type="submit">
            <Search size={18} aria-hidden="true" />
            <span>Найти</span>
          </button>
        </form>

        {!normalizedQuery && (
          <div className="site-search-page__popular">
            <span>Популярное:</span>
            <div>
              {popularQueries.map((item) => (
                <button type="button" key={item} onClick={() => setQuery(item)}>
                  {item}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {normalizedQuery.length >= 2 ? (
        <div className="site-search-page__results" aria-live="polite">
          <div className="site-search-page__results-heading">
            <div>
              <span>Результаты поиска</span>
              <h3>По запросу «{normalizedQuery}»</h3>
            </div>
            <strong>{results.length}</strong>
          </div>
          {results.length ? (
            <div className="site-search-page__result-list">
              {results.map((result, index) => (
                <Link className="site-search-page__result" href={result.path} key={result.path}>
                  <span className="site-search-page__result-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="site-search-page__result-copy">
                    <strong>{result.label}</strong>
                    <small>{result.excerpt}</small>
                  </span>
                  <span className="site-search-page__result-arrow">
                    <ArrowUpRight size={19} aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          ) : (
            <div className="site-search-page__empty">
              <span className="site-search-page__empty-icon">
                <Search size={24} aria-hidden="true" />
              </span>
              <h3>Ничего не найдено</h3>
              <p>Попробуйте изменить формулировку или выбрать один из популярных запросов.</p>
              <div className="site-search-page__empty-tags">
                {popularQueries.slice(0, 3).map((item) => (
                  <button type="button" key={item} onClick={() => setQuery(item)}>
                    {item}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      ) : normalizedQuery.length === 1 ? (
        <p className="site-search-page__tip">Введите ещё хотя бы один символ, чтобы начать поиск.</p>
      ) : (
        <div className="site-search-page__note">
          <span><Search size={17} aria-hidden="true" /></span>
          Поиск поможет быстро перейти к нужному разделу сайта.
        </div>
      )}
    </section>
  );
}
