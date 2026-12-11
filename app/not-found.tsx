import { SiteHeader } from "@/components/SiteHeader";

export default function NotFound() {
  return (
    <><SiteHeader /><main id="main-content" tabIndex={-1} className="not-found section">
      <p className="eyebrow">404</p>
      <h1>Такого фасада не нашлось.</h1>
      <p>Возможно, адрес изменился. Найдите подходящий материал в каталоге или вернитесь на главную.</p>
      <div className="not-found-actions">
      <a className="btn primary" href="/catalog">Вернуться в каталог</a>
      <a className="text-link" href="/">На главную</a>
      </div>
    </main></>
  );
}
