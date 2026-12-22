export const jsonLd = (data: unknown) => JSON.stringify(data).replace(/</g, "\u003c");
