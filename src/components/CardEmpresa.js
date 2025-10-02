import React, { useState } from 'react';
import './CardEmpresa.css';
import {
  FaWhatsapp,
  FaInstagram,
  FaFacebook,
  FaSearch,
  FaMapMarkerAlt,
} from 'react-icons/fa';
import { useTranslation } from 'react-i18next';
import { formatarHorario } from '../utils/formatarHorario';

import InfoRow from './InfoRow';
import SocialButton from './SocialButton';
import { LINKS_PADRAO } from '../utils/redes';

function CardEmpresa({
  nome,
  endereco,
  horario,
  contato,
  descricao,
  servicos,
  pagamento,
  mapsLink,
  redes = {},
}) {
  const [expandido, setExpandido] = useState(false);
  const { t, i18n } = useTranslation();

  return (
    <div className="card-empresa fade-in">
      <h2>{nome}</h2>

      <InfoRow label={t('card_address')}>
        <a
          href={mapsLink}
          target="_blank"
          rel="noopener noreferrer"
          className="endereco-link"
          title={t('map_link_title') || 'Ver no mapa'}
        >
          {endereco}
          <FaMapMarkerAlt
            style={{ marginLeft: 6, position: 'relative', top: -1 }}
          />
        </a>
      </InfoRow>

      <InfoRow label={t('card_schedule')}>
        {Array.isArray(horario)
          ? formatarHorario(horario, (chave) => t(chave), i18n.language)
          : horario}
      </InfoRow>

      <InfoRow label={t('card_contact')}>{contato}</InfoRow>

      <div className="buttons">
        <SocialButton
          href={redes.whatsapp || LINKS_PADRAO.whatsapp}
          icon={FaWhatsapp}
          className="whats"
          title="WhatsApp"
        />
        <SocialButton
          href={redes.instagram || LINKS_PADRAO.instagram}
          icon={FaInstagram}
          className="insta"
          title="Instagram"
        />
        <SocialButton
          href={redes.facebook || LINKS_PADRAO.facebook}
          icon={FaFacebook}
          className="face"
          title="Facebook"
        />
        <button
          className="button ver-mais"
          onClick={() => setExpandido(!expandido)}
          title={t(expandido ? 'card_collapse' : 'card_expand')}
        >
          <FaSearch />
          {t(expandido ? 'card_collapse' : 'card_expand')}
        </button>
      </div>

      {expandido && (
        <div className="extra-info fade-in-delay">
          <p>
            <strong>{t('card_description')}:</strong> {t(descricao)}
          </p>
          <p>
            <strong>{t('card_services')}:</strong> {t(servicos)}
          </p>
          <p>
            <strong>{t('card_payment')}:</strong> {t(pagamento)}
          </p>
        </div>
      )}
    </div>
  );
}

export default CardEmpresa;
