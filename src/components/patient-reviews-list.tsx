"use client";

import { useMemo, useState } from "react";
import type { PatientReview } from "@/data/patient-reviews";

const REVIEWS_PER_PAGE = 8;

function parseReviewDate(value: string): number {
  const [day, month, year] = value.split(".").map(Number);
  return new Date(year, month - 1, day).getTime();
}

export function PatientReviewsList({
  reviews,
  maxReviews,
}: {
  reviews: PatientReview[];
  maxReviews?: number;
}) {
  const [currentPage, setCurrentPage] = useState(1);
  const sortedReviews = useMemo(
    () => [...reviews].sort((a, b) => parseReviewDate(b.date) - parseReviewDate(a.date)),
    [reviews]
  );
  const displayedReviews = typeof maxReviews === "number"
    ? sortedReviews.slice(0, maxReviews)
    : sortedReviews;
  const pageCount = Math.ceil(displayedReviews.length / REVIEWS_PER_PAGE);
  const safePage = Math.min(currentPage, Math.max(pageCount, 1));
  const startIndex = (safePage - 1) * REVIEWS_PER_PAGE;
  const visibleReviews = displayedReviews.slice(startIndex, startIndex + REVIEWS_PER_PAGE);

  if (sortedReviews.length === 0) return null;

  return (
    <>
      <section className="review-ratings" aria-label="Рейтинги на внешних площадках">
        <div className="review-ratings__heading">
          <h2>Оценки пациентов</h2>
          <p>Рейтинги приведены отдельно по каждой площадке и не объединяются в одну среднюю оценку.</p>
        </div>
        <div className="review-ratings__grid">
          <a className="review-rating" href="https://prodoctorov.ru/tomsk/lpu/45092-doktor-aybolit/" target="_blank" rel="noopener noreferrer">
            <span className="review-rating__label">Клиника · ПроДокторов</span>
            <strong className="review-rating__value">3,6 <span>/ 5</span></strong>
            <span className="review-rating__stars" aria-label="3,6 из 5">★★★<span>★★</span></span>
            <span className="review-rating__count">29 отзывов · Открыть источник ↗</span>
          </a>
          <a className="review-rating" href="https://doctu.ru/tomsk/clinic/klinika-ajbolit/reviews" target="_blank" rel="noopener noreferrer">
            <span className="review-rating__label">Клиника · Doctu</span>
            <strong className="review-rating__value">4,6 <span>/ 5</span></strong>
            <span className="review-rating__stars" aria-label="4,6 из 5">★★★★★</span>
            <span className="review-rating__count">41 отзыв · Открыть источник ↗</span>
          </a>
          <a className="review-rating" href="https://prodoctorov.ru/tomsk/lpu/45092-doktor-aybolit/" target="_blank" rel="noopener noreferrer">
            <span className="review-rating__label">Шевченко А. Н. · ПроДокторов</span>
            <strong className="review-rating__value">4,8 <span>/ 5</span></strong>
            <span className="review-rating__stars" aria-label="4,8 из 5">★★★★★</span>
            <span className="review-rating__count">14 отзывов · Открыть источник ↗</span>
          </a>
          <a className="review-rating" href="https://prodoctorov.ru/tomsk/lpu/45092-doktor-aybolit/" target="_blank" rel="noopener noreferrer">
            <span className="review-rating__label">Садовникова Е. Г. · ПроДокторов</span>
            <strong className="review-rating__value">3,4 <span>/ 5</span></strong>
            <span className="review-rating__stars" aria-label="3,4 из 5">★★★<span>★★</span></span>
            <span className="review-rating__count">6 отзывов · Открыть источник ↗</span>
          </a>
        </div>
      </section>
      <section className="patient-reviews" aria-label="Отзывы пациентов" aria-live="polite">
        {visibleReviews.map((review, index) => (
          <article className="patient-review" key={`${review.date}-${review.author}-${review.doctor}-${startIndex + index}`}>
            <div className="patient-review__meta">
              <span className="patient-review__author">
                <strong>{review.author}</strong>
                <span className="patient-review__bubble" aria-hidden="true">
                  <svg viewBox="0 0 48 48" focusable="false">
                    <path d="M8 10.5A5.5 5.5 0 0 1 13.5 5h21A5.5 5.5 0 0 1 40 10.5v17a5.5 5.5 0 0 1-5.5 5.5H22l-9.5 8v-8.1A5.5 5.5 0 0 1 8 27.5v-17Z" />
                    <circle cx="17" cy="19" r="2" />
                    <circle cx="24" cy="19" r="2" />
                    <circle cx="31" cy="19" r="2" />
                  </svg>
                </span>
              </span>
              <time dateTime={review.date.split(".").reverse().join("-")}>{review.date}</time>
            </div>
            <div className="patient-review__body">
              <div className="patient-review__copy">
                <div className="patient-review__source-row">
                  <span className="patient-review__stars" role="img" aria-label="Оценка 5 из 5">★★★★★</span>
                  <span className="patient-review__source">Отзыв на ПроДокторов</span>
                </div>
                <p>{review.text}</p>
              </div>

            </div>
            <div className="patient-review__footer">
              <span className="patient-review__doctor">Отзыв о: {review.doctor}</span>
            </div>
          </article>
        ))}
      </section>

      {!maxReviews && (
        <nav className="reviews-pagination" aria-label="Страницы отзывов">
          <p className="reviews-pagination__count">
            Показаны {startIndex + 1}–{Math.min(startIndex + REVIEWS_PER_PAGE, displayedReviews.length)} из {displayedReviews.length} отзывов
          </p>
        <div className="reviews-pagination__controls">
          <button
            className="reviews-pagination__arrow"
            type="button"
            onClick={() => setCurrentPage((page) => Math.max(1, page - 1))}
            disabled={safePage === 1}
            aria-label="Предыдущая страница"
          >
            Назад
          </button>
          {Array.from({ length: pageCount }, (_, index) => index + 1).map((page) => (
            <button
              className={`reviews-pagination__page${page === safePage ? " is-active" : ""}`}
              type="button"
              key={page}
              onClick={() => setCurrentPage(page)}
              aria-label={`Страница ${page}`}
              aria-current={page === safePage ? "page" : undefined}
            >
              {page}
            </button>
          ))}
          <button
            className="reviews-pagination__arrow"
            type="button"
            onClick={() => setCurrentPage((page) => Math.min(pageCount, page + 1))}
            disabled={safePage === pageCount}
            aria-label="Следующая страница"
          >
            Вперёд
          </button>
        </div>
        </nav>
      )}
    </>
  );
}
