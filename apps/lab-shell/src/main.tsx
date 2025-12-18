import React, { Suspense, lazy } from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, NavLink, Route, Routes, Link } from "react-router-dom";
import "./theme.css";
import "./Layout.css";
import i18n from "./i18n";
import { I18nextProvider, useTranslation } from "react-i18next";

// Importaciones Lazy de los MFEs
// NOTA: Los nombres deben coincidir con lo definido en vite.config.ts del shell (remotes)
const Wallet = lazy(() => import("wallet_mfe/App"));
const Docs = lazy(() => import("docs_mfe/App"));

function LanguageSwitcher() {
    const { i18n } = useTranslation();

    const changeLanguage = (lng: string) => {
        i18n.changeLanguage(lng);
        const event = new CustomEvent('devcybsec:langChange', { detail: lng });
        window.dispatchEvent(event);
    };

    return (
        <div className="lang-switcher">
            <button onClick={() => changeLanguage("es")} disabled={i18n.language.startsWith("es")}>ES</button>
            <button onClick={() => changeLanguage("en")} disabled={i18n.language.startsWith("en")}>EN</button>
        </div>
    );
}

function Layout() {
    const { t } = useTranslation();
    const currentYear = new Date().getFullYear();

    return (
        <div className="lab-container">
            <header className="lab-header">
                <Link to="https://devcybsec.com">
                    <img src="/assets/devcybsec-logo.png" alt="DevCybSec Logo" className="lab-logo" />
                </Link>
                <nav className="lab-nav">
                    <NavLink to="/wallet">{t("navWallet")}</NavLink>
                    <NavLink to="/docs">{t("navDocs")}</NavLink>
                </nav>
                <LanguageSwitcher />
            </header>

            <main className="lab-content">
                <Suspense fallback={<p>Cargando laboratorio...</p>}>
                    <Routes>
                        <Route path="/" element={<p>{t("welcomeMsg")}.</p>} />
                        <Route path="/wallet" element={<Wallet />} />
                        <Route path="/docs" element={<Docs />} />
                    </Routes>
                </Suspense>
            </main>

            <footer className="lab-footer">
                <p>&copy; {currentYear} DevCybSec. {t("footerRights")}</p>
                <p>{t("footerLegal")}</p>
            </footer>
        </div>
    );
}

ReactDOM.createRoot(document.getElementById("root")!).render(
    <React.StrictMode>
        <I18nextProvider i18n={i18n}>
            <BrowserRouter>
                <Layout />
            </BrowserRouter>
        </I18nextProvider>
    </React.StrictMode>,
);