import { Event } from '@prisma/client';

export function simulateWealthCurve(initialValue: number, events: Event[], rate: number) {
  const results = [];
  let currentValue = initialValue;
  const now = new Date().getFullYear();

  for (let year = now; year <= 2060; year++) {
    for (let month = 1; month <= 12; month++) {
      currentValue *= 1 + (rate / 100) / 12;

      for (const ev of events) {
        if (ev.frequency === 'mensal') currentValue += ev.value;
        if (ev.frequency === 'anual' && month === 1) currentValue += ev.value;
        if (ev.frequency === 'única' && year === now && month === 1) currentValue += ev.value;
      }
    }
    results.push({ year, projectedValue: Number(currentValue.toFixed(2)) });
  }
  return results;
}
