"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import styles from "./cookie-consent.module.scss";

const CONSENT_COOKIE = "aibolit_cookie_consent";
const YANDEX_METRIKA_ID = 92081905;
const GOOGLE_ANALYTICS_ID = "G-BW69R82Z9V";

function loadAnalytics() {
  if (document.getElementById("yandex-metrika-script")) return;

  const yandexInit = document.createElement("script");
  yandexInit.id = "yandex-metrika-script";
  yandexInit.async = true;
  yandexInit.text = `(function(m,e,t,r,i,k,a){m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};m[i].l=1*new Date();k=e.createElement(t);a=e.getElementsByTagName(t)[0];k.async=1;k.src=r;a.parentNode.insertBefore(k,a);})(window,document,"script","https://mc.yandex.ru/metrika/tag.js","ym");ym(${YANDEX_METRIKA_ID},"init",{clickmap:true,trackLinks:true,accurateTrackBounce:true,webvisor:true});`;
  document.head.appendChild(yandexInit);

  const googleScript = document.createElement("script");
  googleScript.id = "google-analytics-script";
  googleScript.async = true;
  googleScript.src = `https://www.googletagmanager.com/gtag/js?id=${GOOGLE_ANALYTICS_ID}`;
  document.head.appendChild(googleScript);

  const googleInit = document.createElement("script");
  googleInit.id = "google-analytics-init";
  googleInit.text = `window.dataLayer = window.dataLayer || [];function gtag(){window.dataLayer.push(arguments);}gtag('js', new Date());gtag('config', '${GOOGLE_ANALYTICS_ID}');`;
  document.head.appendChild(googleInit);
}

export function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const hasConsent = document.cookie
      .split("; ")
      .some((item) => item.startsWith(`${CONSENT_COOKIE}=accepted`));

    if (hasConsent) {
      loadAnalytics();
    } else {
      setVisible(true);
    }
  }, []);

  const acceptCookies = () => {
    document.cookie = `${CONSENT_COOKIE}=accepted; Max-Age=15552000; Path=/; SameSite=Lax${window.location.protocol === "https:" ? "; Secure" : ""}`;
    setVisible(false);
    loadAnalytics();
  };

  if (!visible) return null;

  return (
    <aside className={styles.banner} aria-label="Уведомление об использовании cookie">
      <div className={styles.content}>
        <p className={styles.text}>
          Мы используем файлы cookie и сервисы аналитики, чтобы сайт работал корректно
          и становился удобнее. Продолжая работу, вы можете принять их использование.
          Подробнее — в{" "}
          <Link href="/obrabotka-personalnyh-dannyh/">Политике обработки персональных данных</Link>.
        </p>
        <button className={styles.button} type="button" onClick={acceptCookies}>
          Принять
        </button>
      </div>
    </aside>
  );
}
