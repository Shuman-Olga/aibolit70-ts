import Image from "next/image";
import Link from "next/link";
import type { PageContentKey } from "@/types/content";
import { MIGRATED_PAGES } from "@/data/migrated-pages";
import { PatientReviewsList } from "@/components/patient-reviews-list";
import { HomeCallModalTrigger } from "@/components/home/home-call-modal";
import { routes } from "@/routing/route-registry";
import { ROUTES } from "@/routing/paths";

const siteMapGroups: { title: string; keys: PageContentKey[] }[] = [
  { title: "О нас", keys: ["About", "ControllingOrgan", "Licenses", "Documents", "OurPartners", "PravovyInformation", "Vacancies"] },
  { title: "Педиатры", keys: ["Doctors", "DoctorSadovnikova", "DoctorPetuhova", "DoctorShevchenko", "DoctorOstrouhova"] },
  { title: "Программы наблюдения", keys: ["Programs", "ProgramOne", "ProgramTwo", "ProgramThree"] },
  { title: "Услуги", keys: ["ChekUp", "Uslugi", "DoctorNaDom", "Pediatr", "MedicalCertificates", "SanatornoKurortnayaKarta", "SpravkavShkolu", "SpravkavDetskiiSad", "SpravkavBassein", "SpravkavZdorove", "SpravkaForma026u", "MedicinskayaSpravka079u"] },
  { title: "Пациентам", keys: ["ForPatients", "Prices", "SposobyOplaty", "LekarstvennoeObespechenie", "PravilaPodgotovki", "SvedeniyaSpecialistah", "NalogovyjVychet", "Otzyvy"] },
  { title: "Блог", keys: ["Blog", "Post1", "Post2", "Post3", "Post4", "Post5", "Post6", "Post7", "Post8", "Post9", "Post10", "Post11", "Post12"] },
  { title: "Контакты", keys: ["Contacts"] }
];

const certificatePageConfig = {
  SpravkavShkolu: {
    eyebrow: "Медицинские документы для школы",
    featureTitle: "Подготовьте школьную справку без лишней спешки",
    featureText: "Уточним, какой документ нужен ребёнку: справка после болезни, заключение для занятий физкультурой или медицинская карта при поступлении. Перечень осмотров зависит от цели оформления.",
    buttonLabel: "Уточнить и записаться",
    priceLabel: "Стоимость приёма",
    price: "2 000 ₽",
    priceDetail: "Приём педиатра с выдачей справки после болезни. Стоимость карты 026/у и состав обследований уточняйте отдельно.",
    priceNote: "Цены и необходимость дополнительных осмотров подтвердите у администратора.",
    steps: [
      { title: "Уточните назначение", text: "Сообщите, нужна ли справка после болезни, для физкультуры или поступления в школу." },
      { title: "Подготовьте документы", text: "Возьмите медицинскую карту, выписки и результаты обследований, если они есть." },
      { title: "Согласуйте осмотр", text: "Администратор уточнит доступность записи и необходимые этапы оформления." }
    ]
  },
  SpravkavDetskiiSad: {
    eyebrow: "Медицинские документы для детского сада",
    featureTitle: "Справка для посещения детского сада",
    featureText: "Поможем уточнить, какой документ требуется при поступлении в детский сад, после болезни или отсутствия по семейным обстоятельствам. Состав осмотра и анализов зависит от ситуации и требований учреждения.",
    buttonLabel: "Уточнить и записаться",
    priceLabel: "Стоимость",
    price: "2 000 ₽",
    priceDetail: "Приём педиатра после болезни или отпуска — 2 000 ₽. Анализы на энтеробиоз и яйца гельминтов — по 600 ₽ каждый.",
    priceNote: "Уточните актуальные цены и необходимость анализов перед записью.",
    steps: [
      { title: "Уточните причину", text: "Сообщите, ребёнок поступает в сад, возвращается после болезни или длительного отсутствия." },
      { title: "Соберите сведения", text: "Подготовьте медицинские документы и результаты анализов, если они уже есть." },
      { title: "Запишитесь к врачу", text: "Педиатр оценит состояние ребёнка и определит, какие сведения нужно внести в справку." }
    ]
  },
  SpravkavBassein: {
    eyebrow: "Документы для занятий плаванием",
    featureTitle: "Справка для занятий плаванием без лишних этапов",
    featureText: "Поможем разобраться, какой медицинский документ нужен вашему ребёнку. Состав осмотра зависит от правил бассейна, возраста ребёнка и медицинских показаний.",
    buttonLabel: "Уточнить требования",
    priceLabel: "Стоимость оформления",
    price: "По запросу",
    priceDetail: "Стоимость зависит от необходимого объёма осмотра и дополнительных консультаций.",
    priceNote: "Уточните стоимость и порядок записи по телефону.",
    steps: [
      { title: "Узнайте правила бассейна", text: "Уточните форму справки, срок её действия и необходимость дополнительных заключений." },
      { title: "Подготовьте документы", text: "Возьмите медицинскую карту и имеющиеся результаты обследований." },
      { title: "Согласуйте осмотр", text: "Педиатр определит необходимый объём осмотра с учётом требований учреждения." }
    ]
  },
  SpravkavZdorove: {
    eyebrow: "Справка о состоянии здоровья",
    featureTitle: "Документ с учётом цели обращения",
    featureText: "Справка может потребоваться после болезни, для спортивной секции, поездки или предъявления в образовательную организацию. Врач оценивает состояние ребёнка и указывает сведения, соответствующие цели обращения.",
    buttonLabel: "Записаться к педиатру",
    priceLabel: "Стоимость осмотра",
    price: "2 000 ₽",
    priceDetail: "Приём педиатра с оформлением справки.",
    priceNote: "Актуальную стоимость и содержание документа уточните перед записью.",
    steps: [
      { title: "Определите цель", text: "Сообщите, куда предоставляется справка и какие сведения запросила организация." },
      { title: "Подготовьте историю", text: "Возьмите выписки и результаты обследований, которые могут иметь отношение к обращению." },
      { title: "Пройдите осмотр", text: "Педиатр оценит состояние ребёнка и определит возможность оформления документа." }
    ]
  },
  SpravkaForma026u: {
    eyebrow: "Медицинская карта формы 026/у",
    featureTitle: "Медицинская карта для детского сада или школы",
    featureText: "Форма 026/у содержит сведения о здоровье ребёнка, осмотрах специалистов, обследованиях и профилактических мероприятиях. Перед началом оформления проверьте требования образовательной организации и наличие ранее пройденных осмотров.",
    buttonLabel: "Уточнить состав оформления",
    priceLabel: "Стоимость оформления",
    price: "3 000 ₽",
    priceDetail: "Итоговая стоимость зависит от состава необходимых осмотров и анализов.",
    priceNote: "Дополнительные осмотры и анализы, если они потребуются, оплачиваются отдельно.",
    steps: [
      { title: "Уточните требования", text: "Проверьте у школы или детского сада форму карты и перечень необходимых сведений." },
      { title: "Соберите результаты", text: "Подготовьте заключения врачей и анализы, если ребёнок проходил обследования ранее." },
      { title: "Согласуйте оформление", text: "Администратор поможет уточнить недостающие этапы и порядок записи." }
    ]
  },
  MedicinskayaSpravka079u: {
    eyebrow: "Медицинская справка для детского лагеря",
    featureTitle: "Подготовьте справку 079/у к поездке в лагерь",
    featureText: "Справка содержит сведения о состоянии здоровья ребёнка, прививках и перенесённых заболеваниях. Начните оформление заранее и запросите у лагеря актуальный список документов, анализов и срок их действия.",
    buttonLabel: "Уточнить и записаться",
    priceLabel: "Стоимость оформления",
    price: "3 000 ₽",
    priceDetail: "Оформление справки 079/у для детского лагеря.",
    priceNote: "Проверьте у лагеря актуальную форму документа и подтвердите стоимость перед записью.",
    steps: [
      { title: "Уточните требования лагеря", text: "Запросите список анализов, сведения о прививках и сроки подготовки справки." },
      { title: "Подготовьте документы", text: "Возьмите свидетельство о рождении, прививочные сведения и медицинские выписки." },
      { title: "Пройдите необходимые этапы", text: "Согласуйте осмотр и обследования с администратором и врачом." }
    ]
  }
} as const;

