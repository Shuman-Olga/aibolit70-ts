"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Search, ArrowRight } from "lucide-react";
import { searchSitePages } from "@/lib/site-search";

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
      <p className="site-search-page__eyebrow">Навигация по материалам</p>
      <h2 id="site-search-title">Что вы ищете?</h2>
      <p className="site-search-page__intro">
        Найдите нужную услугу, врача, программу наблюдения или информацию для родителей.
      </p>

      <form className="site-search-page__form" action="/search/" method="get" role="search">
        <Search size={21} aria-hidden="true" />
        <input
          type="search"
          name="q"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Например: справка в бассейн, педиатр, вакцинация"
          aria-label="Поиск по сайту"
        />
        {query && (
          <button type="button" onClick={() => setQuery("")} aria-label="Очистить запрос">
            Очистить
          </button>
        )}
        <button className="site-search-page__submit" type="submit">Найти</button>
      </form>

      {normalizedQuery.length >= 2 ? (
        <div className="site-search-page__results" aria-live="polite">
          <p className="site-search-page__count">
            {results.length ? `Найдено страниц: ${results.length}` : "По вашему запросу ничего не найдено"}
          </p>
          {results.map((result) => (
            <Link className="site-search-page__result" href={result.path} key={result.path}>
              <span>
                <strong>{result.label}</strong>
                <small>{result.excerpt}</small>
              </span>
              <ArrowRight size={19} aria-hidden="true" />
            </Link>
          ))}
          {!results.length && (
            <p className="site-search-page__hint">
              Попробуйте изменить запрос или ввести одно-два ключевых слова.
            </p>
          )}
        </div>
      ) : (
        <div className="site-search-page__suggestions">
          <span>Популярные запросы:</span>
          {["вызов педиатра", "справка в бассейн", "чек-ап", "вакцинация", "программы наблюдения"].map((item) => (
            <button type="button" key={item} onClick={() => setQuery(item)}>{item}</button>
          ))}
        </div>
      )}
    </section>
  );
}
