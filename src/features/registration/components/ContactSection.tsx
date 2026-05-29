import Grid from '@mui/material/Grid';
import TextField from '@mui/material/TextField';
import MenuItem from '@mui/material/MenuItem';
import Typography from '@mui/material/Typography';
import CircularProgress from '@mui/material/CircularProgress';
import InputAdornment from '@mui/material/InputAdornment';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import ErrorIcon from '@mui/icons-material/Error';
import { Controller, useFormContext } from 'react-hook-form';
import { useCheckEmailAvailabilityQuery } from '../api/registrationApi';
import type { RegistrationFormData } from '../models';

const US_STATES = [
  { value: 'AL', label: 'Alabama' },
  { value: 'AK', label: 'Alaska' },
  { value: 'AZ', label: 'Arizona' },
  { value: 'AR', label: 'Arkansas' },
  { value: 'CA', label: 'California' },
  { value: 'CO', label: 'Colorado' },
  { value: 'CT', label: 'Connecticut' },
  { value: 'DE', label: 'Delaware' },
  { value: 'FL', label: 'Florida' },
  { value: 'GA', label: 'Georgia' },
  { value: 'HI', label: 'Hawaii' },
  { value: 'ID', label: 'Idaho' },
  { value: 'IL', label: 'Illinois' },
  { value: 'IN', label: 'Indiana' },
  { value: 'IA', label: 'Iowa' },
  { value: 'KS', label: 'Kansas' },
  { value: 'KY', label: 'Kentucky' },
  { value: 'LA', label: 'Louisiana' },
  { value: 'ME', label: 'Maine' },
  { value: 'MD', label: 'Maryland' },
  { value: 'MA', label: 'Massachusetts' },
  { value: 'MI', label: 'Michigan' },
  { value: 'MN', label: 'Minnesota' },
  { value: 'MS', label: 'Mississippi' },
  { value: 'MO', label: 'Missouri' },
  { value: 'MT', label: 'Montana' },
  { value: 'NE', label: 'Nebraska' },
  { value: 'NV', label: 'Nevada' },
  { value: 'NH', label: 'New Hampshire' },
  { value: 'NJ', label: 'New Jersey' },
  { value: 'NM', label: 'New Mexico' },
  { value: 'NY', label: 'New York' },
  { value: 'NC', label: 'North Carolina' },
  { value: 'ND', label: 'North Dakota' },
  { value: 'OH', label: 'Ohio' },
  { value: 'OK', label: 'Oklahoma' },
  { value: 'OR', label: 'Oregon' },
  { value: 'PA', label: 'Pennsylvania' },
  { value: 'RI', label: 'Rhode Island' },
  { value: 'SC', label: 'South Carolina' },
  { value: 'SD', label: 'South Dakota' },
  { value: 'TN', label: 'Tennessee' },
  { value: 'TX', label: 'Texas' },
  { value: 'UT', label: 'Utah' },
  { value: 'VT', label: 'Vermont' },
  { value: 'VA', label: 'Virginia' },
  { value: 'WA', label: 'Washington' },
  { value: 'WV', label: 'West Virginia' },
  { value: 'WI', label: 'Wisconsin' },
  { value: 'WY', label: 'Wyoming' },
  { value: 'DC', label: 'District of Columbia' },
] as const;

export default function ContactSection() {
  const {
    control,
    formState: { errors },
    watch,
  } = useFormContext<RegistrationFormData>();

  const emailValue = watch('email');
  const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailValue ?? '');

  const {
    data: emailCheck,
    isFetching: isCheckingEmail,
  } = useCheckEmailAvailabilityQuery(emailValue, {
    skip: !isValidEmail,
  });

  const getEmailAdornment = () => {
    if (!isValidEmail || !emailValue) return null;
    if (isCheckingEmail) {
      return (
        <InputAdornment position="end">
          <CircularProgress size={20} />
        </InputAdornment>
      );
    }
    if (emailCheck) {
      return (
        <InputAdornment position="end">
          {emailCheck.available ? (
            <CheckCircleIcon color="success" />
          ) : (
            <ErrorIcon color="error" />
          )}
        </InputAdornment>
      );
    }
    return null;
  };

  const getEmailHelperText = () => {
    if (errors.email?.message) return errors.email.message;
    if (isValidEmail && emailCheck && !emailCheck.available) {
      return emailCheck.message ?? 'This email is already registered.';
    }
    return undefined;
  };

  return (
    <>
      <Typography variant="h6" component="h2" gutterBottom>
        Contact Information
      </Typography>

      <Grid container spacing={2}>
        <Grid size={{ xs: 12, sm: 6 }}>
          <Controller
            name="email"
            control={control}
            render={({ field }) => (
              <TextField
                {...field}
                label="Email Address"
                type="email"
                required
                fullWidth
                error={!!errors.email || (isValidEmail && emailCheck !== undefined && !emailCheck.available)}
                helperText={getEmailHelperText()}
                autoComplete="email"
                slotProps={{
                  input: {
                    endAdornment: getEmailAdornment(),
                  },
                }}
              />
            )}
          />
        </Grid>

        <Grid size={{ xs: 12, sm: 6 }}>
          <Controller
            name="phone"
            control={control}
            render={({ field }) => (
              <TextField
                {...field}
                label="Phone Number"
                type="tel"
                required
                fullWidth
                error={!!errors.phone}
                helperText={errors.phone?.message}
                autoComplete="tel"
                placeholder="(555) 555-5555"
              />
            )}
          />
        </Grid>

        <Grid size={12}>
          <Typography variant="subtitle2" sx={{ mt: 1, mb: 1 }}>
            Address
          </Typography>
        </Grid>

        <Grid size={12}>
          <Controller
            name="address.street"
            control={control}
            render={({ field }) => (
              <TextField
                {...field}
                label="Street Address"
                required
                fullWidth
                error={!!errors.address?.street}
                helperText={errors.address?.street?.message}
                autoComplete="street-address"
              />
            )}
          />
        </Grid>

        <Grid size={{ xs: 12, sm: 5 }}>
          <Controller
            name="address.city"
            control={control}
            render={({ field }) => (
              <TextField
                {...field}
                label="City"
                required
                fullWidth
                error={!!errors.address?.city}
                helperText={errors.address?.city?.message}
                autoComplete="address-level2"
              />
            )}
          />
        </Grid>

        <Grid size={{ xs: 12, sm: 4 }}>
          <Controller
            name="address.state"
            control={control}
            render={({ field }) => (
              <TextField
                {...field}
                label="State"
                select
                required
                fullWidth
                error={!!errors.address?.state}
                helperText={errors.address?.state?.message}
                autoComplete="address-level1"
              >
                {US_STATES.map((state) => (
                  <MenuItem key={state.value} value={state.value}>
                    {state.label}
                  </MenuItem>
                ))}
              </TextField>
            )}
          />
        </Grid>

        <Grid size={{ xs: 12, sm: 3 }}>
          <Controller
            name="address.zip"
            control={control}
            render={({ field }) => (
              <TextField
                {...field}
                label="Zip Code"
                required
                fullWidth
                error={!!errors.address?.zip}
                helperText={errors.address?.zip?.message}
                autoComplete="postal-code"
                placeholder="21401"
              />
            )}
          />
        </Grid>
      </Grid>
    </>
  );
}
