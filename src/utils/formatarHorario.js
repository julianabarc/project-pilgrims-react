export function traduzirDias(dias, t, idioma = 'pt') {
  const sequenciais = [
    'day_monday',
    'day_tuesday',
    'day_wednesday',
    'day_thursday',
    'day_friday',
    'day_saturday',
    'day_sunday',
  ];

  const startIndex = sequenciais.indexOf(dias[0]);
  const endIndex = sequenciais.indexOf(dias[1]);

  const isFaixaSequencial =
    dias.length === 2 &&
    startIndex !== -1 &&
    endIndex !== -1 &&
    startIndex < endIndex;

  const conectorFaixa = idioma === 'en' ? ' to ' : ' a ';
  const conectorLista = idioma === 'en' ? ' and ' : ' e ';

  if (isFaixaSequencial) {
    return `${t(dias[0])}${conectorFaixa}${t(dias[1])}`;
  }

  if (dias.length === 1) return t(dias[0]);

  return dias.map((d) => t(d)).join(conectorLista);
}

export function formatarHorario(horario, t, idioma = 'pt') {
  const conectorHoras = idioma === 'en' ? ' and ' : ' e ';

  return horario
    .map(({ dias, horas }) => {
      const faixa = traduzirDias(dias, t, idioma);
      const textoHoras = Array.isArray(horas)
        ? horas.join(conectorHoras)
        : horas;
      return `${faixa}: ${textoHoras}`;
    })
    .join(' | ');
}
