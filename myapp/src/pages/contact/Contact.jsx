import React from "react";
import { useMainContext } from "../../context/MainContext";
import scss from "./Contact.module.scss";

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
    tag: "Contact",
    title: "Let's build something strong together.",
    description:
      "Share your idea, timeline, or goals. I will respond with a clear and practical next step.",
    contactItems: [
      {
        id: "email",
        label: "Email",
        value: "adinajkystooeva@gmail.com",
        href: "mailto:adinajkystooeva@gmail.com",
      },
      {
        id: "phone",
        label: "Phone",
        value: "+996 702 126 311",
        href: "tel:+996702126311",
      },
      {
        id: "telegram",
        label: "Telegram",
        value: socialLinks.telegram.label,
        href: socialLinks.telegram.href,
      },
      {
        id: "github",
        label: "GitHub",
        value: socialLinks.github.label,
        href: socialLinks.github.href,
      },
      {
        id: "location",
        label: "Location",
        value: "Bishkek, Kyrgyzstan",
        href: null,
      },
    ],
    form: {
      name: "Name",
      email: "Email",
      message: "Project details",
      namePlaceholder: "Your name",
      emailPlaceholder: "you@example.com",
      messagePlaceholder: "Tell me what you are building",
      submit: "Send message",
    },
  },
  ru: {
    tag: "Контакты",
    title: "Давайте сделаем сильный проект вместе.",
    description:
      "Опишите идею, сроки или цели. Я отвечу с четким и практичным следующим шагом.",
    contactItems: [
      {
        id: "email",
        label: "Email",
        value: "adinajkystooeva@gmail.com",
        href: "mailto:adinajkystooeva@gmail.com",
      },
      {
        id: "phone",
        label: "Телефон",
        value: "+996 702 126 311",
        href: "tel:+996702126311",
      },
      {
        id: "telegram",
        label: "Telegram",
        value: socialLinks.telegram.label,
        href: socialLinks.telegram.href,
      },
      {
        id: "github",
        label: "GitHub",
        value: socialLinks.github.label,
        href: socialLinks.github.href,
      },
      {
        id: "location",
        label: "Локация",
        value: "Бишкек, Кыргызстан",
        href: null,
      },
    ],
    form: {
      name: "Имя",
      email: "Email",
      message: "Детали проекта",
      namePlaceholder: "Ваше имя",
      emailPlaceholder: "you@example.com",
      messagePlaceholder: "Опишите, что вы хотите создать",
      submit: "Отправить сообщение",
    },
  },
};

const Contact = () => {
  const { language } = useMainContext();
  const page = content[language] ?? content.ru;

  const handleSubmit = (event) => {
    event.preventDefault();
  };

  const isExternalLink = (href) => href?.startsWith("http");

  return (
    <section className={scss.contactPage}>
      <div className={`container ${scss.contact}`}>
        <div className={scss.infoCard}>
          <p className={scss.label}>{page.tag}</p>
          <h1>{page.title}</h1>
          <p className={scss.text}>{page.description}</p>

          <div className={scss.contactList}>
            {page.contactItems.map((item) => (
              <div key={item.id} className={scss.row}>
                <span>{item.label}</span>
                {item.href ? (
                  <a
                    href={item.href}
                    target={isExternalLink(item.href) ? "_blank" : undefined}
                    rel={isExternalLink(item.href) ? "noreferrer" : undefined}
                  >
                    {item.value}
                  </a>
                ) : (
                  <p>{item.value}</p>
                )}
              </div>
            ))}
          </div>
        </div>

        <form className={scss.formCard} onSubmit={handleSubmit}>
          <label htmlFor="name">{page.form.name}</label>
          <input
            id="name"
            name="name"
            type="text"
            placeholder={page.form.namePlaceholder}
            required
          />

          <label htmlFor="email">{page.form.email}</label>
          <input
            id="email"
            name="email"
            type="email"
            placeholder={page.form.emailPlaceholder}
            required
          />

          <label htmlFor="message">{page.form.message}</label>
          <textarea
            id="message"
            name="message"
            placeholder={page.form.messagePlaceholder}
            rows="5"
            required
          />

          <button type="submit">{page.form.submit}</button>
        </form>
      </div>
    </section>
  );
};

export default Contact;