type ProfileIllustrationKind = "doctor" | "pediatrics" | "prevention" | "education" | "certificate" | "osteopathy" | "care";

function getProfileIllustrationKind(heading: string | undefined, index: number): ProfileIllustrationKind {
  const title = heading?.toLocaleLowerCase("ru") ?? "";
  if (title.includes("образован")) return "education";
  if (title.includes("сертификат") || title.includes("профессиональн") || title.includes("повышен")) return "certificate";
  if (title.includes("профилактик") || title.includes("вакцин") || title.includes("питан")) return "prevention";
  if (title.includes("остеопат")) return "osteopathy";
  if (title.includes("педиатр") || title.includes("неонатолог") || title.includes("приём") || title.includes("запис")) return "pediatrics";
  if (title.includes("о враче") || title.includes("специализац") || title.includes("направлен")) return "doctor";
  if (title.includes("путь") || title.includes("опыт") || title.includes("уход") || title.includes("наблюден")) return "care";
  return (["doctor", "pediatrics", "prevention", "education", "certificate", "care"] as const)[index % 6];
}

function ProfileSectionIllustration({ kind, label }: { kind: ProfileIllustrationKind; label: string }) {
  return (
    <svg className="profile-block__illustration" viewBox="0 0 120 120" role="img" aria-label={label} focusable="false">
      <path d="M60 7c27 0 49 19 51 46 2 28-17 55-45 59C38 116 10 96 8 68 6 39 29 9 60 7Z" fill="#e5f4e9" />
      <path d="M25 87c10 9 22 14 36 14 15 0 28-6 37-17" fill="none" stroke="#b6ddc4" strokeWidth="2.5" strokeLinecap="round" />
      {kind === "education" && <>
        <path d="M31 43 60 31l29 12-29 12-29-12Z" fill="#fff" stroke="#43866b" strokeWidth="3" strokeLinejoin="round"/>
        <path d="M42 50v17c10 8 26 8 36 0V50M89 44v20" fill="none" stroke="#43866b" strokeWidth="3" strokeLinecap="round"/>
        <path d="M85 65h8l-4 9Z" fill="#e6ad58" stroke="#43866b" strokeWidth="2" strokeLinejoin="round"/>
        <path d="m49 39 11-5 11 5" fill="none" stroke="#e6ad58" strokeWidth="3" strokeLinecap="round"/>
      </>}
      {kind === "certificate" && <>
        <path d="M37 27h37l13 13v43H37Z" fill="#fff" stroke="#43866b" strokeWidth="3" strokeLinejoin="round"/>
        <path d="M74 27v14h13M47 51h29M47 60h23" fill="none" stroke="#43866b" strokeWidth="2.5" strokeLinecap="round"/>
        <circle cx="67" cy="79" r="10" fill="#f7d99a" stroke="#43866b" strokeWidth="2.5"/>
        <path d="m61 87-3 13 9-5 7 6-1-14" fill="#e8b65f" stroke="#43866b" strokeWidth="2" strokeLinejoin="round"/>
      </>}
      {kind === "prevention" && <>
        <path d="M60 25 86 35v21c0 18-11 29-26 38-15-9-26-20-26-38V35Z" fill="#fff" stroke="#43866b" strokeWidth="3" strokeLinejoin="round"/>
        <path d="m47 59 9 9 18-21" fill="none" stroke="#e6ad58" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M29 36c-5-7-4-13 2-17M91 36c5-7 4-13-2-17" fill="none" stroke="#43866b" strokeWidth="2.5" strokeLinecap="round"/>
      </>}
      {kind === "osteopathy" && <>
        <path d="M42 34c-8 7-8 18 0 25l11 10c8 7 19 7 26-1 7-8 6-19-2-26L66 32c-7-6-17-6-24 2Z" fill="#fff" stroke="#43866b" strokeWidth="3"/>
        <path d="m44 45 32 27M76 45 45 74" stroke="#e6ad58" strokeWidth="4" strokeLinecap="round"/>
        <path d="M60 21v-8M29 61h-9M91 61h9" stroke="#43866b" strokeWidth="3" strokeLinecap="round"/>
      </>}
      {kind === "pediatrics" && <>
        <circle cx="60" cy="47" r="20" fill="#fff" stroke="#43866b" strokeWidth="3"/>
        <path d="M48 48h1m22 0h1M54 57c4 4 8 4 12 0" stroke="#43866b" strokeWidth="3" strokeLinecap="round"/>
        <path d="M35 91c2-17 12-26 25-26s23 9 25 26" fill="#fff" stroke="#43866b" strokeWidth="3" strokeLinecap="round"/>
        <path d="M60 73c-8-10-19 1 0 15 19-14 8-25 0-15Z" fill="#e6ad58" stroke="#43866b" strokeWidth="2"/>
      </>}
      {(kind === "doctor" || kind === "care") && <>
        <path d="M42 31h36v17c0 16-8 25-18 25S42 64 42 48Z" fill="#fff" stroke="#43866b" strokeWidth="3"/>
        <path d="M51 31v-7h18v7M60 73v12c0 8 13 8 13 0s-10-8-10-2" fill="none" stroke="#43866b" strokeWidth="3" strokeLinecap="round"/>
        <path d="M53 47h2m10 0h2M55 57c3 3 7 3 10 0" stroke="#43866b" strokeWidth="2.5" strokeLinecap="round"/>
        <path d="M28 92c8-7 18-10 32-10s24 3 32 10" fill="none" stroke="#e6ad58" strokeWidth="4" strokeLinecap="round"/>
      </>}
    </svg>
  );
}

