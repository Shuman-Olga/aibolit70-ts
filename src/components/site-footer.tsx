import Image from "next/image";
import Link from "next/link";
import { ArrowUp, Clock3, MapPin, Phone, ArrowUpRight } from "lucide-react";
import { ROUTES } from "@/routing/paths";
import {
  PHONE_HREF, SITE_ADDRESS, SITE_HOURS, SITE_PHONE, SITE_SOCIAL,
} from "@/config/site";

const mapUrl = "https://yandex.ru/maps/?text=%D1%83%D0%BB.%20%D0%93%D0%B5%D1%80%D1%86%D0%B5%D0%BD%D0%B0%2068%2C%20%D0%A2%D0%BE%D0%BC%D1%81%D0%BA";

export function SiteFooter() {
  return (
    <>
      <section className="footer-contact" aria-labelledby="footer-contact-title">
        <div className="container footer-contact__inner">
          <div className="footer-contact__details">
            <div className="footer-contact__heading">
              <span className="footer-contact__eyebrow">Детская медицинская служба «Айболит»</span>
              <h2 id="footer-contact-title">Мы всегда на связи</h2>
              <p className="footer-contact__intro">Помогаем заботиться о здоровье детей в Томске. Позвоните нам, чтобы уточнить детали и вызвать врача на дом.</p>
            </div>
            <div className="footer-contact__item">
              <MapPin size={22} aria-hidden="true" />
              <p>{SITE_ADDRESS.city}, {SITE_ADDRESS.street}</p>
            </div>
            <div className="footer-contact__item">
              <Clock3 size={22} aria-hidden="true" />
              <p>{SITE_HOURS.weekdays}<br />{SITE_HOURS.saturday}</p>
            </div>
            <a className="footer-contact__phone" href={PHONE_HREF}>
              <Phone size={19} aria-hidden="true" /><span>{SITE_PHONE}</span>
            </a>
          </div>
          <div className="footer-map">
            <iframe
              title="Расположение детской медицинской службы «Айболит» в Томске"
              src="https://yandex.ru/map-widget/v1/?text=%D1%83%D0%BB.%20%D0%93%D0%B5%D1%80%D1%86%D0%B5%D0%BD%D0%B0%2068%2C%20%D0%A2%D0%BE%D0%BC%D1%81%D0%BA&z=16"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
            <a className="footer-map__label" href={mapUrl} target="_blank" rel="noreferrer">Мы находимся в Томске · Открыть карту <ArrowUpRight size={14} aria-hidden="true" /></a>
          </div>
        </div>
      </section>

      <footer className="site-footer site-footer--wave">
        <svg className="site-footer__wave" viewBox="0 0 1440 130" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 42C85 8 155 4 245 28C335 52 380 78 485 54C590 30 620 -2 735 8C850 18 900 62 1005 48C1110 34 1150 -4 1255 12C1330 24 1385 58 1440 36V130H0Z" fill="#BAECDB" />
          <path d="M0 70C115 46 190 66 285 92C380 118 460 116 555 80C650 44 720 30 820 52C920 74 980 112 1085 94C1190 76 1270 32 1360 48C1395 54 1420 66 1440 62V130H0Z" fill="#EBF8F1" />
          <path d="M0 96C90 72 160 88 245 112C330 136 405 126 490 100C575 74 640 70 720 92C800 114 850 142 950 118C1050 94 1115 62 1210 78C1305 94 1365 112 1440 92V130H0Z" fill="#3CB197" />
        </svg>

        <div className="container footer-main">
          <div className="footer-brand-block">
            <Link className="footer-brand" href="/" aria-label="Айболит — главная">
              <Image
                className="footer-brand__chick"
                src="/images/about/about-chick-hatching-egg.png"
                alt="Декоративный цыплёнок в образе врача"
                title="Декоративный цыплёнок — персонаж детской медицинской службы «Айболит»"
                width={84}
                height={76}
                priority={false}
              />
              <span><strong>Айболит</strong><small>Детская медицинская служба</small></span>
            </Link>
            <p className="footer-brand-block__text">Внимательная медицинская помощь детям и поддержка родителей в Томске.</p>
            <a className="footer-social-link" href={SITE_SOCIAL[0]} target="_blank" rel="noreferrer" aria-label="Айболит во ВКонтакте">
              <span aria-hidden="true">vk</span><span>Мы ВКонтакте</span><ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </div>

          <nav className="footer-column" aria-label="Основные разделы">
            <h2>О клинике</h2>
            <Link href={ROUTES.about}>О нас</Link>
            <Link href={ROUTES.services}>Услуги и цены</Link>
            <Link href={ROUTES.pediatricianHome}>Вызов педиатра на дом</Link>
            <Link href={ROUTES.pediatrician}>Приём педиатра</Link>
            <Link href={ROUTES.doctors}>Наши врачи</Link>
            <Link href={ROUTES.observationPrograms}>Программы наблюдения</Link>
            <Link href={ROUTES.checkUp}>Детские чек-апы</Link>
            <Link href={ROUTES.contacts}>Контакты</Link>
          </nav>

          <nav className="footer-column" aria-label="Информация для пациентов">
            <h2>Пациентам</h2>
            <Link href={ROUTES.prices}>Прайс-лист</Link>
            <Link href={ROUTES.reviews}>Отзывы</Link>
            <Link href={ROUTES.preparationRules}>Правила подготовки</Link>
            <Link href={ROUTES.specialists}>Сведения о специалистах</Link>
            <Link href={ROUTES.taxDeduction}>Налоговый вычет</Link>
            <Link href={ROUTES.licenses}>Лицензии</Link>
          </nav>

          <nav className="footer-column" aria-label="Полезные ссылки">
            <h2>Полезное</h2>
            <Link href={ROUTES.blog}>Блог о здоровье детей</Link>
            <Link href={ROUTES.siteMap}>Карта сайта</Link>
            <Link href={ROUTES.documents}>Документы</Link>
            <Link href={ROUTES.legalInformation}>Правовая информация</Link>
            <Link href={ROUTES.personalDataPolicy}>Политика обработки персональных данных</Link>
          </nav>

          <div className="footer-bottom">
            <p>© 2001–{new Date().getFullYear()} Детская медицинская служба «Айболит». Все права защищены.</p>
            <a className="footer-back-to-top" href="#top" aria-label="Наверх">
              <ArrowUp size={19} strokeWidth={2.5} aria-hidden="true" />
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
