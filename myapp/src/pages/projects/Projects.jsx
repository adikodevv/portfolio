import React from "react";
import { useMainContext } from "../../context/MainContext";
import scss from "./Projects.module.scss";

const content = {
  en: {
    tag: "Projects",
    title: "Selected work focused on UI quality and product clarity",
    projects: [
      {
        id: "stylehub",
        title: "StyleHub E-commerce UI",
        type: "React / SPA",
        description:
          "A storefront interface with category filters, cart interactions, and clean product detail flow.",
        stack: ["React", "SCSS", "Routing", "State Management"],
      },
      {
        id: "taskflow",
        title: "TaskFlow Productivity App",
        type: "Dashboard",
        description:
          "A task management layout focused on speed: keyboard-friendly forms, status columns, and clear priorities.",
        stack: ["JavaScript", "Component Design", "Responsive UI"],
      },
      {
        id: "travelbook",
        title: "TravelBook Landing",
        type: "Marketing Website",
        description:
          "High-conversion landing page with storytelling sections, animated highlights, and mobile-first CTA strategy.",
        stack: ["Vite", "Animation", "Performance"],
      },
    ],
  },
  ru: {
    tag: "Проекты",
    title: "Избранные работы с фокусом на качестве UI и ясности продукта",
    projects: [
      {
        id: "stylehub",
        title: "StyleHub E-commerce UI",
        type: "React / SPA",
        description:
          "Интерфейс интернет-магазина с фильтрацией категорий, логикой корзины и продуманной карточкой товара.",
        stack: ["React", "SCSS", "Routing", "State Management"],
      },
      {
        id: "taskflow",
        title: "TaskFlow Productivity App",
        type: "Дашборд",
        description:
          "Интерфейс управления задачами с быстрыми формами, колонками статусов и четкими приоритетами.",
        stack: ["JavaScript", "Component Design", "Responsive UI"],
      },
      {
        id: "travelbook",
        title: "TravelBook Landing",
        type: "Маркетинговый сайт",
        description:
          "Лендинг с акцентом на конверсию: сторителлинг-секции, анимированные акценты и mobile-first CTA.",
        stack: ["Vite", "Animation", "Performance"],
      },
    ],
  },
};

const Projects = () => {
  const { language } = useMainContext();
  const page = content[language] ?? content.ru;

  return (
    <section className={scss.projectsPage}>
      <div className={`container ${scss.projects}`}>
        <div className={scss.header}>
          <p>{page.tag}</p>
          <h1>{page.title}</h1>
        </div>

        <div className={scss.grid}>
          {page.projects.map((project) => (
            <article key={project.id} className={scss.card}>
              <p className={scss.type}>{project.type}</p>
              <h2>{project.title}</h2>
              <p className={scss.description}>{project.description}</p>
              <div className={scss.tags}>
                {project.stack.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;

