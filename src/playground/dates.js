const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const weekdays = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

export function parseCalendarDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;
  const [year, month, day] = value.split("-").map(Number);
  if (year < 1900 || year > 2100) return null;
  const date = new Date(Date.UTC(year, month - 1, day));
  return date.getUTCFullYear() === year && date.getUTCMonth() === month - 1 && date.getUTCDate() === day ? date : null;
}

export function localCalendarDate(date = new Date()) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

const longDate = (date) => `${months[date.getUTCMonth()]} ${date.getUTCDate()}, ${date.getUTCFullYear()}`;

export function previewDateShortcode(kind, dateValue, targetValue) {
  const date = parseCalendarDate(dateValue);
  if (!date) return null;
  const year = date.getUTCFullYear();
  switch (kind) {
    case "year": return { shortcode: "[year]", value: String(year), example: `Best WordPress tools for ${year}` };
    case "nyear": return { shortcode: "[nyear]", value: String(year + 1), example: `Planning ahead for ${year + 1}` };
    case "month": return { shortcode: "[month]", value: months[date.getUTCMonth()], example: `Your ${months[date.getUTCMonth()]} reading list` };
    case "date": return { shortcode: '[date format="F j, Y"]', value: longDate(date), example: `Today's guide · ${longDate(date)}` };
    case "weekday": return { shortcode: "[weekday]", value: weekdays[date.getUTCDay()], example: `A little inspiration for ${weekdays[date.getUTCDay()]}` };
    case "blackfriday": {
      const first = new Date(Date.UTC(year, 10, 1));
      const event = new Date(Date.UTC(year, 10, 23 + (4 - first.getUTCDay() + 7) % 7));
      return { shortcode: '[blackfriday format="F j, Y"]', value: longDate(event), example: `Black Friday falls on ${longDate(event)}` };
    }
    case "daysuntil": {
      const target = parseCalendarDate(targetValue);
      if (!target) return null;
      const days = Math.max(0, Math.round((target - date) / 86400000));
      return { shortcode: `[daysuntil date="${targetValue}"]`, value: String(days), example: `${days} ${days === 1 ? "day" : "days"} until your next milestone` };
    }
    default: return null;
  }
}
