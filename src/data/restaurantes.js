const restaurantes = [
  {
    nome: 'Adega Regional Faria',
    endereco: 'R. da Ponte de Ave 830, 4485-389 Macieira da Maia',
    horario: [
      { dias: ['day_monday', 'day_friday'], horas: '12:00–15:00' },
      {
        dias: ['day_saturday', 'day_sunday'],
        horas: ['12:00–15:00', '19:00–22:00'],
      },
    ],
    contato: '+351 919 762 265',
    descricao: 'descricao_adega_faria',
    servicos: 'servicos_adega_faria',
    pagamento: 'pagamento_padrao',
    mapsLink:
      'https://www.google.com/maps/dir/?api=1&destination=Rua+de+Vilarinho+112,+4485-373+Macieira+da+Maia,+Portugal&origin=My+Location',
    redes: {
      facebook: 'https://www.facebook.com/adegaregionalfaria',
    },
  },
  {
    nome: 'Restaurante Castelo',
    endereco: 'Largo de Vilarinho 160, 4485-373 Macieira da Maia',
    horario: [
      { dias: ['day_sunday', 'day_thursday'], horas: '12:00–15:00' },
      {
        dias: ['day_friday', 'day_saturday'],
        horas: ['12:00–15:00', '18:30–21:00'],
      },
    ],
    contato: '+351 252 662 422',
    descricao: 'descricao_restaurante_castelo',
    servicos: 'servicos_restaurante_castelo',
    pagamento: 'pagamento_padrao',
    mapsLink:
      'https://www.google.com/maps/dir/?api=1&destination=Largo+de+Vilarinho+160,+4485-373+Macieira+da+Maia,+Portugal&origin=My+Location',
    redes: {
      facebook: 'https://www.facebook.com/RestauranteCasteloOsGemeos',
    },
  },
];

export default restaurantes;
