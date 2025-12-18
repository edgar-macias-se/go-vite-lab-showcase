import React, { useState, useEffect } from 'react';
import './App.css';
import { I18nextProvider, useTranslation } from 'react-i18next';
import i18n from './i18n';

function WalletManagerComponent() {
    const { t, i18n } = useTranslation();
    const [balance, setBalance] = useState<number | null>(null);
    const [logs, setLogs] = useState<string[]>([]);
    const [loading, setLoading] = useState(false);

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

    const fetchBalance = async () => {
        try {
            const res = await fetch('/api/balance');
            const data = await res.json();
            setBalance(data.balance);
        } catch (e) {
            console.error(e);
        }
    };

    useEffect(() => { fetchBalance(); }, []);

    const addLog = (msg: string) => setLogs(prev => [msg, ...prev].slice(0, 10));

    // 🛡️ Uso Legítimo: Una petición a la vez
    const handleSingleRedeem = async () => {
        setLoading(true);
        addLog("🛒 Attempting single purchase ($10)...");
        try {
            const res = await fetch('/api/redeem', { method: 'POST' });
            const data = await res.json();
            if (res.ok) addLog(`✅ ${data.message}`);
            else addLog(`❌ ${data.error}`);
        } catch (e) {
            addLog("❌ Network Error");
        }
        await fetchBalance();
        setLoading(false);
    };

    // ⚔️ EL ATAQUE: "The Heist"
    // Lanza múltiples peticiones simultáneas para explotar la condición de carrera
    const handleTurboAttack = async () => {
        setLoading(true);
        addLog("🚀 LAUNCHING TURBO HEIST (15 concurrent requests)...");

        const requests = Array(15).fill(null).map((_, i) =>
            fetch('/api/redeem', { method: 'POST' })
                .then(res => res.json())
                .then(data => ({ id: i, ...data }))
        );

        const results = await Promise.all(requests);

        let successCount = 0;
        results.forEach(r => {
            if (r.message && r.message.includes("Success")) successCount++;
        });

        addLog(`🏁 Attack Finished. Successful redemptions: ${successCount}/15`);
        await fetchBalance();
        setLoading(false);
    };

    const handleReset = async () => {
        await fetch('/api/reset', { method: 'POST' });
        setLogs([]);
        fetchBalance();
        addLog("🔄 System Reset. Balance restored to $100.");
    };

    return (
        <div className="wallet-container">
            <header className="wallet-header">
                <h1>{t('walletTitle')}</h1>
                <div className={`balance-display ${balance && balance < 0 ? 'debt' : ''}`}>
                    ${balance !== null ? balance : '---'}
                </div>
                <p>{t('balanceLabel')}</p>
            </header>

            <div className="actions-grid">
                <div className="card safe-zone">
                    <h3>👤 {t('normalUser')}</h3>
                    <p>{t('normalDesc')}</p>
                    <button onClick={handleSingleRedeem} disabled={loading || (balance !== null && balance < 10)}>
                        {t('btnBuy')} ($10)
                    </button>
                </div>

                <div className="card danger-zone">
                    <h3>🏴‍☠️ {t('hackerZone')}</h3>
                    <p>{t('hackerDesc')}</p>
                    <button className="btn-attack" onClick={handleTurboAttack} disabled={loading}>
                        🔥 {t('btnHeist')}
                    </button>
                </div>
            </div>

            <button className="btn-reset" onClick={handleReset}>{t('btnReset')}</button>

            <div className="logs-console">
                <h4>System Logs:</h4>
                {logs.map((l, i) => <div key={i} className="log-entry">{l}</div>)}
            </div>
        </div>
    );
}

export default function App() {
    return (
        <I18nextProvider i18n={i18n}>
            <WalletManagerComponent />
        </I18nextProvider>
    );
}