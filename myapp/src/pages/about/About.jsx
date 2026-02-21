import React from "react";
import { useMainContext } from "../../context/MainContext";
import photo from "../../assets/photo.jpg";
import scss from "./About.module.scss";

const content = {
  en: {
    kicker: "About me",
    role: "Frontend Developer",
    intro:
      "I build user interfaces that feel polished, intuitive, and alive. My focus is modern React development with strong styling systems, adaptive layouts, and smooth interaction details.",
    closing:
      "I enjoy turning raw ideas into products that are both functional and visually memorable.",
    values: [
      {
        id: "product-thinking",
        title: "Product Thinking",
        text: "I treat every UI as part of a business flow and focus on outcomes, not just visuals.",
      },
      {
        id: "clear-code",
        title: "Clear Code",
        text: "Readable components, scalable structure, and careful naming for long-term maintainability.",
      },
      {
        id: "motion-with-purpose",
        title: "Motion with Purpose",
        text: "Animations are used to guide attention and improve usability, never as decoration only.",
      },
    ],
    toolsTitle: "Tech stack",
    imageAlt: "Adinay",
    tools: [
      "React",
      "JavaScript",
      "SCSS Modules",
      "Responsive Layout",
      "Git",
      "Figma-to-Code",
      "Vite",
      "REST APIs",
    ],
  },
  ru: {
    kicker: "Обо мне",
    role: "Фронтенд-разработчик",
    intro:
      "Я создаю интерфейсы, которые выглядят аккуратно, ощущаются интуитивно и работают стабильно. Мой фокус - современная разработка на React, сильная система стилей, адаптивность и продуманные взаимодействия.",
    closing:
      "Мне нравится превращать идею в продукт, который одновременно функциональный и визуально запоминающийся.",
    values: [
      {
        id: "product-thinking",
        title: "Продуктовое мышление",
        text: "Я рассматриваю интерфейс как часть бизнес-процесса и ориентируюсь на результат, а не только на внешний вид.",
      },
      {
        id: "clear-code",
        title: "Чистый код",
        text: "Пишу понятные компоненты, поддерживаю масштабируемую структуру и аккуратный нейминг для долгой поддержки проекта.",
      },
      {
        id: "motion-with-purpose",
        title: "Осмысленная анимация",
        text: "Использую анимацию для управления вниманием и улучшения UX, а не как декоративный элемент.",
      },
    ],
    toolsTitle: "Технологии",
    imageAlt: "Адинай",
    tools: [
      "React",
      "JavaScript",
      "SCSS Modules",
      "Адаптивная верстка",
      "Git",
      "Figma-to-Code",
      "Vite",
      "REST API",
    ],
  },
};

const About = () => {
  const { language } = useMainContext();
  const page = content[language] ?? content.ru;

  return (
    <section className={scss.aboutPage}>
      <div className={`container ${scss.about}`}>
        <div className={scss.profileCard}>
          <div className={scss.photoWrap}>
            <img src={photo} alt={page.imageAlt} />
          </div>

          <div className={scss.profileInfo}>
            <p className={scss.kicker}>{page.kicker}</p>
            <h1>Adinay Zhenishbekovna</h1>
            <h2>{page.role}</h2>
            <p>{page.intro}</p>
            <p>{page.closing}</p>
          </div>
        </div>

        <div className={scss.valuesGrid}>
          {page.values.map((item) => (
            <article key={item.id}>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>

        <div className={scss.toolsCard}>
          <p>{page.toolsTitle}</p>
          <div>
            {page.tools.map((tool) => (
              <span key={tool}>{tool}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

