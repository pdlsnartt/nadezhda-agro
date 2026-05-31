import { NavLink } from "react-router-dom";
import { useLanguage } from "../context/LanguageProvider";
import Logo from "./Logo";

const navItems = [
  { to: "/", key: "home" },
  { to: "/about", key: "about" },
  { to: "/products", key: "products" },
  { to: "/suppliers", key: "suppliers" },
  { to: "/careers", key: "careers" },
  { to: "/game", key: "game" },
] as const;

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="on-dark bg-[var(--color-brand-strong)] text-white">
      <div className="container-shell grid gap-10 py-14 md:grid-cols-[1.35fr_0.75fr_1.15fr]">
        <div>
          <Logo name={t.common.companyName} kind={t.common.companyKind} onDark />
          <p className="mt-4 max-w-md leading-7 text-muted">{t.company.footerText}</p>
        </div>
        <div>
          <h3 className="text-sm font-bold uppercase tracking-[0.18em] text-[var(--color-accent)]">
            {t.footer.sections}
          </h3>
          <div className="mt-4 grid gap-3">
            {navItems.map((item) => (
              <NavLink key={item.to} to={item.to} className="text-white/74 transition hover:text-[var(--color-accent)]">
                {t.navigation[item.key]}
              </NavLink>
            ))}
          </div>
        </div>
        <div>
          <h3 className="text-sm font-bold uppercase tracking-[0.18em] text-[var(--color-accent)]">
            {t.footer.contacts}
          </h3>
          <div className="mt-4 grid gap-3 text-white/74">
            <p>{t.company.contactPhone}</p>
            <p>{t.company.contactEmail}</p>
            <p>{t.company.contactAddress}</p>
          </div>
          <h3 className="mt-7 text-sm font-bold uppercase tracking-[0.18em] text-[var(--color-accent)]">
            {t.footer.requisites}
          </h3>
          <div className="mt-4 grid gap-3 text-white/74">
            <p>{t.company.ogrn}</p>
            <p>
              {t.company.inn} · {t.company.kpp}
            </p>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-sm text-white/58">{t.company.copyright}</div>
    </footer>
  );
}
