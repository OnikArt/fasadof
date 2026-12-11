import { SITE_THEME } from "@/config/theme";

export function BrandLogo({ compact = false }: { compact?: boolean }) {
  return (
    <span className={compact ? "brand-logo compact" : "brand-logo"} aria-label="ФасадоФ">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={SITE_THEME.optimizedLogo} srcSet={SITE_THEME.logoSrcSet} sizes={compact ? "54px" : "72px"} alt="" width={compact ? 54 : 72} height={compact ? 54 : 72} />
      <span className="brand-wordmark">ФасадоФ<small>мебельные фасады и столешницы</small></span>
    </span>
  );
}
