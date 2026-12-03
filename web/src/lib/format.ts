const nairaFormat = new Intl.NumberFormat("en-NG", { style: "currency", currency: "NGN", maximumFractionDigits: 0 });

export const naira = (value: number) => nairaFormat.format(value);

/** Dates arrive from the API as "YYYY-MM-DD HH:MM:SS" in Lagos time */
export function formatDate(value: string, withTime = false) {
  const date = new Date(value.includes(" ") ? `${value.replace(" ", "T")}+01:00` : `${value}T12:00:00+01:00`);
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    ...(withTime && { hour: "2-digit", minute: "2-digit" }),
    timeZone: "Africa/Lagos",
  }).format(date);
}
