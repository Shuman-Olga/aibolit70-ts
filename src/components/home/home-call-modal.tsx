"use client";

import { useEffect, useState, type FormEvent } from "react";
import { createPortal } from "react-dom";
import { Phone, Stethoscope, X } from "lucide-react";
import styles from "@/app/home.module.scss";

const CONSENT_URL = "https://aibolit70.ru/docs/soglasie-na-obrabotku-personalnyh-dannyh-klientov-fizicheskih-lic.pdf";
const POLICY_URL = "https://aibolit70.ru/docs/politika-obrabotki-personalnyh-dannyh-ooo-ajbolit.pdf";
const EMAILJS_PUBLIC_KEY = "PhUOVu-NXcTpMJR7t";

export function HomeCallModalTrigger({ variant = "primary", mode = "call", icon = "phone", onOpen }: { variant?: "primary" | "secondary" | "floating" | "header"; mode?: "call" | "callback"; icon?: "phone" | "stethoscope"; onOpen?: () => void }) {
  const [isOpen, setIsOpen] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [doctor, setDoctor] = useState("Педиатр");
  const [comment, setComment] = useState("");
  const [consent, setConsent] = useState(false);
  const [website, setWebsite] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [missingFields, setMissingFields] = useState<string[]>([]);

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
    if (status === "sending") return;
    const missing: string[] = [];
    if (!name.trim()) missing.push("имя");
    if (!phone.trim()) missing.push("телефон");
    if (!consent) missing.push("согласие на обработку персональных данных");
    if (missing.length) {
      setMissingFields(missing);
      setStatus("idle");
      return;
    }
    setMissingFields([]);
    setStatus("sending");
    try {
      if (website.trim()) {
        setStatus("success");
        return;
      }
      setErrorMessage("");
      const response = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          service_id: "service_3v0hnkn",
          template_id: "template_ooahi3b",
          user_id: EMAILJS_PUBLIC_KEY,
          template_params: {
            to_email: "aibolit.tomsk@gmail.com",
            subject: mode === "callback" ? "Заказ обратного звонка — сайт Айболит" : "Заявка на вызов врача — сайт Айболит",
            name: name.trim(),
            phone: phone.trim(),
            from_name: name.trim(),
            user_name: name.trim(),
            user_phone: phone.trim(),
            reply_to: "aibolit.tomsk@gmail.com",
            address: address.trim() || "Не указан",
            doctor,
            comment: comment.trim() || "Не указан",
            message: [
              mode === "callback" ? "Новая заявка на обратный звонок с сайта «Айболит»" : "Новая заявка на вызов врача с сайта «Айболит»",
              "",
              `Имя: ${name.trim()}`,
              `Телефон: ${phone.trim()}`,
              ...(mode === "callback" ? ["Просьба перезвонить клиенту."] : [
                `Адрес вызова: ${address.trim() || "Не указан"}`,
                `Врач: ${doctor}`,
                `Комментарий: ${comment.trim() || "Не указан"}`,
              ]),
              "Согласие на обработку персональных данных: Да",
              `Время отправки: ${new Date().toLocaleString("ru-RU")}`,
            ].join("\n"),
            consent: "Да",
            consent_url: CONSENT_URL,
            policy_url: POLICY_URL,
            time: new Date().toLocaleString("ru-RU"),
          },
        }),
      });
      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(errorText || "EmailJS не принял заявку");
      }
      setStatus("success");
      setName("");
      setPhone("");
      setAddress("");
      setDoctor("Педиатр");
      setComment("");
      setConsent(false);
      setWebsite("");
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : String(error));
      setStatus("error");
    }
  }

  return (
    <>
      <button
        className={variant === "floating" ? "floating-callback-button" : variant === "header" ? "header-call-button" : variant === "secondary" ? styles.secondary : styles.primary}
        type="button"
        aria-label={mode === "callback" ? "Заказать обратный звонок" : "Вызвать врача"}
        title={mode === "callback" ? "Заказать обратный звонок" : "Вызвать врача"}
        onClick={() => { setStatus("idle"); onOpen?.(); setIsOpen(true); }}
      >
        {variant === "floating" ? (
          <Phone size={31} strokeWidth={2.6} aria-hidden="true" />
        ) : (
          <>
            {icon === "stethoscope" ? (
              <Stethoscope size={19} aria-hidden="true" />
            ) : (
              <Phone size={19} aria-hidden="true" />
            )}
            <span>{mode === "callback" ? "Заказать звонок" : "Вызвать врача"}</span>
          </>
        )}
      </button>
      {isOpen && typeof document !== "undefined" && createPortal(
        <div className={styles.callModalOverlay} onMouseDown={(event) => { if (event.target === event.currentTarget) setIsOpen(false); }}>
          <section className={styles.callModal} role="dialog" aria-modal="true" aria-labelledby="home-call-title">
            <button className={styles.callModalClose} type="button" aria-label="Закрыть форму" onClick={() => setIsOpen(false)}>
              <X size={20} />
            </button>
            <p className={styles.callModalEyebrow}>Детская медицинская служба «Айболит»</p>
            <h2 className={styles.callModalTitle} id="home-call-title">{mode === "callback" ? "Заказать обратный звонок" : "Вызвать врача на дом"}</h2>
            <p className={styles.callModalDescription}>{mode === "callback" ? "Оставьте имя и номер телефона. Администратор перезвонит вам в рабочее время." : "Укажите контакты и данные для вызова. Администратор свяжется с вами для подтверждения."}</p>
            {status === "success" ? (
              <p className={styles.callModalMessage} role="status">Заявка отправлена. Спасибо! Мы свяжемся с вами.</p>
            ) : (
              <form className={styles.callModalForm} onSubmit={handleSubmit} noValidate>
                <label className={`${styles.callModalField} ${missingFields.includes("имя") ? styles.callModalFieldInvalid : ""}`}>
                  Имя <span className={styles.callModalRequired}>*</span>
                  <input name="name" autoComplete="name" value={name} aria-invalid={missingFields.includes("имя")} onChange={(event) => { setName(event.target.value); setMissingFields((fields) => fields.filter((field) => field !== "имя")); }} required maxLength={100} placeholder="Как к вам обращаться" />
                  {missingFields.includes("имя") && <small className={styles.callModalFieldHint}>Заполните имя</small>}
                </label>
                <label className={`${styles.callModalField} ${missingFields.includes("телефон") ? styles.callModalFieldInvalid : ""}`}>
                  Телефон <span className={styles.callModalRequired}>*</span>
                  <input name="phone" type="tel" autoComplete="tel" inputMode="tel" value={phone} aria-invalid={missingFields.includes("телефон")} onChange={(event) => { setPhone(event.target.value); setMissingFields((fields) => fields.filter((field) => field !== "телефон"));  }} required minLength={6} maxLength={30} placeholder="+7 (___) ___-__-__" />
                  {missingFields.includes("телефон") && <small className={styles.callModalFieldHint}>Укажите телефон</small>}
                </label>
                {mode === "call" && <><label className={styles.callModalField}>
                  Адрес вызова
                  <input name="address" autoComplete="street-address" value={address} onChange={(event) => setAddress(event.target.value)} maxLength={250} placeholder="Улица, дом, квартира" />
                </label>
                <label className={styles.callModalField}>
                  Какой врач нужен?
                  <select name="doctor" value={doctor} onChange={(event) => setDoctor(event.target.value)}>
                    <option value="Педиатр">Педиатр</option>
                    <option value="ЛОР">ЛОР</option>
                    <option value="Окулист">Окулист</option>
                    <option value="Невролог">Невролог</option>
                    <option value="Хирург">Хирург</option>
                  </select>
                </label>
                <label className={styles.callModalField}>
                  Комментарий
                  <textarea name="comment" value={comment} onChange={(event) => setComment(event.target.value)} maxLength={1000} rows={3} placeholder="Возраст ребёнка, жалобы или удобное время — по желанию" />
                </label>
                </>}
                <label className={`${styles.callModalConsent} ${missingFields.includes("согласие на обработку персональных данных") ? styles.callModalConsentInvalid : ""}`}>
                  <input type="checkbox" checked={consent} aria-invalid={missingFields.includes("согласие на обработку персональных данных")} onChange={(event) => { setConsent(event.target.checked); setMissingFields((fields) => fields.filter((field) => field !== "согласие на обработку персональных данных"));  }} required />
                  <span>Вы даёте <a href={CONSENT_URL} target="_blank" rel="noreferrer">согласие</a> на обработку <a href={POLICY_URL} target="_blank" rel="noreferrer">персональных данных</a>. <b className={styles.callModalRequired}>*</b></span>
                </label>
                <label className={styles.callModalHoneypot} aria-hidden="true">
                  Не заполняйте это поле
                  <input tabIndex={-1} autoComplete="off" value={website} onChange={(event) => setWebsite(event.target.value)} />
                </label>
                {status === "error" && <p className={`${styles.callModalMessage} ${styles.callModalMessageError}`} role="alert">Не удалось отправить заявку. {errorMessage || "Попробуйте ещё раз или позвоните нам."}</p>}
                <button className={styles.callModalSubmit} type="submit" disabled={status === "sending"}>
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
