"use client";
/* eslint-disable @next/next/no-img-element -- Responsive WebP files are optimized at source; the VPS does not require an image proxy. */
import { useEffect } from "react";
import { SiteHeader } from "@/components/SiteHeader";
import { ProductCard } from "@/components/ProductCard";
import { ProductObject } from "@/components/ProductObject";
import { MaterialStudy } from "@/components/MaterialStudy";
import { LeadForm } from "@/components/LeadForm";
import { BUSINESS } from "@/config/business";
import { faq } from "@/data/faq";
import { products as seedProducts, type Product } from "@/data/products";
import { analytics } from "@/features/analytics/analytics";

export function HomeExperience({ products = seedProducts }: { products?: Product[] }) {
  const pick = (slug: string) => products.find(p => p.slug === slug);
  const enamel = pick("enamel");
  const wood = pick("natural-veneer");
  const stone = pick("compact-plates");
  const glass = pick("aluminum-glass");
  const featured = products.filter(p => ["enamel", "natural-veneer", "pet", "fenix-egger"].includes(p.slug));
  useEffect(() => { analytics.track("page_view", { page: "/" }); }, []);
  return <>
    <SiteHeader immersive />
    <main id="main-content" tabIndex={-1} className="editorial-home">
      <section className="immersion-hero" aria-labelledby="hero-title">
        <picture className="immersion-photo">
          <source media="(max-width: 640px)" srcSet="/images/editorial/hero-640.webp 640w, /images/editorial/hero-1024.webp 1024w" sizes="100vw" />
          <img src="/images/editorial/hero-1536.webp" srcSet="/images/editorial/hero-1024.webp 1024w, /images/editorial/hero-1536.webp 1536w" sizes="100vw" width={1536} height={1024} fetchPriority="high" loading="eager" alt="Мебельные фасады глубокого зелёного цвета и каменная рабочая поверхность в интерьере кухни" />
        </picture>
        <div className="immersion-shade" />
        <div className="hero-editorial-content page-shell">
          <p className="eyebrow">ФасадоФ · мебельные материалы · Воронеж</p>
          <h1 id="hero-title">Характер мебели<br />начинается<br />с <em>фасада.</em></h1>
          <div className="hero-editorial-bottom"><p>Мебельные фасады и столешницы на заказ.<br />Материал, цвет и фактура — под ваш интерьер.</p><div className="hero-actions"><a className="btn cream" href="/catalog" onClick={() => analytics.track("catalog_open")}>Смотреть каталог</a><a className="text-link" href="#order" onClick={() => analytics.track("cta_click", { place: "hero", action: "lead" })}>Рассчитать проект</a></div></div>
        </div>
        <div className="hero-service-line page-shell"><span>Подбор цвета и фактуры</span><span>Расчёт по вашим размерам</span><span>{BUSINESS.delivery.label}</span></div>
      </section>

      <section className="section directions-section" aria-labelledby="directions-title">
        <div className="editorial-section-head"><div><p className="eyebrow">Направления каталога</p><h2 id="directions-title">Фасады под ваш интерьер</h2></div><p>От первой идеи до сочетания материалов.<br />Найдите основу для вашей мебели.</p></div>
        <div className="direction-grid">
          {enamel && <a className="direction-tile direction-large" href="/catalog/emal"><ProductObject product={enamel} size="large" /><div className="direction-title"><span>Цвет и форма</span><h3>Мебельные<br /><em>фасады.</em></h3><span className="text-link">Выбрать покрытие</span></div></a>}
          {wood && <a className="direction-tile direction-wood" href="/catalog/shpon"><ProductObject product={wood} /><div className="direction-title"><span>Натуральный рисунок</span><h3>Шпон и дерево</h3></div></a>}
          {stone && <a className="direction-tile direction-stone" href="/catalog/stoleshnitsy"><ProductObject product={stone} /><div className="direction-title"><span>Рабочие поверхности</span><h3>Столешницы</h3></div></a>}
          {glass && <a className="direction-tile direction-glass" href={"/catalog/" + glass.slug}><ProductObject product={glass} /><div className="direction-title"><span>Лёгкость и геометрия</span><h3>Стекло и профиль</h3></div></a>}
        </div>
      </section>

      <MaterialStudy products={products} />

      <section className="collection-story" aria-labelledby="collection-title"><div className="collection-image"><img src="/images/editorial/wood-1100.webp" srcSet="/images/editorial/wood-640.webp 640w, /images/editorial/wood-1100.webp 1100w" sizes="(max-width: 767px) 100vw, 60vw" width={1100} height={733} alt="Рисунок древесины в композиции кухонных фасадов и камня" loading="lazy" /></div><div className="collection-copy"><p className="eyebrow">Естественный характер</p><h2 id="collection-title">Дерево.<br />Ничего <em>лишнего.</em></h2><p>Живой рисунок шпона и глубина натурального массива. Для кухонь, гардеробных и мебели с тёплым акцентом.</p><div className="collection-links"><a className="text-link" href="/catalog/shpon">Шпонированные фасады</a><a className="text-link" href="/catalog/massiv">Массив дерева</a></div></div></section>

      <section className="section curated-section" aria-labelledby="curated-title"><div className="editorial-section-head"><div><p className="eyebrow">Материалы для жизни</p><h2 id="curated-title">Основные фасадные решения</h2></div><a className="text-link" href="/catalog">Весь каталог материалов</a></div><div className="product-grid home-products">{featured.map(p => <ProductCard key={p.id} product={p} onClick={() => analytics.track("product_view", { slug: p.slug })} />)}</div></section>

      <section className="winter-edit section" aria-labelledby="winter-title"><div className="winter-edit-copy"><p className="eyebrow">Зимняя подборка</p><h2 id="winter-title">Тихие оттенки.<br /><em>Тёплые встречи.</em></h2><p>Глубокий цвет, натуральное дерево и камень. Подберите сочетание для интерьера, в который хочется возвращаться.</p><a className="btn cream" href="/contacts">Сравнить материалы в шоуруме</a></div><div className="winter-edit-images">{[wood, enamel].filter((p): p is Product => Boolean(p)).map(p => <a href={"/catalog/" + p.slug} key={p.id}><ProductObject product={p} size="large" /><span>{p.material}</span></a>)}</div></section>

      <section className="section process-section" id="production" aria-labelledby="production-title"><div className="process-intro"><p className="eyebrow">От материала к вашей мебели</p><h2 id="production-title">Продумано<br />до <em>деталей.</em></h2><p>Поможем выбрать покрытие, согласуем размеры и подготовим индивидуальный расчёт.</p></div><div className="process-list">{[
        ["Обсудим вашу задачу", "Кухня, шкаф или рабочая зона — начнём с назначения мебели и подходящего покрытия."],
        ["Сравним материалы", "Подберём цвет и фактуру, обсудим сочетания и бюджет. Образцы можно посмотреть в шоуруме."],
        ["Согласуем заказ", "Уточним размеры, исполнение, стоимость, сроки и условия доставки до запуска проекта."],
      ].map(([title, copy]) => <article key={title}><div><h3>{title}</h3><p>{copy}</p></div></article>)}</div></section>

      <section className="delivery-editorial section" id="delivery" aria-labelledby="delivery-title"><p className="eyebrow">Бережно — до вашего адреса</p><div><h2 id="delivery-title">По Воронежу —<br /><em>бесплатно.</em></h2><div><h3>{BUSINESS.delivery.label}</h3><p>Время, подъём и разгрузку согласуем при оформлении. Для других районов и регионов рассчитаем условия индивидуально.</p><a className="text-link" href="#order">Обсудить доставку</a></div></div></section>

      <section className="section faq-section" aria-labelledby="faq-title"><div><p className="eyebrow">Перед заказом</p><h2 id="faq-title">Вопросы<br />и <em>ответы.</em></h2></div><div className="faq-list">{faq.map(item => <details key={item.question}><summary>{item.question}<span aria-hidden="true">+</span></summary><p>{item.answer}</p>{item.href && <a className="text-link" href={item.href} target="_blank" rel="noreferrer">Показать на карте</a>}</details>)}</div></section>

      <section className="section showroom-section" id="contacts" aria-labelledby="contacts-title"><div className="showroom-invitation"><p className="eyebrow">Встретимся в шоуруме</p><h2 id="contacts-title">Материал лучше<br />увидеть <em>вживую.</em></h2><p>Сравните фактуры, посмотрите цвет при разном освещении и обсудите свой проект.</p><a className="showroom-address" href={BUSINESS.socials.yandexMaps} target="_blank" rel="noreferrer">{BUSINESS.address}</a><p className="showroom-hours">{BUSINESS.workingHours.label}<br />{BUSINESS.workingHours.weekend}</p><a className="text-link" href="/contacts">Контакты и маршрут</a></div><div className="showroom-calculation" id="order"><p className="eyebrow">Индивидуальный расчёт</p><h2>Начнём с<br /><em>вашей идеи.</em></h2><p>Расскажите о задаче. Менеджер уточнит детали и подготовит расчёт.</p><LeadForm /></div></section>
    </main>
  </>;
}
