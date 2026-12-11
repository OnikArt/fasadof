import { BrandLogo } from "@/components/BrandLogo";
import { BUSINESS } from "@/config/business";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="page-shell">
        <div className="footer-opening"><div className="footer-statement">Ваш интерьер.<br /><span>Ваш характер.</span></div><a className="btn cream" href="/#order">Обсудить проект</a></div>
        <div className="footer-grid">
          <a className="footer-brand" href="/" aria-label="ФасадоФ — на главную"><BrandLogo /></a>
          <nav className="footer-links" aria-label="Каталог и информация">
            <a href="/catalog">Каталог материалов</a><a href="/contacts">Контакты и шоурум</a>
            <a href="/#delivery">Условия доставки</a><a href="/#order">Рассчитать проект</a>
          </nav>
          <div className="footer-contact"><a href={BUSINESS.phone.href}>{BUSINESS.phone.display}</a><a href={BUSINESS.emailHref}>{BUSINESS.email}</a><p>{BUSINESS.address}</p></div>
          <div className="footer-schedule"><strong>Ждём в шоуруме</strong>{BUSINESS.workingHours.schedule.map(item => <span key={item.label}>{item.label}: {item.value}</span>)}<div className="social-links"><a href={BUSINESS.socials.vk} target="_blank" rel="noreferrer">VK</a><a href={BUSINESS.socials.max} target="_blank" rel="noreferrer">MAX</a><a href={BUSINESS.socials.yandexMaps} target="_blank" rel="noreferrer">На карте</a></div></div>
        </div>
        <div className="footer-credit"><span>© {new Date().getFullYear()} ФасадоФ</span><a href="/privacy">Политика и согласие</a><a href="/admin/login">Для сотрудников</a><span>Digital by OnikArt</span></div>
      </div>
    </footer>
  );
}
