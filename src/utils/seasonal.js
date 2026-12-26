export function isChristmasSeason(date = new Date()) {
  const year = date.getFullYear();
  const month = date.getMonth();
  const day = date.getDate();

  const inChristmasWindow =
    (year === 2026 && month === 11 && day >= 25) || (year === 2027 && month === 0 && day === 1);

  return inChristmasWindow;
}

export const CHRISTMAS_ACCENTS = {
  red: '#d94a4a',
  green: '#6fd38a',
  gold: '#f2c46d',
  snow: '#eef7ff',
};
