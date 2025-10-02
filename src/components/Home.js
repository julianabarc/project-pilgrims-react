import React from 'react';
import { useTranslation } from 'react-i18next';
import '../assets/logo.jpeg'; // Garante que o Webpack inclua o arquivo
import './Home.css';
import i18n from '../i18n'; // ou o caminho correto para seu arquivo i18n.js

function Home() {
  const { t } = useTranslation();

  return (
    <main>
      <div className="logo-img" />
      <h1 className="page-title">{t('title')}</h1>
      <p key={i18n.language} className="welcome-message">
        {t('welcome')} <br />
        {t('welcome_additional')}
      </p>

      <section>
        <div className="menu-grid">
          <a href="/farmacias" className="menu-button">
            <i className="fa-solid fa-pills menu-icon"></i>
            <div className="menu-label">{t('button_pharmacies')}</div>
          </a>
          <a href="/restaurantes" className="menu-button">
            <i className="fa-solid fa-utensils menu-icon"></i>
            <div className="menu-label">{t('button_restaurants')}</div>
          </a>
          <a href="/transfers" className="menu-button">
            <i className="fa-solid fa-car-side menu-icon"></i>
            <div className="menu-label">{t('button_transfers')}</div>
          </a>
          <a href="/lavandaria" className="menu-button">
            <i className="fa-solid fa-arrows-rotate menu-icon"></i>
            <div className="menu-label">{t('button_laundry')}</div>
          </a>
          <a href="/outros" className="menu-button">
            <i className="fa-solid fa-th menu-icon"></i>
            <div className="menu-label">{t('button_others')}</div>
          </a>
          <a href="/informacoes" className="menu-button">
            <i className="fa-solid fa-circle-info menu-icon"></i>
            <div className="menu-label">{t('button_info')}</div>
          </a>
        </div>
      </section>
    </main>
  );
}

export default Home;
