import * as yup from 'yup';

export const registrationSchema = yup.object({
  firstName: yup
    .string()
    .required('Please enter valid identity details.')
    .min(2, 'Please enter valid identity details.')
    .max(50, 'Please enter valid identity details.'),
  lastName: yup
    .string()
    .required('Please enter valid identity details.')
    .min(2, 'Please enter valid identity details.')
    .max(50, 'Please enter valid identity details.'),
  dateOfBirth: yup
    .string()
    .required('Please enter valid identity details.')
    .test('is-valid-date', 'Please enter valid identity details.', (value) => {
      if (!value) return false;
      const date = new Date(value);
      return !isNaN(date.getTime());
    })
    .test('is-past-date', 'Please enter valid identity details.', (value) => {
      if (!value) return false;
      const date = new Date(value);
      return date < new Date();
    }),
  email: yup
    .string()
    .required('Please enter a valid email address.')
    .email('Please enter a valid email address.'),
  phone: yup
    .string()
    .required('Please enter a valid phone number.')
    .matches(
      /^\+?1?\s*\(?\d{3}\)?[\s.-]?\d{3}[\s.-]?\d{4}$/,
      'Please enter a valid phone number.',
    ),
  address: yup.object({
    street: yup.string().required('Street address is required.'),
    city: yup.string().required('City is required.'),
    state: yup.string().required('State is required.'),
    zip: yup
      .string()
      .required('Zip code is required.')
      .matches(/^\d{5}(-\d{4})?$/, 'Please enter a valid zip code.'),
  }),
  password: yup
    .string()
    .required('Password does not meet complexity.')
    .min(8, 'Password does not meet complexity.')
    .matches(/[A-Z]/, 'Password does not meet complexity.')
    .matches(/[a-z]/, 'Password does not meet complexity.')
    .matches(/\d/, 'Password does not meet complexity.')
    .matches(/[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]/, 'Password does not meet complexity.'),
  confirmPassword: yup
    .string()
    .required('Passwords must match.')
    .oneOf([yup.ref('password')], 'Passwords must match.'),
  communicationPreference: yup
    .string()
    .required('Please select a communication method.')
    .oneOf(
      ['email', 'sms', 'push', 'in_app'] as const,
      'Please select a communication method.',
    ),
  consentTerms: yup
    .boolean()
    .required('You must agree to the terms.')
    .oneOf([true], 'You must agree to the terms.'),
  consentPrivacy: yup
    .boolean()
    .required('You must agree to the privacy policy.')
    .oneOf([true], 'You must agree to the privacy policy.'),
});

export type RegistrationSchemaType = yup.InferType<typeof registrationSchema>;
