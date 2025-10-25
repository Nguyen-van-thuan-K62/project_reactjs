export const isValidEmail = (s: string) => /\S+@\S+\.\S+/.test(s);
export const minLength = (s: string, n: number) => s.length >= n;
