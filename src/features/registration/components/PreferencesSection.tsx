import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import FormControlLabel from '@mui/material/FormControlLabel';
import Checkbox from '@mui/material/Checkbox';
import FormHelperText from '@mui/material/FormHelperText';
import Link from '@mui/material/Link';
import { Controller, useFormContext } from 'react-hook-form';
import type { RegistrationFormData } from '../models';

const COMMUNICATION_OPTIONS = [
  { value: 'email', label: 'Email' },
  { value: 'sms', label: 'SMS' },
  { value: 'push', label: 'Push Notification' },
  { value: 'in_app', label: 'In-App' },
] as const;

export default function PreferencesSection() {
  const {
    control,
    formState: { errors },
  } = useFormContext<RegistrationFormData>();

  return (
    <>
      <Typography variant="h6" component="h2" gutterBottom>
        Communication Preferences
      </Typography>

      <Grid container spacing={2}>
        <Grid size={{ xs: 12, sm: 6 }}>
          <Controller
            name="communicationPreference"
            control={control}
            render={({ field }) => (
              <FormControl
                fullWidth
                required
                error={!!errors.communicationPreference}
              >
                <InputLabel id="communication-preference-label">
                  Communication Preference
                </InputLabel>
                <Select
                  {...field}
                  labelId="communication-preference-label"
                  label="Communication Preference"
                >
                  {COMMUNICATION_OPTIONS.map((option) => (
                    <MenuItem key={option.value} value={option.value}>
                      {option.label}
                    </MenuItem>
                  ))}
                </Select>
                {errors.communicationPreference && (
                  <FormHelperText>
                    {errors.communicationPreference.message}
                  </FormHelperText>
                )}
              </FormControl>
            )}
          />
        </Grid>

        <Grid size={12}>
          <Typography variant="subtitle2" sx={{ mt: 1, mb: 1 }}>
            Consent Acknowledgements *
          </Typography>
        </Grid>

        <Grid size={12}>
          <Controller
            name="consentTerms"
            control={control}
            render={({ field }) => (
              <FormControl error={!!errors.consentTerms}>
                <FormControlLabel
                  control={
                    <Checkbox
                      checked={field.value}
                      onChange={field.onChange}
                      onBlur={field.onBlur}
                      name={field.name}
                      inputRef={field.ref}
                    />
                  }
                  label={
                    <Typography variant="body2">
                      I agree to the{' '}
                      <Link href="/terms" target="_blank" rel="noopener">
                        Terms of Service
                      </Link>{' '}
                      *
                    </Typography>
                  }
                />
                {errors.consentTerms && (
                  <FormHelperText>{errors.consentTerms.message}</FormHelperText>
                )}
              </FormControl>
            )}
          />
        </Grid>

        <Grid size={12}>
          <Controller
            name="consentPrivacy"
            control={control}
            render={({ field }) => (
              <FormControl error={!!errors.consentPrivacy}>
                <FormControlLabel
                  control={
                    <Checkbox
                      checked={field.value}
                      onChange={field.onChange}
                      onBlur={field.onBlur}
                      name={field.name}
                      inputRef={field.ref}
                    />
                  }
                  label={
                    <Typography variant="body2">
                      I agree to the{' '}
                      <Link href="/privacy" target="_blank" rel="noopener">
                        Privacy Policy
                      </Link>{' '}
                      *
                    </Typography>
                  }
                />
                {errors.consentPrivacy && (
                  <FormHelperText>{errors.consentPrivacy.message}</FormHelperText>
                )}
              </FormControl>
            )}
          />
        </Grid>
      </Grid>
    </>
  );
}
