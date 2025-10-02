// src/pages/Farmacias.js
import React from 'react';
import { useTranslation } from 'react-i18next';
import PageTitle from '../components/PageTitle';
import CardEmpresa from '../components/CardEmpresa';
import farmacias from '../data/farmacias';
import './PageTemplate.css';

function Farmacias() {
  const { t } = useTranslation();

  return (
    <main className="page" role="main" aria-label={t('page_title_pharmacies')}>
      <div className="logo-img" />

      <PageTitle iconClass="fa-solid fa-pills">
        {t('page_title_pharmacies')}
      </PageTitle>

      {farmacias.map((item, index) => (
        <CardEmpresa key={index} {...item} />
      ))}
    </main>
  );
}

export default Farmacias;
