import React, { useEffect, useState } from 'react';
import ReactMarkdown from 'react-markdown';
import { I18nextProvider, useTranslation } from 'react-i18next';
import i18n from './i18n'; // Necesita su propio i18n.ts (créalo como en el paso 3)

function DocsComponent() {
    const { t, i18n } = useTranslation();
    const [markdown, setMarkdown] = useState(t('loadingLabel'));

    useEffect(() => {
        const handleLanguageChange = (event: Event) => {
            const newLang = (event as CustomEvent).detail;
            if (i18n.language !== newLang) {
                i18n.changeLanguage(newLang);
            }
        };

        window.addEventListener('devcybsec:langChange', handleLanguageChange);

        // Limpieza al desmontar el componente
        return () => {
            window.removeEventListener('devcybsec:langChange', handleLanguageChange);
        };
    }, [i18n]);

    const fetchDocs = (lang: string) => {
        // Determina qué archivo cargar
        const file = lang.startsWith('es') ? 'PUBLIC.md' : 'PUBLIC_en.md';

        fetch(`/docs/${file}`)
            .then(r => r.text())
            .then(setMarkdown)
            .catch(e => setMarkdown(`${t('errorLoadingLabel')}: ` + e.message));
    };

    useEffect(() => {
        // Carga inicial
        fetchDocs(i18n.language);

        // Escucha cambios de idioma
        i18n.on('languageChanged', fetchDocs);

        // Limpieza al desmontar
        return () => {
            i18n.off('languageChanged', fetchDocs);
        };
    }, [i18n]);

    return (
        <div>
            <ReactMarkdown>{markdown}</ReactMarkdown>
        </div>
    );
}

// Envolvemos el MFE con su propio Provider
export default function App() {
    return (
        <I18nextProvider i18n={i18n}>
            <DocsComponent />
        </I18nextProvider>
    );
}