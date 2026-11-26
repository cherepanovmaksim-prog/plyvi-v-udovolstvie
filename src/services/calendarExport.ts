import { TrainingSession, PoolLocation, Coach } from '../types';

export function exportSessionToIcs(
  session: TrainingSession,
  pool?: PoolLocation,
  coach?: Coach
): void {
  const startDateTime = `${session.date.replace(/-/g, '')}T${session.startTime.replace(':', '')}00`;
  const endDateTime = `${session.date.replace(/-/g, '')}T${session.endTime.replace(':', '')}00`;
  const nowStr = new Date().toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';

  const poolName = pool ? pool.name : 'Бассейн Школы плавания';
  const poolAddress = pool ? `${pool.address}, ${pool.city}` : '';
  const coachName = coach ? coach.name : 'Тренер';

  const icsContent = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//SwimFlow//Swim School Calendar//RU',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:swimflow-${session.id}@swimflow.org`,
    `DTSTAMP:${nowStr}`,
    `DTSTART:${startDateTime}`,
    `DTEND:${endDateTime}`,
    `SUMMARY:Школа плавания: ${session.title}`,
    `DESCRIPTION:Тренировка в школе плавания «Плыви в удовольствие».\\nТренер: ${coachName}\\nДорожка: ${session.laneNumber}\\nПодробнее в личном кабинете.`,
    `LOCATION:${poolName}, ${poolAddress}`,
    'STATUS:CONFIRMED',
    'BEGIN:VALARM',
    'TRIGGER:-PT2H',
    'ACTION:DISPLAY',
    'DESCRIPTION:Напоминание о тренировке по плаванию через 2 часа!',
    'END:VALARM',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', `SwimSession_${session.date}_${session.startTime.replace(':', '')}.ics`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
