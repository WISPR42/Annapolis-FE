/**
 * Shared model types for the Annapolis Municipal Digital Experience Platform.
 */

export type UserRole =
  | 'citizen'
  | 'business_owner'
  | 'contractor'
  | 'city_staff'
  | 'department_supervisor'
  | 'finance_officer'
  | 'procurement_officer'
  | 'inspector'
  | 'system_admin';

export interface RegistrationFormData {
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  email: string;
  phone: string;
  address: {
    street: string;
    city: string;
    state: string;
    zip: string;
  };
  password: string;
  confirmPassword: string;
  communicationPreference: 'email' | 'sms' | 'push' | 'in_app';
  consentTerms: boolean;
  consentPrivacy: boolean;
}

export interface ServiceRequest {
  id: string;
  status: 'open' | 'in_progress' | 'resolved' | 'closed';
  createdAt: string;
  updatedAt: string;
}

export interface Permit {
  id: string;
  status: 'draft' | 'submitted' | 'under_review' | 'approved' | 'denied' | 'expired';
  createdAt: string;
  updatedAt: string;
}

export interface Payment {
  id: string;
  status: 'pending' | 'completed' | 'failed' | 'refunded';
  createdAt: string;
  updatedAt: string;
}

export interface ApiError {
  status: number;
  data: unknown;
}

export interface NotificationItem {
  id: string;
  type: 'success' | 'error' | 'warning' | 'info';
  message: string;
  read: boolean;
  timestamp: string;
}
