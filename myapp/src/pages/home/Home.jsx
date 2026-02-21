import React from "react";
import { NavLink } from "react-router-dom";
import { useMainContext } from "../../context/MainContext";
import photo from "../../assets/photo.jpg";
import scss from "./Home.module.scss";

const content = {
  en: {
    eyebrow: "Portfolio 2026",
    title:
      "Design-first frontend developer building memorable digital experiences.",
    description:
      "I craft clean, fast, and expressive interfaces where visual style supports product goals and user comfort.",
    primaryButton: "View Projects",
    secondaryButton: "Start a Project",
    stats: [
      { value: "12+", label: "Projects shipped" },
      { value: "4", label: "Design systems" },
      { value: "100%", label: "Responsive layouts" },
    ],
    availability: "Available for freelance and internship opportunities.",
    stackTitle: "Core stack",
    imageAlt: "Adinay portrait",
    stack: [
      "React",
      "JavaScript",
      "SCSS",
      "Vite",
      "UI Animation",
      "API Integration",
    ],
  },
  ru: {
    eyebrow: "Портфолио 2026",
    title:
      "Фронтенд-разработчик, создающий запоминающиеся цифровые интерфейсы.",
    description:
      "Создаю чистые, быстрые и выразительные интерфейсы, где визуальный стиль поддерживает цели продукта и комфорт пользователя.",
    primaryButton: "Смотреть проекты",
    secondaryButton: "Начать проект",
    stats: [
      { value: "12+", label: "завершенных проектов" },
      { value: "4", label: "дизайн-системы" },
      { value: "100%", label: "адаптивные макеты" },
    ],
    availability: "Открыта к фрилансу и возможностям стажировки.",
    stackTitle: "Основной стек",
    imageAlt: "Портрет Адинай",
    stack: [
      "React",
      "JavaScript",
      "SCSS",
      "Vite",
      "UI-анимация",
      "Интеграция API",
    ],
  },
};

const Home = () => {
  const { language } = useMainContext();
  const page = content[language] ?? content.ru;

  return (
    <section className={scss.homePage}>
      <div className={`container ${scss.home}`}>
        <div className={scss.hero}>
          <div className={scss.copy}>
            <p className={scss.eyebrow}>{page.eyebrow}</p>
            <h1>{page.title}</h1>
            <p className={scss.description}>{page.description}</p>

            <div className={scss.actions}>
              <NavLink to="/projects" className={scss.primaryBtn}>
                {page.primaryButton}
              </NavLink>
              <NavLink to="/contact" className={scss.secondaryBtn}>
                {page.secondaryButton}
              </NavLink>
            </div>

            <ul className={scss.stats}>
              {page.stats.map((item) => (
                <li key={item.label}>
                  <strong>{item.value}</strong>
                  <span>{item.label}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className={scss.visual}>
            <div className={scss.photoWrap}>
              <img src={photo} alt={page.imageAlt} />
            </div>
            <p className={scss.availability}>{page.availability}</p>
          </div>
        </div>

        <div className={scss.stackSection}>
          <p>{page.stackTitle}</p>
          <div>
            {page.stack.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Home;

