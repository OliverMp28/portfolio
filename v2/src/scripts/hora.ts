/*
  La hora de Almería, solo para quien está en otro huso: es lo primero que hay
  que mirar para quedar a hablar. Aquí mismo no aparece.
*/
const linea = document.querySelector<HTMLElement>('[data-hora]');
const lengua = document.documentElement.lang;
const zona = 'Europe/Madrid';

function decir() {
  if (!linea) return;
  const ahora = new Date();
  const alli = new Date(ahora.toLocaleString('en-US', { timeZone: zona }));
  const minutos = Math.round((alli.getTime() - ahora.getTime()) / 60_000);
  linea.hidden = minutos === 0;
  if (minutos === 0) return;

  const horas = new Intl.NumberFormat(lengua, {
    style: 'unit',
    unit: 'hour',
    unitDisplay: 'long',
    maximumFractionDigits: 2,
  }).format(Math.abs(minutos) / 60);
  const hora = new Intl.DateTimeFormat(lengua, {
    timeZone: zona,
    hour: 'numeric',
    minute: '2-digit',
    hourCycle: 'h23',
  }).format(ahora);
  linea.textContent = (linea.dataset[minutos > 0 ? 'mas' : 'menos'] ?? '')
    .replace('{hora}', hora)
    .replace('{horas}', horas);
}

decir();
setInterval(decir, 20_000);

export {};
