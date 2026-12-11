import type { Metadata } from "next";
import { SiteHeader } from "@/components/SiteHeader";
import { BUSINESS } from "@/config/business";
import { LeadForm } from "@/components/LeadForm";

export const metadata: Metadata = {
  title: "Контакты",
  description: `${BUSINESS.name}: ${BUSINESS.address}, телефон ${BUSINESS.phone.display}, ${BUSINESS.delivery.label}.`,
  alternates: {
    canonical: "/contacts",
  },
};

export default function ContactsPage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" tabIndex={-1} className="section contacts-page">
        <nav className="breadcrumbs" aria-label="Хлебные крошки"><a href="/">Главная</a><span>/</span><span aria-current="page">Контакты</span></nav>
        <div className="contact-grid">
          <article className="contact-panel">
            <p className="eyebrow">От разговора — к проекту</p>
            <h1>Связаться с ФасадоФ</h1>
            <p className="contact-page-intro">Посмотрите материалы вживую, сравните оттенки и обсудите детали вашей будущей мебели.</p>
            <div className="contact-rows">
              <a className="contact-row" href={BUSINESS.phone.href}><span>Позвонить</span><strong>{BUSINESS.phone.display}</strong></a>
              <a className="contact-row" href={BUSINESS.emailHref}><span>Написать о проекте</span><strong>{BUSINESS.email}</strong></a>
              <a className="contact-row" href={BUSINESS.socials.yandexMaps} target="_blank" rel="noreferrer"><span>Адрес шоурума</span><strong>{BUSINESS.address}</strong></a>
            </div>
            <div className="social-links" aria-label="Социальные сети">
              <a href={BUSINESS.socials.vk} target="_blank" rel="noreferrer">VK</a>
              <a href={BUSINESS.socials.max} target="_blank" rel="noreferrer">MAX</a>
              <a href={BUSINESS.socials.yandexMaps} target="_blank" rel="noreferrer">Яндекс Карты</a>
            </div>
          </article>
          <article className="contact-panel pink">
            <p className="eyebrow">Планируем встречу</p>
            <h2>Почувствуйте<br /><em>разницу.</em></h2>
            <p>В шоуруме можно сравнить покрытия, рассмотреть фактуру и выбрать сочетание фасада со столешницей.</p>
            <span>{BUSINESS.workingHours.short}</span>
            <span>{BUSINESS.workingHours.weekend}</span>
            <a className="btn primary" href={BUSINESS.socials.yandexMaps} target="_blank" rel="noreferrer">Показать шоурум на карте</a>
            <p className="contact-delivery-note">{BUSINESS.delivery.label}. Онлайн-чат доступен на сайте; менеджеры отвечают в рабочее время.</p>
          </article>
        </div>
        <section className="contacts-page-order" id="order" aria-labelledby="contact-order-title"><div><p className="eyebrow">Индивидуальный расчёт</p><h2 id="contact-order-title">Начнём с вашей идеи.</h2><p>Укажите задачу и удобный номер для связи.</p></div><LeadForm /></section>
      </main>
    </>
  );
}
