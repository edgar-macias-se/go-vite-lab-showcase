import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";
import enTranslation from "./locales/en.json";
import esTranslation from "./locales/es.json";

i18n
  .use(LanguageDetector) // Detecta el idioma del navegador
  .use(initReactI18next) // Pasa i18n a react-i18next
  .init({
    resources: {
      en: { translation: enTranslation },
      es: { translation: esTranslation },
    },
    fallbackLng: "en", // Idioma por defecto
    interpolation: {
      escapeValue: false, // React ya escapa los valores
    },
    detection: {
      order: ["localStorage", "navigator"], // Prioriza localStorage
      caches: ["localStorage"],
    },
  });

export default i18n;
