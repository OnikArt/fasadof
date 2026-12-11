import type { Metadata } from "next";
import { BUSINESS } from "@/config/business";
import { SiteHeader } from "@/components/SiteHeader";

export const metadata: Metadata = {
  title: "Политика конфиденциальности и согласие",
  description: "Политика обработки персональных данных и согласие посетителей сайта ФасадоФ.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <><SiteHeader /><main id="main-content" tabIndex={-1} className="section privacy-page">
      <p className="eyebrow">Персональные данные</p>
      <h1>Политика и согласие</h1>
      <nav className="privacy-navigation" aria-label="Разделы политики">
        <a href="#privacy-data">Какие данные</a><a href="#privacy-purpose">Цели обработки</a><a href="#privacy-storage">Хранение</a><a href="#privacy-consent">Согласие и отзыв</a><a href="#privacy-contacts">Контакты</a>
      </nav>
      <div className="privacy-box">
        <section id="privacy-data">
          <h2>Какие данные обрабатываются</h2>
          <p>При отправке заявки сайт получает имя, телефон, комментарий, выбранный материал и технические сведения об источнике обращения.</p>
        </section>
        <section id="privacy-purpose">
          <h2>Для чего нужны данные</h2>
          <p>Данные используются только для ответа на обращение, подготовки расчёта, связи с клиентом и оценки работы сайта.</p>
        </section>
        <section id="privacy-storage">
          <h2>Передача и хранение</h2>
          <p>Обращения хранятся в защищённом хранилище сайта и могут передаваться используемому сервису поддержки для связи с менеджером. Данные не публикуются и не используются для целей, не связанных с обращением.</p>
        </section>
        <section id="privacy-consent">
          <h2>Согласие и отзыв</h2>
          <p>Отправляя форму и отмечая согласие, посетитель подтверждает добровольную передачу указанных данных. Запрос на уточнение или удаление можно направить по адресу <a href={BUSINESS.emailHref}>{BUSINESS.email}</a> либо по телефону <a href={BUSINESS.phone.href}>{BUSINESS.phone.display}</a>.</p>
        </section>
        <section id="privacy-contacts">
          <h2>Контакты</h2>
          <p>{BUSINESS.name}, {BUSINESS.address}. По вопросам обработки персональных данных напишите на <a href={BUSINESS.emailHref}>{BUSINESS.email}</a> или позвоните по номеру <a href={BUSINESS.phone.href}>{BUSINESS.phone.display}</a>.</p>
        </section>
      </div>
      <a className="btn secondary" href="/">На главную</a>
    </main></>
  );
}
