import { useState, useCallback } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { useNavigate } from 'react-router-dom';
import { useAppDispatch } from '@/core/store/hooks';
import { addNotification } from '@/core/store/notificationSlice';
import { registrationSchema } from '../validations/registrationSchema';
import {
  useRegisterUserMutation,
  useLazyCheckEmailAvailabilityQuery,
  useValidateAddressMutation,
} from '../api/registrationApi';
import type { RegistrationFormData, AddressValidationResult } from '../models';

interface ServerErrors {
  general?: string;
  email?: string;
  address?: string;
}

function createNotification(
  type: 'success' | 'error' | 'warning' | 'info',
  message: string,
) {
  return {
    id: crypto.randomUUID(),
    type,
    message,
    read: false,
    timestamp: new Date().toISOString(),
  };
}

export function useRegistrationForm() {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const [serverErrors, setServerErrors] = useState<ServerErrors>({});
  const [addressValidation, setAddressValidation] =
    useState<AddressValidationResult | null>(null);

  const form = useForm<RegistrationFormData>({
    resolver: yupResolver(registrationSchema) as never,
    defaultValues: {
      firstName: '',
      lastName: '',
      dateOfBirth: '',
      email: '',
      phone: '',
      address: {
        street: '',
        city: '',
        state: '',
        zip: '',
      },
      password: '',
      confirmPassword: '',
      communicationPreference: 'email',
      consentTerms: false,
      consentPrivacy: false,
    },
    mode: 'onBlur',
  });

  const [registerUser, { isLoading: isRegistering }] = useRegisterUserMutation();
  const [checkEmail] = useLazyCheckEmailAvailabilityQuery();
  const [validateAddress, { isLoading: isValidatingAddress }] =
    useValidateAddressMutation();

  const isSubmitting = isRegistering || isValidatingAddress;

  const onSubmit = useCallback(
    async (data: RegistrationFormData) => {
      setServerErrors({});
      setAddressValidation(null);

      try {
        // Step 1: Validate address via GIS
        const addressResult = await validateAddress(data.address).unwrap();
        setAddressValidation(addressResult);

        if (!addressResult.valid) {
          setServerErrors((prev) => ({
            ...prev,
            address: addressResult.message ?? 'Address validation failed.',
          }));
          return;
        }

        // Step 2: Check email availability
        const emailResult = await checkEmail(data.email).unwrap();

        if (!emailResult.available) {
          setServerErrors((prev) => ({
            ...prev,
            email: emailResult.message ?? 'This email is already registered.',
          }));
          form.setError('email', {
            type: 'server',
            message: emailResult.message ?? 'This email is already registered.',
          });
          return;
        }

        // Step 3: Submit registration (exclude confirmPassword)
        const { confirmPassword: _, ...registrationPayload } = data;
        await registerUser(registrationPayload).unwrap();

        // Step 4: Success — dispatch notification and navigate
        dispatch(
          addNotification(
            createNotification('success', 'Your account has been created successfully!'),
          ),
        );

        navigate('/registration/success');
      } catch (error: unknown) {
        const apiError = error as { data?: { message?: string }; status?: number };
        const message =
          apiError.data?.message ?? 'An unexpected error occurred. Please try again.';

        setServerErrors((prev) => ({
          ...prev,
          general: message,
        }));

        dispatch(
          addNotification(createNotification('error', message)),
        );
      }
    },
    [validateAddress, checkEmail, registerUser, dispatch, navigate, form],
  );

  return {
    form,
    onSubmit,
    isSubmitting,
    serverErrors,
    addressValidation,
  };
}
