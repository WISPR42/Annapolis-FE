export interface Address {
  street: string;
  city: string;
  state: string;
  zip: string;
}

export interface RegistrationFormData {
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  email: string;
  phone: string;
  address: Address;
  password: string;
  confirmPassword: string;
  communicationPreference: 'email' | 'sms' | 'push' | 'in_app';
  consentTerms: boolean;
  consentPrivacy: boolean;
}

export interface RegistrationResponse {
  id: string;
  email: string;
  message: string;
}

export interface AddressValidationResult {
  valid: boolean;
  message?: string;
  suggestedAddress?: string;
}
