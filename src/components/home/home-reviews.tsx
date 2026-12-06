import { ArrowRight } from "lucide-react";
import { PATIENT_REVIEWS } from "@/data/patient-reviews";
import styles from "@/app/home.module.scss";

export function HomeReviews() {
  const featuredReviews = PATIENT_REVIEWS.slice(-2).reverse();

  return (
    <section className={styles.reviewsSection} aria-labelledby="reviews-title">
      <div className={`container ${styles.reviewsInner}`}>
        <div className={styles.reviewsIntro}>
          <p className={styles.sectionEyebrow}>Отзывы родителей</p>
          <h2 id="reviews-title">Нам доверяют <em>самое важное</em></h2>
          <p>Публикуем отзывы родителей о работе наших врачей и детской медицинской службы «Айболит».</p>
          <a className={styles.reviewSourceLink} href="/pacientam/otzyvy/">
            Все отзывы <ArrowRight size={17} />
          </a>
        </div>
        <div className={styles.reviewsContent}>
          <div className={styles.ratingCard}>
            <span className={styles.ratingLabel}>Отзывы пациентов</span>
            <div className={styles.ratingValue}>{PATIENT_REVIEWS.length}</div>
            <span className={styles.ratingCount}>Опубликовано на сайте</span>
            <span className={styles.ratingSource}>Отзывы с указанием даты и врача</span>
          </div>
          <div className={styles.reviewCards}>
            {featuredReviews.map((review) => (
              <article className={styles.reviewCard} key={`${review.date}-${review.author}`}>
                <div className={styles.reviewCardTop}>
                  <span>{review.date}</span>
                </div>
                <div className={styles.reviewStars} role="img" aria-label="Оценка 5 из 5">
                  ★★★★★
                </div>
                <p>«{review.text}»</p>
                <strong>{review.author}</strong>
                <span className={styles.reviewDoctor}>Отзыв о {review.doctor}</span>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
