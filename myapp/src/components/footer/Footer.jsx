import React from "react";
import { NavLink } from "react-router-dom";
import { useMainContext } from "../../context/MainContext";
import scss from "./Footer.module.scss";

const socialLinks = {
  telegram: {
    label: "@zhen1shbekovna",
    href: "https://t.me/zhen1shbekovna",
  },
  github: {
    label: "github.com/your_github",
    href: "https://github.com/your_github",
  },
};

const content = {
  en: {
    caption:
      "Crafting clean interfaces with thoughtful motion and strong visual hierarchy.",
    quickLinksTitle: "Quick Links",
    contactTitle: "Contact",
    location: "Bishkek, Kyrgyzstan",
    links: [
      { to: "/about", label: "About" },
      { to: "/projects", label: "Projects" },
      { to: "/work", label: "Experience" },
      { to: "/contact", label: "Contact" },
    ],
    copyright: "Built with React + Vite.",
  },
  ru: {
    caption:
      "Создаю аккуратные интерфейсы с продуманной анимацией и сильной визуальной иерархией.",
    quickLinksTitle: "Быстрые ссылки",
    contactTitle: "Контакты",
    location: "Бишкек, Кыргызстан",
    links: [
      { to: "/about", label: "Обо мне" },
      { to: "/projects", label: "Проекты" },
      { to: "/work", label: "Опыт" },
      { to: "/contact", label: "Контакты" },
    ],
    copyright: "Собрано на React + Vite.",
  },
};

const Footer = () => {
  const { language } = useMainContext();
  const footer = content[language] ?? content.ru;

  return (
    <footer className={scss.footerWrapper}>
      <div className={`container ${scss.footer}`}>
        <div className={scss.brandBlock}>
          <p className={scss.name}>Adinay Zhenishbekovna</p>
          <p className={scss.caption}>{footer.caption}</p>
        </div>

        <div className={scss.linksBlock}>
          <p className={scss.blockTitle}>{footer.quickLinksTitle}</p>
          <div className={scss.links}>
            {footer.links.map((item) => (
              <NavLink key={item.to} to={item.to}>
                {item.label}
              </NavLink>
            ))}
          </div>
        </div>

        <div className={scss.contactsBlock}>
          <p className={scss.blockTitle}>{footer.contactTitle}</p>
          <a href="mailto:adinajkystooeva@gmail.com">adinajkystooeva@gmail.com</a>
          <a href="tel:+996702126311">+996 702 126 311</a>
          <a href={socialLinks.telegram.href} target="_blank" rel="noreferrer">
            {socialLinks.telegram.label}
          </a>
          <a href={socialLinks.github.href} target="_blank" rel="noreferrer">
            {socialLinks.github.label}
          </a>
          <p>{footer.location}</p>
        </div>
      </div>

      <div className={scss.bottomLine}>
        <div className="container">
          <p>
            © {new Date().getFullYear()} Adinay. {footer.copyright}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
