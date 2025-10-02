import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import ptFlag from '../assets/flags/pt.png';
import enFlag from '../assets/flags/en.png';
import './LanguageSwitcher.css';

function LanguageSwitcher() {
  const { i18n } = useTranslation();
  const [activeLang, setActiveLang] = useState(i18n.language || 'pt');

  const switchLanguage = (lang) => {
    i18n.changeLanguage(lang);
    setActiveLang(lang);
    localStorage.setItem('idiomaEscolhido', lang); // Salva no localStorage
  };

  return (
    <div className="lang-switcher">
      <button
        className={activeLang === 'pt' ? 'active' : ''}
        onClick={() => switchLanguage('pt')}
      >
        <img src={ptFlag} alt="PT" />
        Português
      </button>
      <button
        className={activeLang === 'en' ? 'active' : ''}
        onClick={() => switchLanguage('en')}
      >
        <img src={enFlag} alt="EN" />
        English
      </button>
    </div>
  );
}

export default LanguageSwitcher;
