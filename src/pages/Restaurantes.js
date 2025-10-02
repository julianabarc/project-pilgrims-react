import React from 'react';
import { useTranslation } from 'react-i18next';
import PageTitle from '../components/PageTitle';
import CardEmpresa from '../components/CardEmpresa';
import restaurantes from '../data/restaurantes';
import './PageTemplate.css';

function Restaurantes() {
  const { t } = useTranslation();

  return (
    <main className="page" role="main" aria-label={t('page_title_restaurants')}>
      <div className="logo-img" />

      <PageTitle iconClass="fa-solid fa-utensils">
        {t('page_title_restaurants')}
      </PageTitle>

      {restaurantes.map((item, index) => (
        <CardEmpresa key={index} {...item} />
      ))}
    </main>
  );
}

export default Restaurantes;
