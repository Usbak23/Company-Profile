"use client";

import { useRef, useState } from "react";
import { useLanguage } from "../context/LanguageContext";
import translations from "../translations";
import styles from "../[lang]/contact/contact.module.css";

// EmailJS credentials come from .env.local (NEXT_PUBLIC_EMAILJS_*)
const EMAILJS_SERVICE_ID = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
const EMAILJS_TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
const EMAILJS_PUBLIC_KEY = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

/** The contact form; the only interactive part of the contact page. */
export default function ContactForm() {
  const { lang } = useLanguage();
  const t = translations[lang].contact;

  const formRef = useRef(null);
  const [status, setStatus] = useState("idle"); // idle | sending | success | error
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus("sending");
    setErrorMsg("");

    try {
      const { default: emailjs } = await import("@emailjs/browser");
      await emailjs.sendForm(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, formRef.current, EMAILJS_PUBLIC_KEY);
      setStatus("success");
      formRef.current.reset();
    } catch (err) {
      console.error("EmailJS error:", err);
      setErrorMsg(err?.text || t.errorFallback);
      setStatus("error");
    }
  }

  const fields = [
    { id: "fullName", name: "name", type: "text", label: t.labelName, placeholder: t.placeholderName, autoComplete: "name" },
    { id: "corporateEmail", name: "email", type: "email", label: t.labelEmail, placeholder: t.placeholderEmail, autoComplete: "email" },
    { id: "subject", name: "subject", type: "text", label: t.labelSubject, placeholder: t.placeholderSubject, wide: true },
  ];

  return (
    <form ref={formRef} onSubmit={handleSubmit} className={styles.form} aria-labelledby="form-title">
      <h2 id="form-title" className={styles.formTitle}>
        {t.formTitle}
      </h2>

      <div className={styles.fields}>
        {fields.map((f) => (
          <div key={f.id} className={`${styles.field} ${f.wide ? styles.wide : ""}`}>
            <label htmlFor={f.id}>{f.label}</label>
            <input
              id={f.id}
              name={f.name}
              type={f.type}
              placeholder={f.placeholder}
              autoComplete={f.autoComplete}
              required
            />
          </div>
        ))}
        <div className={`${styles.field} ${styles.wide}`}>
          <label htmlFor="messagePayload">{t.labelMessage}</label>
          <textarea id="messagePayload" name="message" rows={6} placeholder={t.placeholderMessage} required />
        </div>
      </div>

      <div aria-live="polite">
        {status === "success" ? <p className={`${styles.feedback} ${styles.ok}`}>{t.successMsg}</p> : null}
        {status === "error" ? <p className={`${styles.feedback} ${styles.err}`}>{errorMsg}</p> : null}
      </div>

      <button type="submit" className="btn btn--primary btn--block" disabled={status === "sending"}>
        {status === "sending" ? t.sendingBtn : t.submitBtn}
      </button>
    </form>
  );
}
