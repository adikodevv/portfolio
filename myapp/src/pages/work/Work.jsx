import React from "react";
import { useMainContext } from "../../context/MainContext";
import scss from "./Work.module.scss";

const content = {
  en: {
    tag: "Experience",
    title: "How I work and what I have built",
    processTitle: "Delivery process",
    experience: [
      {
        id: "frontend",
        role: "Frontend Developer",
        company: "Personal and academic projects",
        period: "2025 - Present",
        details: [
          "Built responsive single-page apps with reusable React components.",
          "Focused on smooth interactions, clean typography, and maintainable SCSS architecture.",
          "Integrated APIs, managed state, and optimized layouts for mobile-first behavior.",
        ],
      },
      {
        id: "ui",
        role: "UI Implementation",
        company: "Freelance collaborations",
        period: "2025 - Present",
        details: [
          "Converted Figma-style references into production-ready interfaces.",
          "Refined accessibility and readability across different screen sizes.",
          "Delivered fast iterations with consistent design language.",
        ],
      },
    ],
    process: [
      "Understand user flow and business goal",
      "Create clean structure with reusable components",
      "Polish interaction and visual hierarchy",
      "Test responsiveness and edge states",
    ],
  },
  ru: {
    tag: "Опыт",
    title: "Как я работаю и что уже реализовала",
    processTitle: "Процесс работы",
    experience: [
      {
        id: "frontend",
        role: "Фронтенд-разработчик",
        company: "Личные и учебные проекты",
        period: "2025 - настоящее время",
        details: [
          "Создавала адаптивные SPA-приложения с переиспользуемыми компонентами React.",
          "Фокусировалась на плавных взаимодействиях, чистой типографике и поддерживаемой архитектуре SCSS.",
          "Интегрировала API, управляла состоянием и оптимизировала интерфейс под mobile-first сценарии.",
        ],
      },
      {
        id: "ui",
        role: "Реализация UI",
        company: "Фриланс-сотрудничества",
        period: "2025 - настоящее время",
        details: [
          "Переводила макеты в production-ready интерфейсы.",
          "Улучшала доступность и читаемость на разных разрешениях.",
          "Быстро поставляла итерации с единым визуальным языком продукта.",
        ],
      },
    ],
    process: [
      "Понимаю пользовательский сценарий и бизнес-цель",
      "Собираю чистую структуру из переиспользуемых компонентов",
      "Полирую взаимодействие и визуальную иерархию",
      "Проверяю адаптивность и пограничные состояния",
    ],
  },
};

const Work = () => {
  const { language } = useMainContext();
  const page = content[language] ?? content.ru;

  return (
    <section className={scss.workPage}>
      <div className={`container ${scss.work}`}>
        <div className={scss.header}>
          <p>{page.tag}</p>
          <h1>{page.title}</h1>
        </div>

        <div className={scss.layout}>
          <div className={scss.cards}>
            {page.experience.map((item) => (
              <article key={item.id} className={scss.card}>
                <span>{item.period}</span>
                <h2>{item.role}</h2>
                <h3>{item.company}</h3>
                <ul>
                  {item.details.map((detail) => (
                    <li key={detail}>{detail}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <aside className={scss.processCard}>
            <h2>{page.processTitle}</h2>
            <ol>
              {page.process.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </aside>
        </div>
      </div>
    </section>
  );
};

export default Work;

