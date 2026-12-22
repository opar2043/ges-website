export interface QuotePrefill {
  tab?: "registration" | "manual";
  make?: string;
  model?: string;
  engine?: string;
}

export const QUOTE_EVENT = "ges:quote";

export const quoteHref = (prefill: QuotePrefill = {}) => {
  const query = new URLSearchParams(Object.entries(prefill).filter(([, v]) => Boolean(v)) as [string, string][]);
  const text = query.toString();
  return `/${text ? `?${text}` : ""}#quote`;
};
