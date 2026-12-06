import Image from "next/image";
import Link from "next/link";
import type { PageContentKey } from "@/types/content";
import { MIGRATED_PAGES } from "@/data/migrated-pages";
import { PatientReviewsList } from "@/components/patient-reviews-list";
import { routes } from "@/routing/route-registry";

const siteMapGroups: { title: string; keys: PageContentKey[] }[] = [
  { title: "О нас", keys: ["About", "ControllingOrgan", "Licenses", "Documents", "OurPartners", "PravovyInformation", "Vacancies"] },
  { title: "Педиатры", keys: ["Doctors", "DoctorSadovnikova", "DoctorPetuhova", "DoctorShevchenko", "DoctorOstrouhova"] },
  { title: "Программы наблюдения", keys: ["Programs", "ProgramOne", "ProgramTwo", "ProgramThree"] },
  { title: "Услуги", keys: ["ChekUp", "Uslugi", "DoctorNaDom", "Pediatr", "MedicalCertificates", "SanatornoKurortnayaKarta", "SpravkavShkolu", "SpravkavDetskiiSad", "SpravkavBassein", "SpravkavZdorove", "SpravkaForma026u", "MedicinskayaSpravka079u"] },
  { title: "Пациентам", keys: ["ForPatients", "Prices", "SposobyOplaty", "LekarstvennoeObespechenie", "PravilaPodgotovki", "SvedeniyaSpecialistah", "NalogovyjVychet", "Otzyvy"] },
  { title: "Блог", keys: ["Blog", "Post1", "Post2", "Post3", "Post4", "Post5", "Post6", "Post7", "Post8", "Post9", "Post10", "Post11", "Post12"] },
  { title: "Контакты", keys: ["Contacts"] }
];

