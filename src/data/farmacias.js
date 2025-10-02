const farmacias = [
  {
    nome: 'Farmácia Rei',
    endereco: 'R. Nova, nº 546, 4485-378 Macieira da Maia',
    horario: [
      { dias: ['day_monday', 'day_friday'], horas: '08:30–20:00' },
      { dias: ['day_saturday'], horas: ['09:00–13:00', '14:30–19:00'] },
    ],
    contato: '+351 252 661 610',
    descricao: 'descricao_farmacia_rei',
    servicos: 'servicos_farmacia_rei',
    pagamento: 'pagamento_padrao',
    mapsLink:
      'https://www.google.com/maps/dir/?api=1&destination=Rua+Nova+546,+4485-378+Macieira+da+Maia,+Portugal&origin=My+Location',
    redes: {
      whatsapp: 'https://wa.me/351252661610',
      facebook:
        'https://www.facebook.com/people/FARM%C3%81CIA-REI/100057708278063/',
    },
  },
];

export default farmacias;
