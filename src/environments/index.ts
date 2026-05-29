/**
 * Environment configuration for the Annapolis Municipal Digital Experience Platform.
 */

interface Environment {
  readonly production: boolean;
  readonly apiUrl: string;
  readonly appName: string;
}

export const environment: Environment = {
  production: import.meta.env.PROD === true,
  apiUrl: (import.meta.env.VITE_API_URL as string | undefined) ?? '/api',
  appName: (import.meta.env.VITE_APP_NAME as string | undefined) ?? 'City of Annapolis',
};

export default environment;