export function MigratedPageContent({ pageKey }: { pageKey: PageContentKey }) {
  const page = MIGRATED_PAGES[pageKey];
  if (!page) return null;

  const isOverview = ["About", "Uslugi", "Doctors", "Programs"].includes(pageKey);

  return (
    <div className={["migrated-content", isOverview ? "migrated-content--overview" : "", page.profile ? "migrated-content--profile" : "", pageKey.startsWith("Program") ? "migrated-content--program" : "", pageKey === "Programs" ? "migrated-content--programs-overview" : "", pageKey === "Prices" ? "migrated-content--prices" : ""].filter(Boolean).join(" ")}>
      <section className="content-hero">
        <div className="content-hero__copy">
          <p className="lead">{page.intro}</p>
        </div>
        {pageKey === "About" ? (
          <div className="content-hero__chick-wrap" aria-hidden="true">
            <Image
              className="content-hero__chick"
              src="/images/about/about-chick.webp"
              alt=""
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
              alt="Педиатрическое наблюдение и забота о здоровье ребёнка"
              width={900}
              height={620}
              sizes="(max-width: 760px) 100vw, 38vw"
              priority
            />
          </div>
        ) : <span className="content-hero__decor" aria-hidden="true">✳</span>}
      </section>

      {pageKey === "ProgramOne" && (
        <section className="program-feature" aria-label="Программа Малыш Хоум Стандарт">
          <div className="program-feature__image-wrap">
            <Image className="program-feature__image" src="/images/programs/program-malysh-home-standard.webp" alt="Программа наблюдения за здоровьем малыша от рождения до двух лет" width={1200} height={800} sizes="(max-width: 760px) 100vw, 42vw" priority />
          </div>
          <div className="program-feature__copy">
            <span>Первые два года жизни</span>
            <h2>Плановое наблюдение малыша</h2>
            <p>Программа помогает заранее организовать визиты педиатра, профилактические осмотры и обследования. Точный перечень услуг и график обслуживания закрепляются в приложении к договору.</p>
          </div>
        </section>
      )}


      {pageKey === "ProgramTwo" && (
        <section className="healthy-program-overview" aria-labelledby="healthy-program-overview-title">
          <div className="content-section__heading"><span aria-hidden="true" /> <h2 id="healthy-program-overview-title">Состав программы</h2></div>
          <p className="healthy-program-overview__intro">Программа «Здоровый ребёнок Хоум Стандарт» рассчитана на детей от 2 до 5 лет. В неё входят регулярное наблюдение ведущего педиатра, плановые осмотры специалистов и обследования.</p>
          <div className="healthy-program-overview__grid">
            <article className="baby-program-card">
              <p className="baby-program-card__eyebrow">Ежемесячно</p>
              <h3>Ведущий врач-педиатр</h3>
              <ul>
                <li>Плановое наблюдение ребёнка на дому — один раз в месяц</li>
                <li>Вызов педиатра на дом при заболевании — по показаниям</li>
                <li>Мобильная связь с ведущим педиатром в рабочее время, с 08:00 до 20:00</li>
              </ul>
            </article>
            <article className="baby-program-card">
              <p className="baby-program-card__eyebrow">1 раз в год</p>
              <h3>Осмотры врачей-специалистов на дому</h3>
              <ul>
                <li>Невролог</li>
                <li>Хирург-ортопед</li>
                <li>Офтальмолог</li>
                <li>Оториноларинголог (ЛОР)</li>
              </ul>
            </article>
            <article className="baby-program-card">
              <p className="baby-program-card__eyebrow">1 раз в год</p>
              <h3>Плановые анализы на дому</h3>
              <ul>
                <li>Общий клинический анализ крови (развёрнутый)</li>
                <li>Общий анализ мочи</li>
                <li>Анализ кала на яйца глист</li>
              </ul>
            </article>
            <article className="baby-program-card">
              <p className="baby-program-card__eyebrow">По назначению</p>
              <h3>Дополнительные обследования и вакцинация</h3>
              <ul>
                <li>УЗИ в клинике — одно исследование в год по назначению врача</li>
                <li>Вакцинация по индивидуальному календарю</li>
                <li>Проба Манту</li>
                <li>Стоимость вакцины входит в программу</li>
              </ul>
            </article>
            <article className="baby-program-card">
              <p className="baby-program-card__eyebrow">По необходимости</p>
              <h3>Медицинская документация</h3>
              <ul>
                <li>Справка для посещения бассейна</li>
                <li>Медицинская справка по месту требования</li>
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
          <p className="baby-program-options__disclaimer">Стоимость и информация на сайте носят справочный характер и не являются публичной офертой. Для отдельных районов города и Томского района стоимость может повышаться в зависимости от расстояния. Уточните актуальную цену у администратора.</p>
        </section>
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

      {pageKey === "ProgramTwo" && (
        <section className="program-feature" aria-label="Программа Здоровый ребёнок Хоум Стандарт">
          <div className="program-feature__image-wrap">
            <Image className="program-feature__image" src="/images/programs/program-healthy-child.webp" alt="Программа наблюдения за здоровьем ребёнка от двух до пяти лет" width={1200} height={800} sizes="(max-width: 760px) 100vw, 42vw" priority />
          </div>
          <div className="program-feature__copy">
            <span>Здоровье дошкольника</span>
            <h2>Плановое наблюдение ребёнка от 2 до 5 лет</h2>
            <p>Педиатрическое сопровождение, профилактические осмотры и помощь в организации вакцинации — по программе и условиям договора.</p>
          </div>
        </section>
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
              alt="Центр микрохирургии глаза «ТомОко» в Томске"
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

  {pageKey === "DoctorSadovnikova" && page.profile && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Physician",
              name: page.profile.name,
              url: "https://aibolit70.ru/doctors/sadovnikova-elena-gennadevna/",
              image: page.profile.image,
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

      {page.profile && (
        <section className="content-profile">
          {page.profile.image ? (
            <Image
              className="content-profile__photo"
              src={page.profile.image}
              alt={page.profile.name}
              width={180}
              height={220}
              sizes="(max-width: 760px) 110px, 180px"
            />
          ) : <div className="content-profile__avatar" aria-hidden="true">{page.profile.initials}</div>}
          <div className="content-profile__info">
            <p className="content-profile__role">{page.profile.role}</p>
            <p className="content-profile__experience">{page.profile.experience}</p>
            <div className="content-profile__tags">{page.profile.specialties.map((item) => <span key={item}>{item}</span>)}</div>
          </div>
        </section>
      )}

      {page.cards && (
        <div className="content-cards">
          {page.cards.map((card, index) => (
            <Link className="content-card" href={card.href} key={card.href}>
              {card.image ? <Image className="content-card__photo" src={card.image} alt={card.title} width={640} height={380} sizes="(max-width: 760px) 100vw, 50vw" /> : <span className="content-card__index">{String(index + 1).padStart(2, "0")}</span>}
              {card.meta && <span className="content-card__meta">{card.meta}</span>}
              <h2>{card.title}</h2>
              <p>{card.description}</p>
              <span className="content-card__more">Подробнее <span aria-hidden="true">↗</span></span>
            </Link>
          ))}
        </div>
      )}

      {page.highlights && (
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

      {pageKey !== "Prices" && page.sections?.map((section, index) => (
        <section className="content-section" key={section.heading ?? index}>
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
        </section>
      ))}

      {pageKey === "ProgramTwo" && (
        <section className="program-documents" aria-labelledby="program-two-documents-title">
          <div className="content-section__heading"><span aria-hidden="true" /> <h2 id="program-two-documents-title">Документы программы</h2></div>
          <p>В приложении к договору указан состав услуг и базовые условия программы. Перед оформлением уточните актуальную редакцию документа и стоимость у администратора.</p>
          <div className="program-documents__list">
            <a href="https://aibolit70.ru/docs/prilozhenie-k-dogovoru-3.pdf" target="_blank" rel="noreferrer"><span><strong>Приложение к договору № 1</strong><small>PDF-документ</small></span><b aria-hidden="true">↓</b></a>
          </div>
        </section>
      )}
    </div>
  );
}
