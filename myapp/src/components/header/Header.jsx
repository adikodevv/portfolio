import React from "react";
import { NavLink } from "react-router-dom";
import { useMainContext } from "../../context/MainContext";
import scss from "./Header.module.scss";

const labels = {
  en: {
    role: "Frontend Developer",
    links: [
      { to: "/about", label: "About" },
      { to: "/education", label: "Education" },
      { to: "/work", label: "Experience" },
      { to: "/projects", label: "Projects" },
      { to: "/contact", label: "Contact" },
    ],
    cta: "Hire me",
  },
  ru: {
    role: "Фронтенд-разработчик",
    links: [
      { to: "/about", label: "Обо мне" },
      { to: "/education", label: "Образование" },
      { to: "/work", label: "Опыт" },
      { to: "/projects", label: "Проекты" },
      { to: "/contact", label: "Контакты" },
    ],
    cta: "Связаться",
  },
};

const Header = () => {
  const { language, setLanguage } = useMainContext();
  const content = labels[language] ?? labels.ru;

  return (
    <header className={scss.headerWrapper}>
      <div className={`container ${scss.header}`}>
        <NavLink
          to="/"
          end
          className={({ isActive }) =>
            `${scss.brand} ${isActive ? scss.activeBrand : ""}`.trim()
          }
        >
          <span className={scss.logo}>AZ</span>
          <span className={scss.brandText}>
            <strong>Adinay Zhenishbekovna</strong>
            <small>{content.role}</small>
          </span>
        </NavLink>

        <nav className={scss.nav}>
          {content.links.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `${scss.link} ${isActive ? scss.activeLink : ""}`.trim()
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className={scss.controls}>
          <div className={scss.languageSwitcher}>
            <button
              type="button"
              onClick={() => setLanguage("en")}
              className={`${scss.languageButton} ${
                language === "en" ? scss.activeLanguageButton : ""
              }`.trim()}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLanguage("ru")}
              className={`${scss.languageButton} ${
                language === "ru" ? scss.activeLanguageButton : ""
              }`.trim()}
            >
              RU
            </button>
          </div>

          <a className={scss.cta} href="mailto:adinay.dev@gmail.com">
            {content.cta}
          </a>
        </div>
      </div>
    </header>
  );
};

export default Header;

