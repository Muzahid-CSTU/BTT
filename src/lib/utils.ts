export interface Product {
  id: string;
  name: string;
  category: string;
  categorySlug: string;
  price: number;
  unit: string;
  image: string;
  description?: string;
  updatedAt?: string;
}

export function formatPrice(price: number): string {
  const banglaDigits: { [key: string]: string } = {
    "0": "০",
    "1": "১",
    "2": "২",
    "3": "৩",
    "4": "৪",
    "5": "৫",
    "6": "৬",
    "7": "৭",
    "8": "৮",
    "9": "৯",
  };

  const formatted = price
    .toString()
    .replace(/\d/g, (d) => banglaDigits[d] || d);

  return `৳ ${formatted}`;
}

export function formatBanglaDate(dateString?: string): string {
  const date = dateString ? new Date(dateString) : new Date();

  return new Intl.DateTimeFormat("bn-BD", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Dhaka",
  }).format(date);
}

export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return `${text.slice(0, maxLength)}...`;
}