/**
 * Application configuration constants for the Annapolis Municipal Digital Experience Platform.
 */

export const PASSWORD_MIN_LENGTH = 8;
export const PASSWORD_MAX_LENGTH = 128;

export const SESSION_TIMEOUT = 30 * 60 * 1000;
export const SESSION_WARNING = 5 * 60 * 1000;

export const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10 MB

export const SUPPORTED_FILE_TYPES = [
  'pdf',
  'docx',
  'xlsx',
  'jpg',
  'png',
  'zip',
  'dwg',
] as const;

export type SupportedFileType = (typeof SUPPORTED_FILE_TYPES)[number];

export const COMMUNICATION_PREFERENCES = [
  { value: 'email', label: 'Email' },
  { value: 'sms', label: 'SMS' },
  { value: 'push', label: 'Push Notification' },
  { value: 'in_app', label: 'In-App Notification' },
] as const;

export type CommunicationPreference = (typeof COMMUNICATION_PREFERENCES)[number]['value'];
