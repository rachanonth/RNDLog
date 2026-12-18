// Public ad identifiers. Keep ads off during development and Vercel previews.
const enabled = import.meta.env.PROD && process.env.VERCEL_ENV !== 'preview';
export const adClient = enabled ? 'ca-pub-0103045633563389' : undefined;
export const adSlot = enabled ? '8390246318' : undefined;
