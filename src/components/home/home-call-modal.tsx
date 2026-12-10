"use client";

import { useEffect, useState, type FormEvent } from "react";
import { createPortal } from "react-dom";
import { ArrowRight, CalendarCheck, X } from "lucide-react";
import styles from "@/app/home.module.scss";

const CONSENT_URL = "https://aibolit70.ru/docs/soglasie-na-obrabotku-personalnyh-dannyh-klientov-fizicheskih-lic.pdf";
const POLICY_URL = "https://aibolit70.ru/docs/politika-obrabotki-personalnyh-dannyh-ooo-ajbolit.pdf";

export function HomeCallModalTrigger({ variant = "primary" }: { variant?: "primary" | "secondary" }) {
  const [isOpen, setIsOpen] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [consent, setConsent] = useState(false);
  const [website, setWebsite] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!consent || status === "sending") return;
    setStatus("sending");
    try {
      const response = await fetch("/api/home-call", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, phone, consent, website }),
      });
      if (!response.ok) throw new Error("Не удалось отправить заявку");
      setStatus("success");
      setName("");
      setPhone("");
      setConsent(false);
      setWebsite("");
    } catch {
      setStatus("error");
    }
  }

  return (
    <>
      <button className={variant === "secondary" ? styles.secondary : styles.primary} type="button" onClick={() => { setStatus("idle"); setIsOpen(true); }}>
        <CalendarCheck size={19} aria-hidden="true" />
        <span>Вызвать врача</span>
        <ArrowRight size={19} aria-hidden="true" />
      </button>
      {isOpen && typeof document !== "undefined" && createPortal(
        <div className={styles.callModalOverlay} onMouseDown={(event) => { if (event.target === event.currentTarget) setIsOpen(false); }}>
          <section className={styles.callModal} role="dialog" aria-modal="true" aria-labelledby="home-call-title">
            <button className={styles.callModalClose} type="button" aria-label="Закрыть форму" onClick={() => setIsOpen(false)}>
              <X size={20} />
            </button>
            <p className={styles.callModalEyebrow}>Детская медицинская служба «Айболит»</p>
            <h2 className={styles.callModalTitle} id="home-call-title">Вызвать врача на дом</h2>
            <p className={styles.callModalDescription}>Оставьте контакты — администратор свяжется с вами, уточнит адрес и детали вызова.</p>
            {status === "success" ? (
              <p className={styles.callModalMessage} role="status">Заявка отправлена. Спасибо! Мы свяжемся с вами.</p>
            ) : (
              <form className={styles.callModalForm} onSubmit={handleSubmit}>
                <label className={styles.callModalField}>
                  Имя
                  <input name="name" autoComplete="name" value={name} onChange={(event) => setName(event.target.value)} required maxLength={100} placeholder="Как к вам обращаться" />
                </label>
                <label className={styles.callModalField}>
                  Телефон
                  <input name="phone" type="tel" autoComplete="tel" inputMode="tel" value={phone} onChange={(event) => setPhone(event.target.value)} required minLength={6} maxLength={30} placeholder="+7 (___) ___-__-__" />
                </label>
                <label className={styles.callModalConsent}>
                  <input type="checkbox" checked={consent} onChange={(event) => setConsent(event.target.checked)} required />
                  <span>Вы даёте <a href={CONSENT_URL} target="_blank" rel="noreferrer">согласие</a> на обработку <a href={POLICY_URL} target="_blank" rel="noreferrer">персональных данных</a>.</span>
                </label>
                <label className={styles.callModalHoneypot} aria-hidden="true">
                  Не заполняйте это поле
                  <input tabIndex={-1} autoComplete="off" value={website} onChange={(event) => setWebsite(event.target.value)} />
                </label>
                {status === "error" && <p className={`${styles.callModalMessage} ${styles.callModalMessageError}`} role="alert">Не удалось отправить заявку. Попробуйте ещё раз или позвоните нам.</p>}
                <button className={styles.callModalSubmit} type="submit" disabled={!consent || status === "sending"}>
                  {status === "sending" ? "Отправляем…" : "Отправить заявку"}
                </button>
              </form>
            )}
          </section>
        </div>,
        document.body
      )}
    </>
  );
}
