import React from "react";
import { useMainContext } from "../../context/MainContext";
import scss from "./Education.module.scss";

const content = {
  en: {
    tag: "Education",
    title: "Learning path and technical foundation",
    entries: [
      {
        id: "school",
        period: "2014 - 2025",
        place: "Secondary School No. 21",
        city: "Bishkek, Kyrgyzstan",
        detail:
          "Strong base in mathematics, communication, and self-learning skills that support technical growth.",
      },
      {
        id: "academy",
        period: "2025 - Present",
        place: "OKURMEN IT Academy",
        city: "Bishkek, Kyrgyzstan",
        detail:
          "Frontend track focused on React architecture, JavaScript fundamentals, and production-ready UI development.",
      },
    ],
  },
  ru: {
    tag: "Образование",
    title: "Путь обучения и техническая база",
    entries: [
      {
        id: "school",
        period: "2014 - 2025",
        place: "Средняя школа №21",
        city: "Бишкек, Кыргызстан",
        detail:
          "Сильная база по математике, коммуникации и навыкам самостоятельного обучения, которые поддерживают технический рост.",
      },
      {
        id: "academy",
        period: "2025 - настоящее время",
        place: "IT-академия OKURMEN",
        city: "Бишкек, Кыргызстан",
        detail:
          "Фронтенд-направление с фокусом на архитектуру React, основы JavaScript и разработку production-ready интерфейсов.",
      },
    ],
  },
};

const Education = () => {
  const { language } = useMainContext();
  const page = content[language] ?? content.ru;

  return (
    <section className={scss.educationPage}>
      <div className={`container ${scss.education}`}>
        <div className={scss.heading}>
          <p>{page.tag}</p>
          <h1>{page.title}</h1>
        </div>

        <div className={scss.timeline}>
          {page.entries.map((item) => (
            <article key={item.id} className={scss.card}>
              <span className={scss.period}>{item.period}</span>
              <h2>{item.place}</h2>
              <h3>{item.city}</h3>
              <p>{item.detail}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;

