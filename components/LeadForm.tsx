"use client";

import { FormEvent, useMemo, useRef, useState } from "react";
import { PhoneInput } from "@/components/PhoneInput";
import { BUSINESS } from "@/config/business";
import { analytics } from "@/features/analytics/analytics";
import { getAttribution } from "@/features/attribution/attribution";
import { normalizePhone, validateRussianPhone } from "@/features/phone/phone";

const needs = ["Фасады", "Столешница", "Другое"];
const materials = ["Эмаль", "Шпон", "Массив", "ПЭТ", "Fenix", "ПВХ", "Не знаю"];

type Status = "idle" | "loading" | "success" | "error";

export function LeadForm({ product = "" }: { product?: string }) {
  const [step, setStep] = useState(0);
  const fieldsetRef = useRef<HTMLFieldSetElement>(null);
  const submitting = useRef(false);
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [form, setForm] = useState({
    product,
    need: "Фасады",
    material: "Не знаю",
    area: "",
    name: "",
    phone: "",
    email: "",
    message: "",
    consent: false,
  });

  const progress = useMemo(() => `${((step + 1) / 4) * 100}%`, [step]);

  function updateField(name: keyof typeof form, value: string | boolean) {
    setForm((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: "" }));
  }

  function next() {
    analytics.track("lead_start", { step });
    setStep((current) => Math.min(current + 1, 3));
    requestAnimationFrame(() => fieldsetRef.current?.focus());
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting.current) return;

    const nextErrors: Record<string, string> = {};
    if (!form.name.trim()) nextErrors.name = "Укажите имя";
    if (!validateRussianPhone(form.phone)) nextErrors.phone = "Укажите телефон в формате +7 (___) ___-__-__";
    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) nextErrors.email = "Проверьте адрес электронной почты";
    if (!form.consent) nextErrors.consent = "Нужно согласие на обработку данных";

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      requestAnimationFrame(() => fieldsetRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus());
      return;
    }

    submitting.current = true;
    setStatus("loading");

    try {
      const attribution = getAttribution();
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          phone: normalizePhone(form.phone),
          email: form.email.trim(),
          message: form.message,
          product: form.product || form.need,
          material: form.material,
          area: form.area,
          page: window.location.pathname,
          attribution,
          createdAt: new Date().toISOString(),
        }),
      });

      if (!response.ok) {
        throw new Error("Lead submit failed");
      }

      analytics.track("lead_submit", { material: form.material, product: form.product || form.need });
      setStatus("success");
    } catch {
      setStatus("error");
    } finally {
      submitting.current = false;
    }
  }

  if (status === "success") {
    return (
      <div className="form-state success" role="status">
        <span>Заявка принята.</span>
        <p>Заявка отправлена. Менеджер свяжется с вами для уточнения деталей и индивидуального расчёта.</p>
      </div>
    );
  }

  return (
    <form className="lead-form" onSubmit={submit} noValidate>
      <div className="stepper" aria-live="polite"><span>Шаг {step + 1} из 4</span><span>{["Задача", "Материал", "Детали", "Контакты"][step]}</span></div>
      <div className="form-progress" aria-hidden="true">
        <span style={{ width: progress }} />
      </div>

      {step === 0 && (
        <fieldset ref={fieldsetRef} tabIndex={-1}>
          <legend>Что нужно?</legend>
          <div className="choice-grid">
            {needs.map((need) => (
              <button
                className={form.need === need ? "choice active" : "choice"}
                aria-pressed={form.need === need}
                key={need}
                onClick={() => updateField("need", need)}
                type="button"
              >
                {need}
              </button>
            ))}
          </div>
          <button className="btn primary" onClick={next} type="button">Дальше</button>
        </fieldset>
      )}

      {step === 1 && (
        <fieldset ref={fieldsetRef} tabIndex={-1}>
          <legend>Материал</legend>
          <div className="choice-grid">
            {materials.map((material) => (
              <button
                className={form.material === material ? "choice active" : "choice"}
                aria-pressed={form.material === material}
                key={material}
                onClick={() => updateField("material", material)}
                type="button"
              >
                {material}
              </button>
            ))}
          </div>
          <button className="btn primary" onClick={next} type="button">Дальше</button>
        </fieldset>
      )}

      {step === 2 && (
        <fieldset ref={fieldsetRef} tabIndex={-1}>
          <legend>Объём</legend>
          <label>
            Примерная площадь или комментарий
            <textarea
              value={form.area}
              onChange={(event) => updateField("area", event.target.value)}
              placeholder="Например: кухня 7 м² фасадов, нужен матовый цвет"
            />
          </label>
          <button className="btn primary" onClick={next} type="button">Дальше</button>
        </fieldset>
      )}

      {step === 3 && (
        <fieldset ref={fieldsetRef} tabIndex={-1}>
          <legend>Контакты</legend>
          <label>
            Имя
            <input aria-label="Имя" autoComplete="name" required aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? "lead-name-error" : undefined} value={form.name} onChange={(event) => updateField("name", event.target.value)} />
            {errors.name && <span id="lead-name-error" className="field-error" role="alert">{errors.name}</span>}
          </label>
          <label>
            Электронная почта <span className="optional-label">необязательно</span>
            <input
              aria-invalid={Boolean(errors.email)}
              aria-label="Электронная почта"
              aria-describedby={errors.email ? "lead-email-error" : undefined}
              autoComplete="email"
              inputMode="email"
              type="email"
              value={form.email}
              onChange={(event) => updateField("email", event.target.value)}
            />
            {errors.email && <span id="lead-email-error" className="field-error" role="alert">{errors.email}</span>}
          </label>
          <label>
            Телефон
            <PhoneInput aria-label="Телефон" required aria-invalid={Boolean(errors.phone)} aria-describedby={errors.phone ? "lead-phone-error" : undefined} value={form.phone} onValueChange={(formatted) => updateField("phone", formatted)} />
            {errors.phone && <span id="lead-phone-error" className="field-error" role="alert">{errors.phone}</span>}
          </label>
          <label>
            Комментарий
            <textarea value={form.message} onChange={(event) => updateField("message", event.target.value)} />
          </label>
          <label className="checkbox">
            <input
              checked={form.consent}
              required
              aria-invalid={Boolean(errors.consent)}
              aria-describedby={errors.consent ? "lead-consent-error" : undefined}
              onChange={(event) => updateField("consent", event.target.checked)}
              type="checkbox"
            />
            <span>Согласен на <a href="/privacy" target="_blank" rel="noreferrer">обработку персональных данных</a></span>
          </label>
          {errors.consent && <span id="lead-consent-error" className="field-error" role="alert">{errors.consent}</span>}
          <button className="btn primary" disabled={status === "loading"} type="submit">
            {status === "loading" ? "Отправляем" : "Отправить заявку"}
          </button>
          {status === "error" && (
            <p className="field-error" role="alert">Не удалось подтвердить отправку заявки. Позвоните нам: <a href={BUSINESS.phone.href}>{BUSINESS.phone.display}</a>.</p>
          )}
        </fieldset>
      )}
      {step > 0 && <button className="form-back" type="button" disabled={status === "loading"} onClick={() => { setStep(current => current - 1); requestAnimationFrame(() => fieldsetRef.current?.focus()); }}>Предыдущий шаг</button>}
    </form>
  );
}
