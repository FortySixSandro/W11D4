// Trasforma "2026-12-17T05:50:01Z" in "17 dic 2026, 06:50" (ora italiana)
export const formatDate = (isoDate: string): string =>
  new Date(isoDate).toLocaleString('it-IT', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
