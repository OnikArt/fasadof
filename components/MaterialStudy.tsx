"use client";
import { useRef, useState } from "react";
import { ProductObject } from "@/components/ProductObject";
import { formatPrice, type Product } from "@/data/products";

export function MaterialStudy({ products }: { products: Product[] }) {
  const [selected, setSelected] = useState(0);
  const [detail, setDetail] = useState<number | null>(null);
  const tabsRef = useRef<HTMLDivElement>(null);
  const choices = ["enamel", "natural-veneer", "fenix-egger", "art-beton", "compact-plates"]
    .map(slug => products.find(p => p.slug === slug)).filter((p): p is Product => Boolean(p));
  const product = choices[selected] ?? choices[0];
  if (!product) return null;
  const notes = [
    { title: "Материал", text: product.material },
    { title: "Особенность", text: product.features?.[0] ?? product.description },
    { title: "Применение", text: product.application ?? product.description },
  ];
  return <section className="material-study section" id="materials" aria-labelledby="study-title">
    <div className="study-heading"><p className="eyebrow">Материал крупным планом</p><h2 id="study-title">Фактура, которую<br />хочется <em>рассмотреть.</em></h2><p>Выберите покрытие. Нажмите на точки, чтобы узнать о материале и его применении.</p></div>
    <div className="study-tabs" role="tablist" tabIndex={-1} aria-label="Подбор материала" ref={tabsRef} onKeyDown={e => {
      let next = selected;
      if (e.key === "ArrowRight") next = (selected + 1) % choices.length;
      else if (e.key === "ArrowLeft") next = (selected - 1 + choices.length) % choices.length;
      else if (e.key === "Home") next = 0;
      else if (e.key === "End") next = choices.length - 1;
      else return;
      e.preventDefault(); setSelected(next); setDetail(null); tabsRef.current?.querySelectorAll<HTMLButtonElement>("button")[next]?.focus();
    }}>{choices.map((p, index) => <button type="button" key={p.id} role="tab" id={"study-tab-" + p.id} aria-controls="study-panel" aria-selected={selected === index} tabIndex={selected === index ? 0 : -1} onClick={() => { setSelected(index); setDetail(null); }}>{p.shortName ?? p.material}</button>)}</div>
    <div className="study-composition" id="study-panel" role="tabpanel" aria-labelledby={"study-tab-" + product.id}>
      <div className="study-word" aria-hidden="true">{product.material}</div>
      <div className="study-photograph"><ProductObject product={product} size="large" />
        <div className="study-hotspots">{notes.map((note, i) => <button className={"material-hotspot hotspot-" + i} type="button" key={note.title} aria-label={"Узнать: " + note.title} aria-expanded={detail === i} aria-controls="study-note" onClick={() => setDetail(detail === i ? null : i)}><span aria-hidden="true">{detail === i ? "−" : "+"}</span></button>)}</div>
        {detail !== null && <div className="study-note" id="study-note" role="status"><span>{notes[detail].title}</span><p>{notes[detail].text}</p></div>}
      </div>
      <div className="study-caption"><div><p className="eyebrow">{product.material}</p><h3>{product.name}</h3></div><div><strong>{formatPrice(product)}</strong><a className="text-link" href={"/catalog/" + product.slug}>Подробнее о материале</a></div></div>
    </div>
  </section>;
}
