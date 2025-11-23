const getEnv = (key: string, defaultValue?: string): string => {
  const value = process.env[key] || defaultValue;
  if (value === undefined) {
    throw new Error(`Missing environment variable ${key}`);
  }
  return value;
};

export const MONGODB_URI = getEnv("MONGODB_URI");
export const PORT = getEnv("PORT", "3000");
export const NODE_ENV = getEnv("NODE_ENV", "development");
export const CLIENT_ORIGIN = getEnv("CLIENT_ORIGIN");
export const JWT_SECRET_KEY = getEnv("JWT_SECRET_KEY");
export const JWT_REFRESH_SECRET_KEY = getEnv("JWT_REFRESH_SECRET_KEY");
export const EMAIL_SENDER = getEnv("EMAIL_SENDER");
export const RESEND_API_KEY = getEnv("RESEND_API_KEY");
