import Image from "next/image";
import Link from "next/link";
import { ArrowRight, HousePlus, MapPin, Stethoscope } from "lucide-react";
import { ROUTES } from "@/routing/paths";
import styles from "@/app/home.module.scss";

export function HomeTrust() {
  return (
      <section className={`container ${styles.trustSection}`} aria-labelledby="trust-title">
              <div className={styles.trustCopy}>
                <h2 id="trust-title">Рядом с семьёй<br /><em>с 2001 года</em></h2>
                <p>«Айболит» — детская медицинская служба в Томске. Помогаем родителям организовать медицинскую помощь ребёнку: от вызова педиатра на дом до консультаций детских специалистов.</p>
                <Link href={ROUTES.about} className={styles.secondary}>Подробнее о службе <ArrowRight size={17} /></Link>
              </div>
              <div className={styles.trustFacts}>
                <div className={styles.trustFact}><span className={styles.trustFactIcon}><HousePlus size={22} /></span><strong>На дому</strong><span>вызов детского врача</span></div>
                <div className={styles.trustFactImage} aria-hidden="true"><Image src="/images/home/detskii_vrach_rebenok.webp" alt="Детский врач рядом с ребёнком" width={1305} height={1205} sizes="(max-width: 720px) 45vw, 22vw" /></div>
                <div className={styles.trustFact}><span className={styles.trustFactIcon}><Stethoscope size={22} /></span><strong>Специалисты</strong><span>детские направления</span></div>
                <div className={styles.trustFact}><span className={styles.trustFactIcon}><MapPin size={22} /></span><strong>Томск и пригород</strong><span>уточняйте адрес выезда</span></div>
              </div>
            </section>
  );
}
