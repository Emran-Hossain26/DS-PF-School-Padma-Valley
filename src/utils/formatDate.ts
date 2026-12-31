export function formatDisplayDate(dateStr: string): string {
  if (!dateStr) return '';
  const parsed = new Date(dateStr.includes('T') ? dateStr : `${dateStr}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return dateStr;
  return parsed.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export function downloadNoticeText(title: string, category: string, date: string, body: string, filename?: string): void {
  const content = [
    'PADMA VALLEY MODEL SCHOOL',
    'Upashahar, Rajshahi, Bangladesh',
    '----------------------------------------',
    `Title: ${title}`,
    `Category: ${category}`,
    `Published: ${formatDisplayDate(date)}`,
    '----------------------------------------',
    '',
    body,
    '',
    '----------------------------------------',
    'Office of the Principal',
    'info@padmavalley.edu.bd | +880 721-761482',
  ].join('\n');

  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename || `${title.toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 40)}.txt`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