export function MigratedPageContent({ pageKey }: { pageKey: PageContentKey }) {
  const page = MIGRATED_PAGES[pageKey];
  if (!page) return null;

  const isOverview = ["About", "Uslugi", "Doctors", "Programs"].includes(pageKey);

  return (
    <div className={["migrated-content", isOverview ? "migrated-content--overview" : "", page.profile ? "migrated-content--profile" : "", pageKey.startsWith("Program") ? "migrated-content--program" : "", pageKey === "Programs" ? "migrated-content--programs-overview" : "", pageKey === "Prices" ? "migrated-content--prices" : "", pageKey === "ChekUp" ? "migrated-content--checkup" : "", pageKey === "DoctorNaDom" ? "migrated-content--doctor-home" : "", pageKey === "Pediatr" ? "migrated-content--pediatrician" : "", pageKey === "MedicalCertificates" ? "migrated-content--certificates" : "", pageKey === "SanatornoKurortnayaKarta" || ["SpravkavShkolu", "SpravkavDetskiiSad", "SpravkavBassein", "SpravkavZdorove", "SpravkaForma026u", "MedicinskayaSpravka079u"].includes(pageKey) ? "migrated-content--sanatorium" : "", ["SpravkavShkolu", "SpravkavDetskiiSad", "SpravkavBassein", "SpravkavZdorove", "SpravkaForma026u", "MedicinskayaSpravka079u"].includes(pageKey) ? "migrated-content--certificate-detail" : "", pageKey === "Doctors" ? "migrated-content--doctors" : "", pageKey === "SvedeniyaSpecialistah" ? "migrated-content--specialists" : "", pageKey === "PravilaPodgotovki" ? "migrated-content--preparation-rules" : "", pageKey === "Blog" ? "migrated-content--blog" : "", pageKey.startsWith("Post") ? "migrated-content--blog-article" : ""].filter(Boolean).join(" ")}>
      <section className="content-hero">
        <div className="content-hero__copy">
          <p className="lead">{page.intro}</p>
        </div>
        {page.image ? (
          <div className="content-hero__article-image">
            <Image
              src={page.image}
              alt={pageKey === "Blog" ? "Статьи о здоровье детей в детской медицинской службе «Айболит» в Томске" : `Иллюстрация к странице «${page.title ?? pageKey}» сайта детской медицинской службы «Айболит»`}
              title={pageKey === "Blog" ? "Полезные статьи о здоровье и развитии детей — Айболит, Томск" : `${page.title ?? "Информация для родителей"} — детская медицинская служба «Айболит», Томск`}
              width={960}
              height={640}
              sizes="(max-width: 760px) 100vw, 38vw"
              priority
            />
          </div>
        ) : pageKey === "About" ? (
          <div className="content-hero__chick-wrap" aria-hidden="true">
            <Image
              className="content-hero__chick"
              src="/images/about/about-chick.webp"
              alt=""
              title="Декоративный цыплёнок — персонаж детской медицинской службы «Айболит»"
              width={1305}
              height={1205}
              sizes="(max-width: 760px) 124px, (max-width: 1100px) 220px, 300px"
              priority={false}
            />
          </div>
        ) : pageKey === "Programs" ? (
          <div className="content-hero__programs-image">
            <Image
              src="/images/programs/programs-main.webp"
              alt="Педиатрическое наблюдение за здоровьем и развитием ребёнка в Томске"
              title="Программы наблюдения за здоровьем детей — Айболит, Томск"
              width={900}
              height={620}
              sizes="(max-width: 760px) 100vw, 38vw"
              priority
            />
          </div>
        ) : pageKey === "ProgramTwo" ? (
          <span className="content-hero__decor" aria-hidden="true">✳</span>
        ) : <span className="content-hero__decor" aria-hidden="true">✳</span>}
      </section>

      {pageKey === "Post8" && (
        <div className="blog-article-quick-cta">
          <a className="button button--primary" href="tel:+73822609243">
            Вызвать педиатра <span aria-hidden="true">→</span>
          </a>
        </div>
      )}

      {pageKey in certificatePageConfig && (
        <>
          <section className="sanatorium-feature" aria-labelledby="certificate-feature-title">
            <div className="sanatorium-feature__copy">
              <span className="sanatorium-feature__eyebrow">{certificatePageConfig[pageKey as keyof typeof certificatePageConfig].eyebrow}</span>
              <h2 id="certificate-feature-title">{certificatePageConfig[pageKey as keyof typeof certificatePageConfig].featureTitle}</h2>
              <p>{certificatePageConfig[pageKey as keyof typeof certificatePageConfig].featureText}</p>
              <div className="sanatorium-feature__actions">
                <a className="button button--primary" href="tel:+73822609243">{certificatePageConfig[pageKey as keyof typeof certificatePageConfig].buttonLabel} <span aria-hidden="true">→</span></a>
                <Link href="/uslugi-i-ceny/medicinskie-spravki-rebenku/">Все медицинские справки</Link>
              </div>
            </div>
            <aside className="sanatorium-price" aria-label="Стоимость оформления документа">
              <span>{certificatePageConfig[pageKey as keyof typeof certificatePageConfig].priceLabel}</span>
              <strong>{certificatePageConfig[pageKey as keyof typeof certificatePageConfig].price}</strong>
              <p>{certificatePageConfig[pageKey as keyof typeof certificatePageConfig].priceDetail}</p>
              <small>{certificatePageConfig[pageKey as keyof typeof certificatePageConfig].priceNote}</small>
            </aside>
          </section>
          <section className="sanatorium-steps" aria-label="Порядок оформления медицинского документа">
            {certificatePageConfig[pageKey as keyof typeof certificatePageConfig].steps.map((step, index) => (
              <article key={step.title}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </article>
            ))}
          </section>
        </>
      )}

      {pageKey === "SanatornoKurortnayaKarta" && (
        <>
          <section className="sanatorium-feature" aria-labelledby="sanatorium-feature-title">
            <div className="sanatorium-feature__copy">
              <span className="sanatorium-feature__eyebrow">Медицинские документы для поездки</span>
              <h2 id="sanatorium-feature-title">Подготовьте документы для санатория заранее</h2>
              <p>Поможем сориентироваться по оформлению детской санаторно-курортной карты. Перед обращением проверьте требования учреждения, в которое направляется ребёнок: от них зависят сроки и список необходимых обследований.</p>
              <div className="sanatorium-feature__actions">
                <a className="button button--primary" href="tel:+73822609243">Уточнить и записаться <span aria-hidden="true">→</span></a>
                <Link href="/uslugi-i-ceny/medicinskie-spravki-rebenku/">Все медицинские справки</Link>
              </div>
            </div>
            <aside className="sanatorium-price" aria-label="Стоимость оформления санаторно-курортной карты">
              <span>Стоимость оформления</span>
              <strong>3 000 ₽</strong>
              <p>При наличии необходимых результатов анализов</p>
              <small>Уточните актуальную цену и состав услуги перед записью.</small>
            </aside>
          </section>

          <section className="sanatorium-steps" aria-label="Как подготовиться к оформлению карты">
            <article><span>01</span><h3>Уточните требования</h3><p>Запросите в санатории форму документа, сроки и список анализов.</p></article>
            <article><span>02</span><h3>Подготовьте документы</h3><p>Соберите путёвку, полис ОМС, сведения о прививках и медицинские выписки.</p></article>
            <article><span>03</span><h3>Согласуйте запись</h3><p>Позвоните администратору и уточните доступные варианты оформления.</p></article>
          </section>
        </>
      )}

      {pageKey === "MedicalCertificates" && (
        <>
          <section className="certificates-feature" aria-labelledby="certificates-feature-title">
            <div className="certificates-feature__photo">
              <Image src="/images/about/aibolit-doctors-team.webp" alt="Врачи-педиатры детской медицинской службы «Айболит» в Томске"
                title="Врачи-педиатры медицинской службы «Айболит» — Томск" width={1200} height={800} sizes="(max-width: 760px) 100vw, 42vw" priority />
            </div>
            <div className="certificates-feature__copy">
              <span>Документы для детей</span>
              <h2 id="certificates-feature-title">Подготовим к оформлению нужной медицинской справки</h2>
              <p>Подскажем, с чего начать, какие осмотры могут потребоваться и как организовать запись. Перечень процедур зависит от назначения документа и требований учреждения.</p>
              <a className="button button--primary" href="tel:+73822609243">Позвонить: 60-92-43 <span aria-hidden="true">→</span></a>
            </div>
          </section>
          <section className="certificates-types" aria-labelledby="certificates-types-title">
            <div className="certificates-types__heading">
              <span>Выберите нужный документ</span>
              <h2 id="certificates-types-title">Медицинские справки и карты</h2>
              <p>Перейдите на страницу нужного документа, чтобы узнать подробнее о назначении и подготовке.</p>
            </div>
            <div className="certificates-types__grid">
              {page.sections?.[0]?.links?.map((item, index) => (
                <Link className="certificate-type-card" href={item.href} key={item.href}>
                  <span className="certificate-type-card__number">{String(index + 1).padStart(2, "0")}</span>
                  <span className="certificate-type-card__title">{item.label}</span>
                  <span className="certificate-type-card__arrow" aria-hidden="true">↗</span>
                </Link>
              ))}
            </div>
          </section>
        </>
      )}

      {pageKey === "Pediatr" && (
        <>
          <section className="pediatrician-feature" aria-labelledby="pediatrician-feature-title">
            <div className="pediatrician-feature__photo">
              <Image src="/images/about/aibolit-doctors-team.webp" alt="Команда врачей-педиатров детской медицинской службы «Айболит» в Томске"
                title="Команда детских врачей «Айболит» в Томске" width={1200} height={800} sizes="(max-width: 760px) 100vw, 44vw" priority />
            </div>
            <div className="pediatrician-feature__copy">
              <span>Консультация детского врача</span>
              <h2 id="pediatrician-feature-title">Приём педиатра в клинике</h2>
              <p>Педиатр помогает разобраться с жалобами, оценить состояние и развитие ребёнка, а также определить дальнейшую тактику наблюдения. Приём проводится по предварительной записи.</p>
              <div className="pediatrician-price">
                <div><small>Стоимость приёма</small><strong>2 500 ₽</strong></div>
                <a className="button button--primary" href="tel:+73822609243">Записаться по телефону <span aria-hidden="true">→</span></a>
              </div>
              <p className="pediatrician-feature__caption">Актуальную стоимость и свободное время уточняйте у администратора.</p>
            </div>
          </section>
          <section className="pediatrician-benefits" aria-label="Что можно обсудить с педиатром">
            <article><span>01</span><h3>Самочувствие</h3><p>Разобраться с симптомами и обсудить изменения в состоянии ребёнка.</p></article>
            <article><span>02</span><h3>Рост и развитие</h3><p>Обсудить питание, сон, физическое развитие и возрастные вопросы.</p></article>
            <article><span>03</span><h3>Дальнейшие действия</h3><p>Получить рекомендации и при необходимости направления на обследования.</p></article>
          </section>
          <section className="pediatrician-appointment" aria-labelledby="pediatrician-appointment-title">
            <div className="content-section__heading"><span aria-hidden="true" /> <h2 id="pediatrician-appointment-title">Как записаться на приём</h2></div>
            <p>Позвоните в детскую медицинскую службу «Айболит» по номеру <a href="tel:+73822609243">+7 (3822) 60-92-43</a>. Администратор уточнит возраст ребёнка, повод обращения и предложит доступное время посещения.</p>
            <p>Адрес клиники: Томск, ул. Герцена, 68, строение 2 (вход через «ТомОко», 3 этаж).</p>
            <p><Link href="/doctors/">Познакомиться с педиатрами службы <span aria-hidden="true">→</span></Link></p>
          </section>
        </>
      )}

      {pageKey === "DoctorNaDom" && (
        <>
          <section className="doctor-home-feature" aria-labelledby="doctor-home-feature-title">
            <div className="doctor-home-feature__photo">
              <Image src="/images/about/aibolit-doctors-team.webp" alt="Педиатры детской медицинской службы «Айболит» выезжают на дом к детям в Томске" title="Вызов детского педиатра на дом — врачи «Айболит», Томск" width={1200} height={800} sizes="(max-width: 760px) 100vw, 44vw" priority />
            </div>
            <div className="doctor-home-feature__copy">
              <span>Педиатрическая помощь на дому</span>
              <h2 id="doctor-home-feature-title">Врач рядом, когда ребёнку нужен осмотр</h2>
              <p>Домашний визит позволяет обсудить состояние ребёнка с педиатром без поездки в клинику. Врач осмотрит ребёнка, уточнит жалобы и даст рекомендации в рамках своей компетенции.</p>
              <a className="button button--primary" href="tel:+73822609243">Позвонить: 60-92-43 <span aria-hidden="true">→</span></a>
            </div>
          </section>
          <section className="doctor-home-prices" aria-labelledby="doctor-home-prices-title">
            <div className="content-section__heading"><span aria-hidden="true" /> <h2 id="doctor-home-prices-title">Сколько стоит вызов педиатра</h2></div>
            <div className="doctor-home-prices__grid">
              <article><span>Томск</span><strong>4 000 ₽</strong><small>Выезд педиатра по городу</small></article>
              <article><span>Пригородные районы</span><strong>5 200 ₽</strong><small>Стоимость зависит от адреса</small></article>
              <article><span>Отдалённые районы</span><strong>6 300 ₽</strong><small>Стоимость зависит от расстояния</small></article>
            </div>
            <p className="doctor-home-prices__note">Цены указаны по опубликованному прайсу. Для некоторых адресов может действовать дополнительная стоимость. Перед записью подтвердите актуальную цену у администратора.</p>
            <p className="doctor-home-prices__link"><Link href="/pacientam/prices/">Посмотреть полный прайс-лист <span aria-hidden="true">→</span></Link></p>
          </section>
          <section className="doctor-home-faq" aria-labelledby="doctor-home-faq-title">
            <div className="content-section__heading"><span aria-hidden="true" /> <h2 id="doctor-home-faq-title">Частые вопросы о вызове педиатра</h2></div>
            <details><summary>Можно ли выбрать удобное время приезда?</summary><p>Сообщите администратору желаемый интервал. Он проверит расписание и предложит доступное время; визит считается согласованным после подтверждения.</p></details>
            <details><summary>Выезжает ли педиатр за пределы Томска?</summary><p>Выезд в пригородные и отдалённые районы возможен по согласованию. Сообщите точный адрес, чтобы администратор проверил территорию обслуживания и стоимость.</p></details>
            <details><summary>Что подготовить к осмотру?</summary><p>Желательно подготовить медицинские документы ребёнка, результаты предыдущих обследований и список принимаемых препаратов. Также заранее запишите вопросы к врачу.</p></details>
            <details><summary>Можно ли вызвать на дом другого детского специалиста?</summary><p>Возможность выезда профильного врача уточняйте у администратора. Подробнее о врачах службы можно узнать на странице <Link href="/doctors/">«Наши педиатры»</Link>.</p></details>
          </section>
        </>
      )}

      {pageKey === "ChekUp" && (
        <section className="program-feature checkup-feature" aria-label="Детский чек-ап">
          <div className="program-feature__image-wrap">
            <Image
              className="program-feature__image"
              src="/images/services/check-up-doctor.webp"
              alt="Педиатр проводит профилактический осмотр ребёнка во время детского чек-апа"
              title="Профилактический осмотр ребёнка и детский чек-ап — Айболит, Томск"
              width={1200}
              height={800}
              sizes="(max-width: 760px) 100vw, 42vw"
              priority
            />
          </div>
          <div className="program-feature__copy">
            <span>Комплексное обследование</span>
            <h2>Важные этапы здоровья — под контролем педиатра</h2>
            <p>Чек-ап помогает пройти необходимые профилактические осмотры и обследования в соответствии с возрастом ребёнка. Врач оценит состояние здоровья, изучит результаты анализов и даст рекомендации родителям.</p>
          </div>
        </section>
      )}


      {pageKey === "ChekUp" && (
        <section className="checkup-options" aria-labelledby="checkup-options-title">
          <div className="checkup-options__heading">
            <span>Выберите по возрасту ребёнка</span>
            <h2 id="checkup-options-title">Программы детского чек-апа</h2>
            <p>Три варианта комплексного обследования на дому — для важных этапов роста и перед поступлением в образовательное учреждение.</p>
          </div>
          <div className="checkup-options__grid">
            <article className="checkup-card checkup-card--featured">
              <div className="checkup-card__topline"><span>Первый месяц жизни</span><b>01</b></div>
              <h3>Чек-ап в 1 месяц</h3>
              <p className="checkup-card__summary">Расширенное обследование малыша с консультациями специалистов, УЗИ и анализами.</p>
              <ul>
                <li>Педиатр</li>
                <li>Невролог</li>
                <li>Офтальмолог (окулист)</li>
                <li>Хирург-ортопед</li>
                <li>УЗИ органов брюшной полости</li>
                <li>УЗИ почек и тазобедренных суставов</li>
                <li>УЗИ головного мозга (нейросонография)</li>
                <li>Общий анализ крови и мочи, копрограмма</li>
              </ul>
              <div className="checkup-card__price"><strong>21 000 ₽</strong><span>стоимость комплекса</span></div>
            </article>
            <article className="checkup-card">
              <div className="checkup-card__topline"><span>Плановые возрастные осмотры</span><b>02</b></div>
              <h3>Чек-ап в 3 и 6 месяцев, в 1 год</h3>
              <p className="checkup-card__summary">Контроль здоровья и развития ребёнка на ключевых этапах первого года жизни.</p>
              <ul>
                <li>Педиатр</li>
                <li>Невролог</li>
                <li>Офтальмолог (окулист)</li>
                <li>Хирург-ортопед</li>
                <li>Общий анализ крови и мочи</li>
                <li>Кал на копрограмму</li>
              </ul>
              <div className="checkup-card__price"><strong>15 000 ₽</strong><span>стоимость комплекса</span></div>
            </article>
            <article className="checkup-card">
              <div className="checkup-card__topline"><span>Перед новым этапом</span><b>03</b></div>
              <h3>Чек-ап перед детским садом или школой</h3>
              <p className="checkup-card__summary">Комплексное обследование перед поступлением в детский сад или началом школьного обучения.</p>
              <ul>
                <li>Педиатр</li>
                <li>Невролог</li>
                <li>Офтальмолог (окулист)</li>
                <li>Хирург-ортопед</li>
                <li>Общий анализ крови и мочи</li>
                <li>Кал на копрограмму</li>
                <li>Оформление медицинской карты</li>
              </ul>
              <div className="checkup-card__price"><strong>16 000 ₽</strong><span>стоимость комплекса</span></div>
            </article>
          </div>
          <p className="checkup-options__note">Обследования проводятся на дому. Конкретный состав и возможность проведения процедур согласуются при записи с учётом возраста ребёнка и медицинских показаний. Уточняйте актуальную стоимость у администратора.</p>
        </section>
      )}

      {pageKey === "ProgramOne" && (
        <section className="program-feature" aria-label="Программа Малыш Хоум Стандарт">
          <div className="program-feature__image-wrap">
            <Image className="program-feature__image" src="/images/programs/program-malysh-home-standard.webp" alt="Программа планового наблюдения педиатра за малышом от рождения до двух лет"
                title="Программа «Малыш Хоум Стандарт» — наблюдение педиатра от рождения до двух лет" width={1200} height={800} sizes="(max-width: 760px) 100vw, 42vw" priority />
          </div>
          <div className="program-feature__copy">
            <span>Первые два года жизни</span>
            <h2>Плановое наблюдение малыша</h2>
            <p>Программа помогает заранее организовать визиты педиатра, профилактические осмотры и обследования. Точный перечень услуг и график обслуживания закрепляются в приложении к договору.</p>
          </div>
        </section>
      )}


      {pageKey === "ProgramTwo" && (
        <>
          <section className="program-feature" aria-label="Программа Здоровый ребёнок Хоум Стандарт">
            <div className="program-feature__image-wrap">
              <Image
                className="program-feature__image"
                src="/images/programs/program-healthy-child-standard.webp"
                alt="Плановое наблюдение педиатра за здоровьем ребёнка от двух до пяти лет"
                  title="Программа «Здоровый ребёнок Хоум Стандарт» — Айболит, Томск"
                width={1200}
                height={800}
                sizes="(max-width: 760px) 100vw, 42vw"
                priority
              />
            </div>
            <div className="program-feature__copy">
              <span>Для детей от 2 до 5 лет</span>
              <h2>Регулярное наблюдение и профилактика</h2>
              <p>Программа объединяет плановые визиты педиатра, осмотры профильных специалистов и необходимые обследования. Родителям не нужно самостоятельно составлять график профилактических посещений — основные этапы наблюдения предусмотрены программой.</p>
            </div>
          </section>

          <section className="baby-program-options" aria-labelledby="healthy-program-options-title">
            <div className="content-section__heading"><span aria-hidden="true" /> <h2 id="healthy-program-options-title">Что входит в программу</h2></div>
            <p className="baby-program-options__intro">Плановое обслуживание рассчитано на год и включает медицинское сопровождение ребёнка дома и в клинике.</p>
            <div className="baby-program-options__grid">
              <article className="baby-program-card baby-program-card--extended">
                <p className="baby-program-card__eyebrow">Ежемесячное наблюдение</p>
                <h3>Педиатр и профильные специалисты</h3>
                <ul>
                  <li><strong>Ведущий педиатр</strong> — плановый осмотр ребёнка на дому один раз в месяц</li>
                  <li><strong>Помощь при заболевании</strong> — вызов педиатра на дом по показаниям</li>
                  <li><strong>Связь с врачом</strong> — мобильная связь с ведущим педиатром с 08:00 до 20:00</li>
                  <li><strong>Осмотры на дому раз в год</strong> — невролог, хирург-ортопед, офтальмолог и ЛОР</li>
                </ul>
              </article>
              <article className="baby-program-card">
                <p className="baby-program-card__eyebrow">Обследования и профилактика</p>
                <h3>Анализы, вакцинация и медицинские справки</h3>
                <ul>
                  <li><strong>Анализы на дому раз в год</strong> — развёрнутый общий анализ крови, общий анализ мочи и анализ кала на яйца глист</li>
                  <li><strong>УЗИ</strong> — одно исследование в год в клинике по назначению врача</li>
                  <li><strong>Вакцинация</strong> — по индивидуальному календарю; стоимость вакцины включена в программу</li>
                  <li><strong>Проба Манту</strong></li>
                  <li><strong>Медицинские документы</strong> — справка для бассейна и справка по месту требования</li>
                </ul>
              </article>
            </div>
            <div className="healthy-program-pricing">
              <div>
                <p className="baby-program-card__eyebrow">Стоимость программы</p>
                <p className="healthy-program-pricing__amount">8 100 ₽ <span>/ месяц за одного ребёнка</span></p>
                <p className="healthy-program-pricing__details">Для двух детей — 12 200 ₽ в месяц.</p>
                <p className="healthy-program-pricing__details">Минимальный срок договора — 3 месяца. Первый платёж за три месяца вносится сразу.</p>
              </div>
              <a className="baby-program-card__document" href={routes.find((route) => route.contentKey === "Prices")?.path ?? "/"}>Все цены и условия <span aria-hidden="true">→</span></a>
            </div>
            <p className="baby-program-options__disclaimer">Для отдельных районов Томска и Томского района стоимость может повышаться в зависимости от расстояния. Информация и цены носят справочный характер и не являются публичной офертой. Уточните актуальные условия у администратора.</p>
          </section>
        </>
      )}

      {pageKey === "ProgramOne" && (
        <section className="baby-program-options" aria-labelledby="baby-program-options-title">
          <div className="content-section__heading"><span aria-hidden="true" /> <h2 id="baby-program-options-title">Два варианта программы «Малыш Хоум»</h2></div>
          <p className="baby-program-options__intro">Оба варианта включают ежемесячное наблюдение педиатра на дому. Отличие — в объёме плановых осмотров и обследований.</p>
          <div className="baby-program-options__grid">
            <article className="baby-program-card baby-program-card--extended" aria-labelledby="baby-extended-title">
              <p className="baby-program-card__eyebrow">Расширенный вариант</p>
              <h3 id="baby-extended-title">С осмотрами специалистов и обследованиями</h3>
              <ul>
                <li><strong>Педиатр на дому</strong> — ежемесячные плановые осмотры и помощь при заболевании</li>
                <li><strong>Профилактика со специалистами</strong> — невролог 6 раз, хирург-ортопед 4 раза, офтальмолог 4 раза, ЛОР 1 раз</li>
                <li><strong>Лабораторные исследования</strong> — общий анализ крови и мочи по 3 раза, кал на яйца глист 1 раз</li>
                <li><strong>УЗИ в клинике</strong> — тазобедренных суставов, брюшной полости, сердца, почек и головного мозга</li>
              </ul>
              <div className="baby-program-card__pricing">
                <p className="baby-program-card__price">11 000 ₽ <span>/ месяц за одного ребёнка</span></p>
                <p className="baby-program-card__note">Для двух детей — 16 500 ₽/мес. Для отдалённых районов — 12 100–13 300 ₽/мес. за одного ребёнка.</p>
              </div>
              <a className="baby-program-card__document" href="/documents/programs/malysh-home-standard-appendix-1.pdf" target="_blank" rel="noreferrer">Приложение № 1 к договору <span aria-hidden="true">↓</span></a>
            </article>
            <article className="baby-program-card" aria-labelledby="baby-basic-title">
              <p className="baby-program-card__eyebrow">Базовый вариант</p>
              <h3 id="baby-basic-title">Наблюдение педиатра и профилактика</h3>
              <ul>
                <li><strong>Педиатр на дому</strong> — плановый осмотр один раз в месяц</li>
                <li><strong>Помощь при заболевании</strong> — консультации и осмотры врача</li>
                <li><strong>Вакцинация</strong> — по индивидуальному календарю и условиям приложения</li>
                <li><strong>Связь с врачом</strong> — телефонные консультации с 08:00 до 20:00</li>
                <li><strong>Забота о развитии</strong> — контроль роста и веса, медицинские документы и рекомендации родителям</li>
              </ul>
              <div className="baby-program-card__pricing">
                <p className="baby-program-card__price">8 700 ₽ <span>/ месяц за одного ребёнка</span></p>
                <p className="baby-program-card__note">Для двух детей — 13 100 ₽/мес. Для отдалённых районов — 9 800–11 000 ₽/мес. за одного ребёнка.</p>
              </div>
              <a className="baby-program-card__document" href="/documents/programs/malysh-home-standard-appendix-2.pdf" target="_blank" rel="noreferrer">Приложение № 2 к договору <span aria-hidden="true">↓</span></a>
            </article>
          </div>
          <p className="baby-program-options__disclaimer">Цены приведены по опубликованным приложениям и могут быть неактуальны. Стоимость обслуживания в отдалённых районах рассчитывается отдельно. Перед оформлением договора уточните действующую цену, состав услуг и условия у администратора.</p>
        </section>
      )}

      {pageKey === "ProgramThree" && (
        <>
          <section className="program-feature" aria-label="Программа Педиатр рядом">
            <div className="program-feature__image-wrap">
              <Image
                className="program-feature__image"
                src="/images/programs/program-pediatrician-nearby.webp"
                alt="Педиатр осматривает ребёнка в рамках программы наблюдения «Педиатр рядом»"
                  title="Программа «Педиатр рядом» — наблюдение детского врача в Томске"
                width={1200}
                height={800}
                sizes="(max-width: 760px) 100vw, 42vw"
                priority
              />
            </div>
            <div className="program-feature__copy">
              <span>Для детей от 5 лет</span>
              <h2>Постоянный педиатр и плановая профилактика</h2>
              <p>Программа помогает поддерживать регулярный контакт с врачом, проходить ежегодные осмотры специалистов и не откладывать профилактические обследования. План наблюдения и состав услуг закрепляются в приложении к договору.</p>
            </div>
          </section>

          <section className="baby-program-options" aria-labelledby="nearby-program-options-title">
            <div className="content-section__heading"><span aria-hidden="true" /> <h2 id="nearby-program-options-title">Что входит в программу</h2></div>
            <p className="baby-program-options__intro">В программу включены регулярное наблюдение педиатра, ежегодные осмотры профильных врачей и профилактические мероприятия.</p>
            <div className="baby-program-options__grid">
              <article className="baby-program-card baby-program-card--extended">
                <p className="baby-program-card__eyebrow">Регулярное наблюдение</p>
                <h3>Педиатр и профильные специалисты</h3>
                <ul>
                  <li><strong>Педиатр на дому</strong> — плановый осмотр один раз в месяц</li>
                  <li><strong>Помощь при заболевании</strong> — консультации и осмотры в период болезни</li>
                  <li><strong>Связь с врачом</strong> — телефонная консультация с 08:00 до 20:00</li>
                  <li><strong>Контроль развития</strong> — измерение роста и веса ребёнка на дому</li>
                  <li><strong>Осмотры специалистов раз в год</strong> — невролог, хирург-ортопед, офтальмолог и ЛОР</li>
                </ul>
              </article>
              <article className="baby-program-card">
                <p className="baby-program-card__eyebrow">Обследования и профилактика</p>
                <h3>Анализы, вакцинация и медицинские документы</h3>
                <ul>
                  <li><strong>Анализы на дому раз в год</strong> — развёрнутый общий анализ крови, общий анализ мочи и анализ кала на яйца глист</li>
                  <li><strong>Вакцинация</strong> — профилактические прививки по индивидуальному календарю</li>
                  <li><strong>Медицинские документы</strong> — справка для бассейна и справка по месту требования</li>
                  <li><strong>Профилактическая поддержка</strong> — рекомендации по предупреждению простудных заболеваний, рахита, анемии и других состояний</li>
                  <li><strong>Дополнительно</strong> — медицинская литература; консультации сверх программы оплачиваются отдельно</li>
                </ul>
              </article>
            </div>
            <div className="healthy-program-pricing">
              <div>
                <p className="baby-program-card__eyebrow">Стоимость программы</p>
                <p className="healthy-program-pricing__amount">6 900 ₽ <span>/ месяц за одного ребёнка</span></p>
                <p className="healthy-program-pricing__details">Для двух детей — 10 400 ₽ в месяц.</p>
                <p className="healthy-program-pricing__details">Минимальный срок договора — 3 месяца. Первый платёж за три месяца вносится сразу.</p>
              </div>
              <a className="baby-program-card__document" href="https://aibolit70.ru/docs/prilozhenie-k-dogovoru-4.pdf" target="_blank" rel="noreferrer">Приложение № 1 к договору <span aria-hidden="true">↓</span></a>
            </div>
            <p className="baby-program-options__disclaimer">Для отдалённых районов в приложении к договору указана стоимость 8 100–9 200 ₽ в месяц за одного ребёнка. Дополнительные консультации оплачиваются отдельно. Информация и цены носят справочный характер и не являются публичной офертой — уточняйте актуальные условия у администратора.</p>
          </section>
        </>
      )}

      {pageKey === "MapSite" && (
        <div className="site-map">
          {siteMapGroups.map((group) => {
            const items = routes.filter((route) => group.keys.includes(route.contentKey));
            if (!items.length) return null;
            return (
              <section className="content-section site-map__section" key={group.title}>
                <div className="content-section__heading"><span aria-hidden="true" /> <h2>{group.title}</h2></div>
                <ul className="site-map__list">
                  {items.map((route) => (
                    <li key={route.path}><Link href={route.path}>{route.label}</Link></li>
                  ))}
                </ul>
              </section>
            );
          })}
        </div>
      )}

      {pageKey === "OurPartners" && (
        <section className="about-team partner-feature" aria-labelledby="partner-tomoko-title">
          <div className="about-team__photo-wrap">
            <Image
              className="about-team__photo"
              src="/images/about/partners/tomoko.webp"
              alt="Центр микрохирургии глаза «ТомОко» — медицинский партнёр в Томске"
                title="Медицинский партнёр «ТомОко» — центр микрохирургии глаза, Томск"
              width={1200}
              height={800}
              sizes="(max-width: 760px) 100vw, 48vw"
              priority={false}
            />
          </div>
          <div className="about-team__copy">
            <p className="about-team__eyebrow">Партнёр «Айболита»</p>
            <h2 id="partner-tomoko-title">Центр микрохирургии глаза «ТомОко»</h2>
            <p>Партнёрский центр, где пациенты могут получить специализированную офтальмологическую помощь. Перед обращением уточняйте доступные услуги и условия записи непосредственно в центре.</p>
            <p><a href="https://tomoko.ru/" target="_blank" rel="noreferrer">Перейти на сайт «ТомОко» ↗</a></p>
          </div>
        </section>
      )}

      {pageKey === "About" && (
        <section className="about-team" aria-labelledby="about-team-title">
          <div className="about-team__photo-wrap">
            <Image
              className="about-team__photo"
              src="/images/about/aibolit-doctors-team.webp"
              alt="Команда врачей детской медицинской службы «Айболит» в Томске"
                title="Команда детских врачей «Айболит» — педиатрическая помощь в Томске"
              width={1200}
              height={800}
              sizes="(max-width: 760px) 100vw, 48vw"
              priority={false}
            />
          </div>
          <div className="about-team__copy">
            <p className="about-team__eyebrow">Детская медицинская служба «Айболит»</p>
            <h2 id="about-team-title">Помогаем родителям заботиться о здоровье детей</h2>
            <p>За работой службы стоят медицинские специалисты и сотрудники, которые помогают организовать обращение, разобраться в услугах и выбрать подходящий формат получения медицинской помощи.</p>
          </div>
        </section>
      )}

  {page.profile && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Physician",
              name: page.profile.name,
              description: page.intro,
              url: `https://aibolit70.ru${routes.find((route) => route.contentKey === pageKey)?.path ?? "/"}`,
              image: `https://aibolit70.ru${page.profile.image ?? ""}`,
              jobTitle: page.profile.role,
              worksFor: {
                "@type": "MedicalBusiness",
                name: "Детская медицинская служба «Айболит»",
                url: "https://aibolit70.ru/",
                telephone: "+7-3822-60-92-43",
                address: {
                  "@type": "PostalAddress",
                  streetAddress: "ул. Герцена, 68, стр. 2",
                  addressLocality: "Томск",
                  addressCountry: "RU"
                }
              },
              knowsAbout: page.profile.specialties
            })
          }}
        />
      )}

      {pageKey === "DoctorNaDom" && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Service",
              name: "Вызов педиатра на дом в Томске",
              serviceType: "Консультация и осмотр врача-педиатра на дому",
              description: page.intro,
              url: "https://aibolit70.ru/uslugi-i-ceny/vyzov-pediatra-na-dom/",
              provider: {
                "@type": "MedicalBusiness",
                name: "Детская медицинская служба «Айболит»",
                telephone: "+7-3822-60-92-43",
                address: {
                  "@type": "PostalAddress",
                  streetAddress: "ул. Герцена, 68, стр. 2",
                  addressLocality: "Томск",
                  addressCountry: "RU"
                }
              },
              areaServed: { "@type": "City", name: "Томск" }
            })
          }}
        />
      )}

      {page.profile && (
        <section className="content-profile">
          {page.profile.image ? (
            <Image
              className="content-profile__photo"
              src={page.profile.image}
              alt={`${page.profile.name} — ${page.profile.role}, детский врач медицинской службы «Айболит» в Томске`}
              title={`${page.profile.name} — ${page.profile.role}, приём детей в Томске`}
              width={560}
              height={680}
              sizes="(max-width: 760px) 240px, 280px"
              priority
            />
          ) : <div className="content-profile__avatar" aria-hidden="true">{page.profile.initials}</div>}
          <div className="content-profile__info">
            <p className="content-profile__role">{page.profile.role}</p>
            <p className="content-profile__experience">{page.profile.experience}</p>
            <div className="content-profile__tags">{page.profile.specialties.map((item) => <span key={item}>{item}</span>)}</div>
          </div>
        </section>
      )}

      {pageKey === "SvedeniyaSpecialistah" && (
        <section className="specialists-table-section" aria-labelledby="specialists-table-title">
          <div className="content-section__heading">
            <span aria-hidden="true" />
            <h2 id="specialists-table-title">Сведения о специалистах</h2>
          </div>
          <div className="specialists-table-wrap" role="region" aria-label="Таблица сведений о специалистах" tabIndex={0}>
            <table className="specialists-table">
              <thead>
                <tr>
                  <th scope="col">ФИО</th>
                  <th scope="col">Должность</th>
                  <th scope="col">Сертификат</th>
                  <th scope="col">Профиль</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Садовникова Елена Геннадьевна</th>
                  <td>Директор, врач-педиатр, аллерголог</td>
                  <td>«Педиатрия» — до 25.11.2030</td>
                  <td><Link className="specialists-table__button" href={ROUTES.doctorSadovnikova}>Подробнее <span aria-hidden="true">→</span></Link></td>
                </tr>
                <tr>
                  <th scope="row">Петухова Ольга Викторовна</th>
                  <td>Главный врач, врач-педиатр</td>
                  <td>«Педиатрия» — до 27.11.2030</td>
                  <td><Link className="specialists-table__button" href={ROUTES.doctorPetuhova}>Подробнее <span aria-hidden="true">→</span></Link></td>
                </tr>
                <tr>
                  <th scope="row">Шевченко Анастасия Николаевна</th>
                  <td>Врач-педиатр, неонатолог</td>
                  <td>«Педиатрия» — до 09.12.2025</td>
                  <td><Link className="specialists-table__button" href={ROUTES.doctorShevchenko}>Подробнее <span aria-hidden="true">→</span></Link></td>
                </tr>
                <tr>
                  <th scope="row">Остроухова Наталья Петровна</th>
                  <td>Врач-педиатр · врач-остеопат</td>
                  <td>«Педиатрия» — до 25.11.2030<br />«Остеопатия» — до 05.06.2031</td>
                  <td><Link className="specialists-table__button" href={ROUTES.doctorOstrouhova}>Подробнее <span aria-hidden="true">→</span></Link></td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      )}

      {page.cards && (
        <div className={pageKey === "Blog" ? "content-cards blog-articles" : "content-cards"}>
          {page.cards.map((card, index) => (
            <Link className={pageKey === "Blog" ? "content-card blog-article-card" : "content-card"} href={card.href} key={card.href}>
              {card.image ? <Image className="content-card__photo" src={card.image} alt={`${card.title} — ${card.description}`}
                title={`${card.title} — статья о здоровье детей на сайте «Айболит», Томск`} width={640} height={380} sizes="(max-width: 760px) 100vw, 50vw" /> : <span className="content-card__index">{String(index + 1).padStart(2, "0")}</span>}
              {card.meta && <span className="content-card__meta">{card.meta}</span>}
              <h2>{card.title}</h2>
              <p>{card.description}</p>
              <span className="content-card__more">Подробнее <span aria-hidden="true">↗</span></span>
            </Link>
          ))}
        </div>
      )}

      {page.highlights && pageKey !== "ProgramTwo" && pageKey !== "ProgramThree" && pageKey !== "ChekUp" && (
        <div className="content-highlights">
          {page.highlights.map((item) => (
            <article className="content-highlight" key={item.mark}>
              <span className="content-highlight__mark">{item.mark}</span>
              <h2>{item.title}</h2>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      )}

      {page.action && pageKey !== "Prices" && (
        <aside className="content-action">
          <div>
            <h2>{page.action.title}</h2>
            <p>{page.action.description}</p>
          </div>
          <a className="button button--primary content-action__button" href={page.action.href}>
            {page.action.label}<span aria-hidden="true">→</span>
          </a>
        </aside>
      )}

      {page.reviews && <PatientReviewsList reviews={page.reviews} />}

      {pageKey === "Prices" && page.sections && (
        <div className="price-page">
          {page.sections.map((section, index) => (
            <section className={`price-section ${section.heading === "Программы наблюдения" ? "price-section--programs" : ""} ${section.heading === "Чекапы" ? "price-section--checkups" : ""} ${section.heading === "Стоимость выезда за пределы Томска" ? "price-section--areas" : ""}`} key={section.heading ?? index}>
              {section.heading && (
                <div className="price-section__heading">
                  <span className="price-section__number">{String(index + 1).padStart(2, "0")}</span>
                  <h2>{section.heading}</h2>
                </div>
              )}
              {section.bullets && section.heading === "Программы наблюдения" ? (
                <div className="price-programs">
                  {section.bullets.map((item) => {
                    const separator = item.lastIndexOf(" — ");
                    const title = separator >= 0 ? item.slice(0, separator) : item;
                    const amount = separator >= 0 ? item.slice(separator + 3) : "";
                    return (
                      <article className="price-program" key={item}>
                        <h3>{title}</h3>
                        {amount && <p className="price-program__amount">{amount}</p>}
                      </article>
                    );
                  })}
                </div>
              ) : section.bullets && section.heading === "Чекапы" ? (
                <div className="price-checkups">
                  {section.bullets.map((item) => {
                    const separator = item.lastIndexOf(" — ");
                    const title = separator >= 0 ? item.slice(0, separator) : item;
                    const amount = separator >= 0 ? item.slice(separator + 3) : "";
                    return (
                      <article className="price-checkup" key={item}>
                        <span className="price-checkup__label">МЕДИЦИНСКИЙ ОСМОТР</span>
                        <h3>{title}</h3>
                        {amount && <p className="price-program__amount">{amount}</p>}
                      </article>
                    );
                  })}
                </div>
              ) : section.bullets ? (
                <div className="price-list">
                  {section.bullets.map((item) => {
                    const separator = item.lastIndexOf(" — ");
                    const title = separator >= 0 ? item.slice(0, separator) : item;
                    const amount = separator >= 0 ? item.slice(separator + 3) : "";
                    return (
                      <div className="price-list__row" key={item}>
                        <span>{title}</span>
                        {amount && <strong>{amount}</strong>}
                      </div>
                    );
                  })}
                </div>
              ) : null}
              {section.paragraphs?.map((paragraph) => <p className="price-section__paragraph" key={paragraph}>{paragraph}</p>)}
              {section.note && <p className="price-section__note">{section.note}</p>}
            </section>
          ))}
        </div>
      )}

      {pageKey === "Prices" && page.action && (
        <aside className="content-action">
          <div>
            <h2>{page.action.title}</h2>
            <p>{page.action.description}</p>
          </div>
          <a className="button button--primary content-action__button" href={page.action.href}>
            {page.action.label}<span aria-hidden="true">→</span>
          </a>
        </aside>
      )}

      {pageKey !== "Prices" && pageKey !== "ProgramTwo" && pageKey !== "MedicalCertificates" && page.sections?.filter((section) => pageKey !== "ChekUp" || section.heading === "Как записаться на чек-ап").map((section, index) => {
        const profileIllustration = page.profile ? getProfileIllustrationKind(section.heading, index) : null;
        return (
          <section className={`content-section${page.profile ? ` content-section--profile-block content-section--profile-block-${index % 4}` : ""}`} key={section.heading ?? index}>
            <div className={page.profile ? "profile-block__content" : undefined}>
              {section.heading && <div className="content-section__heading"><span aria-hidden="true" /> <h2>{section.heading}</h2></div>}
              {section.paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              {section.bullets && (
                <ul>{section.bullets.map((item) => <li key={item}>{item}</li>)}</ul>
              )}
              {section.links && (
                <ul className="content-link-list">
                  {section.links.map((item) => (
                    <li key={item.href}>
                      {item.href.startsWith("http") ? (
                        <a href={item.href} target="_blank" rel="noreferrer">{item.label}</a>
                      ) : (
                        <Link href={item.href}>{item.label}</Link>
                      )}
                    </li>
                  ))}
                </ul>
              )}
              {section.note && <p className="content-note">{section.note}</p>}
            </div>
            {profileIllustration && (
              <div className="profile-block__illustration-wrap">
                <ProfileSectionIllustration
                  kind={profileIllustration}
                  label={`${section.heading ?? "Раздел профиля врача"} — тематическая иллюстрация`}
                />
              </div>
            )}
          </section>
        );
      })}

      {pageKey === "ProgramTwo" && (
        <section className="program-documents" aria-labelledby="program-two-documents-title">
          <div className="content-section__heading"><span aria-hidden="true" /> <h2 id="program-two-documents-title">Документы программы</h2></div>
          <p>В приложении к договору указан состав услуг и базовые условия программы. Перед оформлением уточните актуальную редакцию документа и стоимость у администратора.</p>
          <div className="program-documents__list">
            <a href="/documents/programs/healthy-child-home-standard-appendix.pdf" target="_blank" rel="noreferrer"><span><strong>Приложение к договору № 1</strong><small>PDF-документ</small></span><b aria-hidden="true">↓</b></a>


    </div>
        </section>
      )}
{(
        pageKey === "Uslugi" ||
        pageKey === "Doctors" ||
        pageKey === "Programs" ||
        pageKey === "DoctorNaDom" ||
        pageKey === "Pediatr" ||
        pageKey === "ChekUp" ||
        pageKey === "MedicalCertificates" ||
        pageKey === "SanatornoKurortnayaKarta" ||
        ["SpravkavShkolu", "SpravkavDetskiiSad", "SpravkavBassein", "SpravkavZdorove", "SpravkaForma026u", "MedicinskayaSpravka079u"].includes(pageKey) ||
        ["ProgramOne", "ProgramTwo", "ProgramThree"].includes(pageKey) ||
        ["DoctorSadovnikova", "DoctorPetuhova", "DoctorShevchenko", "DoctorOstrouhova"].includes(pageKey) ||
        pageKey === "Contacts"
      ) && (
        <aside className="content-action content-action--call-doctor">
          <div>
            <h2>Нужен врач для ребёнка?</h2>
            <p>Оставьте контакты — администратор свяжется с вами, уточнит адрес и поможет согласовать вызов врача на дом.</p>
          </div>
          <HomeCallModalTrigger variant="secondary" />
        </aside>
      )}

    </div>
  );
}
