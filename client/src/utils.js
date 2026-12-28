export function formatMinutes(minutes) {
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  if (!hours) return `${rest} דקות`;
  const hoursText = hours === 1 ? 'שעה' : hours === 2 ? 'שעתיים' : `${hours} שעות`;
  return rest ? `${hoursText} ו־${rest} דקות` : hoursText;
}

export const formatDate = (iso) => new Date(iso).toLocaleDateString('he-IL', { dateStyle: 'medium' });

export const formatReviewCount = (count) => (count === 1 ? 'ביקורת אחת' : `${count} ביקורות`);
