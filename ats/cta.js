// Texto del CTA que cierra el resultado del analizador. Vive aparte de analyzer.js
// para poder probarlo sin navegador (tests/ats/cta.test.mjs).
export const DESTINO_MEMBRESIA = '/#precio';

const TEXTO = 'Cada semana te entregamos tu CV ajustado para tus mejores vacantes, '
  + 'hasta 15 en cada charola, con los mensajes listos para enviar.';

export function ctaResultado(score, totalReglas) {
  const medido = score && score.pct !== null;
  return {
    titulo: medido
      ? `Tu CV cumple ${score.pasa} de ${totalReglas}.`
      : 'No pudimos medir tu CV de forma automática.',
    texto: TEXTO,
    boton: 'Quiero mi charola semanal',
    href: DESTINO_MEMBRESIA,
  };
}
