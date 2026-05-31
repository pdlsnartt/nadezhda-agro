import { Menu, Moon, Sun, X } from "lucide-react";
import { useState } from "react";
import { NavLink } from "react-router-dom";
import { useLanguage, type Language } from "../context/LanguageProvider";
import { useTheme } from "../context/ThemeProvider";
import Logo from "./Logo";

const navItems = [
  { to: "/", key: "home" },
  { to: "/about", key: "about" },
  { to: "/products", key: "products" },
  { to: "/suppliers", key: "suppliers" },
  { to: "/careers", key: "careers" },
  { to: "/game", key: "game" },
] as const;

const linkClass = ({ isActive }: { isActive: boolean }) =>
  [
    "rounded-full px-4 py-2 text-sm font-semibold transition",
    isActive ? "btn-primary shadow-theme" : "text-primary hover:bg-[var(--color-brand-soft)]",
  ].join(" ");

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const { theme, setTheme } = useTheme();
  const { language, setLanguage, t } = useLanguage();

  const settingButton = (active: boolean) =>
    [
      "rounded-full px-4 py-2 text-sm font-bold transition",
      active ? "btn-primary" : "bg-surface-soft text-primary hover:bg-[var(--color-brand-soft)]",
    ].join(" ");

  return (
    <header className="header-surface sticky top-0 z-50 border-b backdrop-blur-xl">
      <div className="container-shell flex h-20 items-center justify-between">
        <NavLink to="/" className="flex items-center gap-3" onClick={() => setIsOpen(false)}>
          <Logo name={t.common.companyName} kind={t.common.companyKind} />
        </NavLink>

        <nav className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <NavLink key={item.to} to={item.to} className={linkClass}>
              {t.navigation[item.key]}
            </NavLink>
          ))}
        </nav>

        <button
          type="button"
          aria-label={isOpen ? t.common.closeMenu : t.common.openMenu}
          onClick={() => setIsOpen((value) => !value)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-soft text-primary transition hover:bg-[var(--color-brand-soft)] lg:hidden"
        >
          {isOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {isOpen && (
        <nav className="bg-surface border-t border-soft px-4 py-4 shadow-theme lg:hidden">
          <div className="container-shell grid gap-2">
            {navItems.map((item) => (
              <NavLink key={item.to} to={item.to} className={linkClass} onClick={() => setIsOpen(false)}>
                {t.navigation[item.key]}
              </NavLink>
            ))}

            <div className="mt-4 rounded-[8px] border border-soft bg-surface-soft p-4">
              <div className="flex items-center justify-between gap-3">
                <p className="font-extrabold text-primary">{t.common.theme}</p>
                <div className="flex gap-2">
                  <button type="button" onClick={() => setTheme("light")} className={settingButton(theme === "light")}>
                    <span className="inline-flex items-center gap-2">
                      <Sun size={16} />
                      {t.common.lightTheme}
                    </span>
                  </button>
                  <button type="button" onClick={() => setTheme("dark")} className={settingButton(theme === "dark")}>
                    <span className="inline-flex items-center gap-2">
                      <Moon size={16} />
                      {t.common.darkTheme}
                    </span>
                  </button>
                </div>
              </div>
              <div className="mt-4 flex items-center justify-between gap-3">
                <p className="font-extrabold text-primary">{t.common.language}</p>
                <div className="flex gap-2">
                  {(["ru", "en"] as Language[]).map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setLanguage(item)}
                      className={settingButton(language === item)}
                    >
                      {item === "ru" ? t.common.russian : t.common.english}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
