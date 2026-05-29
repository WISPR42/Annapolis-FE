/**
 * Environment configuration for the Annapolis Municipal Digital Experience Platform.
 * Reads from Vite's import.meta.env with sensible defaults.
 */

interface EnvConfig {
  readonly API_URL: string;
  readonly APP_NAME: string;
  readonly SESSION_TIMEOUT_MS: number;
  readonly SESSION_WARNING_MS: number;
}

export const env: EnvConfig = {
  API_URL: (import.meta.env.VITE_API_URL as string | undefined) ?? '/api',
  APP_NAME: (import.meta.env.VITE_APP_NAME as string | undefined) ?? 'City of Annapolis',
  SESSION_TIMEOUT_MS: Number(import.meta.env.VITE_SESSION_TIMEOUT_MS) || 30 * 60 * 1000,
  SESSION_WARNING_MS: Number(import.meta.env.VITE_SESSION_WARNING_MS) || 5 * 60 * 1000,
} as const;

export default env;
