import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { PATIENT_REVIEWS } from "@/data/patient-reviews";
import styles from "@/app/home.module.scss";

export function HomeReviews() {
  const featuredReviews = PATIENT_REVIEWS.slice(-2).reverse();

  return (
    <section className={styles.reviewsSection} aria-labelledby="reviews-title">
      <div className={`container ${styles.reviewsInner}`}>
        <div className={styles.reviewsIntro}>
          <h2 id="reviews-title">Нам доверяют<br /><em>самое важное</em></h2>
          <p>Публикуем отзывы родителей о работе наших врачей и детской медицинской службы «Айболит».</p>
          <div className={styles.reviewsActions}>
            <Link className={styles.reviewSourceLink} href="/pacientam/otzyvy/">
              Все отзывы <ArrowRight size={17} />
            </Link>
            <Link className={styles.reviewSourceLink} href="/kontakty/">
              Контакты службы <ArrowRight size={17} />
            </Link>
          </div>
        </div>
        <div className={styles.reviewsContent}>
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
