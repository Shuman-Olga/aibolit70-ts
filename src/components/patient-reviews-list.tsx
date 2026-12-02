"use client";

import { useMemo, useState } from "react";
import type { PatientReview } from "@/data/patient-reviews";

function ReviewChickIllustration() {
  return (
    <span className="patient-review__illustration" aria-hidden="true">
      <svg viewBox="0 0 120 132" focusable="false">
        <ellipse cx="60" cy="119" rx="43" ry="8" fill="#cdebdc" />
        <path d="M32 62c-7-10-5-27 4-38 8-10 20-14 32-11 15 3 26 17 26 34 0 21-14 37-34 39-12 1-22-7-28-24Z" fill="#ffd95e" stroke="#eebd39" strokeWidth="3" />
        <path d="M48 13c-5-11 5-15 10-5 5-10 15-6 10 5" fill="#f28a48" stroke="#e66d38" strokeWidth="2" strokeLinecap="round" />
        <ellipse cx="47" cy="45" rx="5" ry="7" fill="#fff" /><ellipse cx="76" cy="45" rx="5" ry="7" fill="#fff" />
        <circle cx="48" cy="46" r="3" fill="#344b45" /><circle cx="77" cy="46" r="3" fill="#344b45" />
        <path d="m57 55 13 0-7 9Z" fill="#f28b36" stroke="#df762e" strokeWidth="2" strokeLinejoin="round" />
        <path d="M35 76c-8 9-9 24-5 34h61c4-10 3-25-5-34-13 8-37 8-51 0Z" fill="#fff" stroke="#b9d8ca" strokeWidth="3" />
        <path d="M59 79v28m0-14 13 12" fill="none" stroke="#7ab99a" strokeWidth="3" strokeLinecap="round" />
        <path d="M49 78 60 92l11-14" fill="#eaf7ef" stroke="#b9d8ca" strokeWidth="2" />
        <path d="M35 91 22 103m63-12 12 10" stroke="#ffd95e" strokeWidth="8" strokeLinecap="round" />
        <path d="M43 111 38 119m38-8 5 8" stroke="#ed9b37" strokeWidth="5" strokeLinecap="round" />
        <path d="M87 18c5-7 15-4 15 4 0 7-15 16-15 16S72 29 72 22c0-8 10-11 15-4Z" fill="#a8d9bf" opacity=".8" />
        <path d="M17 52c-4-7-13-5-13 2 0 6 13 13 13 13s13-7 13-13c0-7-9-9-13-2Z" fill="none" stroke="#9bd2b6" strokeWidth="3" />
      </svg>
    </span>
  );
}

const REVIEWS_PER_PAGE = 8;

function parseReviewDate(value: string): number {
  const [day, month, year] = value.split(".").map(Number);
  return new Date(year, month - 1, day).getTime();
}

export function PatientReviewsList({ reviews }: { reviews: PatientReview[] }) {
  const [currentPage, setCurrentPage] = useState(1);
  const sortedReviews = useMemo(
    () => [...reviews].sort((a, b) => parseReviewDate(b.date) - parseReviewDate(a.date)),
    [reviews]
  );
  const pageCount = Math.ceil(sortedReviews.length / REVIEWS_PER_PAGE);
  const safePage = Math.min(currentPage, Math.max(pageCount, 1));
  const startIndex = (safePage - 1) * REVIEWS_PER_PAGE;
  const visibleReviews = sortedReviews.slice(startIndex, startIndex + REVIEWS_PER_PAGE);

  if (sortedReviews.length === 0) return null;

  return (
    <>
      <section className="patient-reviews" aria-label="Отзывы пациентов" aria-live="polite">
        {visibleReviews.map((review, index) => (
          <article className="patient-review" key={`${review.date}-${review.author}-${review.doctor}-${startIndex + index}`}>
            <div className="patient-review__meta">
              <strong>{review.author}</strong>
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
              <ReviewChickIllustration />
            </div>
            <div className="patient-review__footer">
              <span className="patient-review__doctor">Отзыв о: {review.doctor}</span>
              <span className="patient-review__heart" aria-hidden="true">
                <svg viewBox="0 0 48 48" focusable="false">
                  <path d="M24 39S6 28 6 16.8C6 8.5 16.2 5 24 14c7.8-9 18-5.5 18 2.8C42 28 24 39 24 39Z" />
                  <path d="M11 24h8l4-7 5 14 4-7h5" />
                </svg>
              </span>
            </div>
          </article>
        ))}
      </section>

      <nav className="reviews-pagination" aria-label="Страницы отзывов">
        <p className="reviews-pagination__count">
          Показаны {startIndex + 1}–{Math.min(startIndex + REVIEWS_PER_PAGE, sortedReviews.length)} из {sortedReviews.length} отзывов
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
    </>
  );
}
