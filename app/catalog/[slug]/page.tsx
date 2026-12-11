import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LeadForm } from "@/components/LeadForm";
import { ProductBackButton } from "@/components/ProductBackButton";
import { ProductCard } from "@/components/ProductCard";
import { ProductGallery } from "@/components/ProductGallery";
import { SiteHeader } from "@/components/SiteHeader";
import { BUSINESS } from "@/config/business";
import { getCategoryPage, getCategoryProducts, categoryPages } from "@/data/categoryPages";
import { formatPrice, productCategories, products as seedProducts } from "@/data/products";
import { getProductBySlug, listPublicProducts } from "@/server/products";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return [
    ...seedProducts.map((product) => ({ slug: product.slug })),
    ...categoryPages.map((category) => ({ slug: category.slug })),
  ];
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  const category = getCategoryPage(slug);

  if (product) {
    return {
      title: `${product.name} - ${formatPrice(product)}`,
      description: product.description,
      alternates: {
        canonical: `/catalog/${product.slug}`,
      },
      openGraph: {
        title: `${product.name} - ФасадоФ`,
        description: product.description,
        images: [product.image.startsWith("/") ? product.image : "/og.png"],
        type: "website",
      },
    };
  }

  if (category) {
    return {
      title: category.title,
      description: category.description,
      alternates: {
        canonical: `/catalog/${category.slug}`,
      },
      openGraph: {
        title: `${category.title} - ФасадоФ`,
        description: category.description,
        images: ["/og.png"],
        type: "website",
      },
    };
  }

  return {
    title: "Материал не найден",
  };
}

export default async function ProductOrCategoryPage({ params }: PageProps) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) {
    const category = getCategoryPage(slug);
    if (!category) notFound();
    return <CategoryLanding slug={slug} />;
  }

  const products = await listPublicProducts();
  const related = products
    .filter((item) => item.category === product.category && item.slug !== product.slug)
    .slice(0, 3);

  const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    category: productCategories[product.category],
    description: product.description,
    brand: {
      "@type": "Brand",
      name: BUSINESS.name,
    },
    offers: product.priceFrom
      ? {
          "@type": "Offer",
          priceCurrency: "RUB",
          price: product.priceFrom,
        }
      : undefined,
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Главная", item: BUSINESS.siteUrl },
      { "@type": "ListItem", position: 2, name: "Каталог", item: `${BUSINESS.siteUrl}/catalog` },
      { "@type": "ListItem", position: 3, name: product.name, item: `${BUSINESS.siteUrl}/catalog/${product.slug}` },
    ],
  };

  return (
    <>
      <SiteHeader />
      <main id="main-content" tabIndex={-1} className="product-page page-main">
        <div className="section product-back-row">
          <ProductBackButton />
        </div>
        <header className="section product-editorial-heading">
          <nav className="breadcrumbs" aria-label="Хлебные крошки"><a href="/">Главная</a><span>/</span><a href="/catalog">Каталог</a><span>/</span><span aria-current="page">{product.material}</span></nav>
          <p className="eyebrow">{productCategories[product.category]} / {product.material}</p>
          <h1>{product.name}</h1>
        </header>
        <section className="section product-detail-hero">
          <ProductGallery product={product} />

          <aside className="product-info">
            <p className="eyebrow">Материал для вашего проекта</p>
            <strong>{formatPrice(product)}</strong>
            <p>{product.description}</p>
            {product.features && (
              <ul>
                {product.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
            )}
            {product.application && <p><b>Применение:</b> {product.application}</p>}
            <a className="btn primary" href="#product-order">Рассчитать материал</a>
            <p className="product-delivery">{BUSINESS.delivery.label}. Стоимость проекта уточняется по размерам.</p>
            <dl className="product-specs">
              <div><dt>Материал</dt><dd>{product.material}</dd></div>
              <div><dt>Категория</dt><dd>{productCategories[product.category] ?? product.category}</dd></div>
              {product.application && <div><dt>Применение</dt><dd>{product.application}</dd></div>}
            </dl>
          </aside>
        </section>

        <section className="section material-context" aria-labelledby="material-use-title">
          <div><p className="eyebrow">В вашем интерьере</p><h2 id="material-use-title">От образца<br />к <em>пространству.</em></h2></div>
          <div><p>{product.fullDescription || product.application || product.description}</p><p>Для индивидуального расчёта уточним размеры, профиль, торцы и сочетание с соседними материалами.</p><a className="text-link" href="#product-order">Обсудить ваш проект</a></div>
        </section>

        <section className="section order-section" id="product-order" aria-labelledby="product-order-title">
          <div className="section-grid">
            <div className="section-kicker">Расчет</div>
            <div className="section-heading">
              <h2 id="product-order-title">Расчет материала</h2>
              <p>Оставьте контакты: менеджер уточнит размеры и подготовит расчёт выбранного материала.</p>
            </div>
          </div>
          <LeadForm product={product.name} />
        </section>

        {related.length > 0 && (
          <section className="section" aria-labelledby="related-title">
            <div className="section-grid">
              <div className="section-kicker">Похожие</div>
              <div className="section-heading">
                <h2 id="related-title">Рядом по коллекции</h2>
              </div>
            </div>
            <div className="product-grid compact">
              {related.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </section>
        )}
      </main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
    </>
  );
}

async function CategoryLanding({ slug }: { slug: string }) {
  const category = getCategoryPage(slug);
  if (!category) notFound();

  const categoryProducts = getCategoryProducts(category, await listPublicProducts());
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Главная", item: BUSINESS.siteUrl },
      { "@type": "ListItem", position: 2, name: "Каталог", item: `${BUSINESS.siteUrl}/catalog` },
      { "@type": "ListItem", position: 3, name: category.title, item: `${BUSINESS.siteUrl}/catalog/${category.slug}` },
    ],
  };

  return (
    <>
      <SiteHeader />
      <main id="main-content" tabIndex={-1} className="catalog-page page-main">
        <section className="section category-intro">
          <nav className="breadcrumbs" aria-label="Хлебные крошки"><a href="/">Главная</a><span>/</span><a href="/catalog">Каталог</a></nav>
          <div className="category-intro-grid">
            <div>
              <p className="eyebrow">Коллекция материалов</p>
              <h1>{category.title}</h1>
              <p>{category.intro}</p>
              <a className="text-link" href="/catalog">Весь каталог</a>
            </div>
            {categoryProducts[0] && <div className="category-illustration"><ProductGallery product={categoryProducts[0]} /></div>}
          </div>
        </section>
        <section className="section">
          <div className="product-grid">
            {categoryProducts.map((item) => (
              <ProductCard key={item.id} product={item} headingLevel={2} />
            ))}
          </div>
        </section>
      </main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
    </>
  );
}
