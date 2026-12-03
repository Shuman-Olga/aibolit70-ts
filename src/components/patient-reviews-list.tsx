"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import type { PatientReview } from "@/data/patient-reviews";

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
              <Image
                src="/images/chick-doctor-review.png"
                alt=""
                width={104}
                height={156}
                className="patient-review__illustration"
                aria-hidden="true"
              />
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
