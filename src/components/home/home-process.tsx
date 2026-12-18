import { ArrowRight, Phone } from "lucide-react";
import { HomeCallModalTrigger } from "@/components/home/home-call-modal";
import { PHONE_HREF } from "@/config/site";
import styles from "@/app/home.module.scss";

const PROCESS_STEPS = [
  { number: "1", title: "Свяжитесь с нами", text: "Позвоните в службу или оставьте онлайн-заявку на вызов врача." },
  { number: "2", title: "Уточним детали", text: "Обсудим адрес, необходимого специалиста и возможность выезда." },
  { number: "3", title: "Согласуем визит", text: "Подберём доступное время и расскажем, как подготовиться к приёму." },
] as const;
const phoneHref = PHONE_HREF;

export function HomeProcess() {
  return (
    <section className={styles.processSection} aria-labelledby="process-title">
      <div className={`container ${styles.processInner}`}>
        <div className={styles.sectionHeading}>
          <h2 id="process-title">Как вызвать <em>врача</em></h2>
          <p>Выберите удобный способ: позвоните нам или отправьте форму вызова врача.</p>
        </div>
        <ol className={styles.processGrid}>
          {PROCESS_STEPS.map((step) => (
              <li className={styles.processCard} key={step.number}>
                <div className={styles.processCardTop}>
                  <span className={styles.processNumber}>{step.number}</span>
                </div>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
          ))}
        </ol>
        <div className={styles.processAction}>
          <a className={styles.primary} href={phoneHref}><Phone size={18} /> Позвонить в «Айболит» <ArrowRight size={18} /></a>
          <HomeCallModalTrigger variant="secondary" icon="stethoscope" />
        </div>
      </div>
    </section>
  );
}
