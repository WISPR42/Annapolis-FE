import Grid from '@mui/material/Grid';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import { Controller, useFormContext } from 'react-hook-form';
import type { RegistrationFormData } from '../models';

export default function IdentitySection() {
  const {
    control,
    formState: { errors },
  } = useFormContext<RegistrationFormData>();

  return (
    <>
      <Typography variant="h6" component="h2" gutterBottom>
        Identity Information
      </Typography>

      <Grid container spacing={2}>
        <Grid size={{ xs: 12, sm: 6 }}>
          <Controller
            name="firstName"
            control={control}
            render={({ field }) => (
              <TextField
                {...field}
                label="First Name"
                required
                fullWidth
                error={!!errors.firstName}
                helperText={errors.firstName?.message}
                autoComplete="given-name"
              />
            )}
          />
        </Grid>

        <Grid size={{ xs: 12, sm: 6 }}>
          <Controller
            name="lastName"
            control={control}
            render={({ field }) => (
              <TextField
                {...field}
                label="Last Name"
                required
                fullWidth
                error={!!errors.lastName}
                helperText={errors.lastName?.message}
                autoComplete="family-name"
              />
            )}
          />
        </Grid>

        <Grid size={{ xs: 12, sm: 6 }}>
          <Controller
            name="dateOfBirth"
            control={control}
            render={({ field }) => (
              <TextField
                {...field}
                label="Date of Birth"
                type="date"
                required
                fullWidth
                error={!!errors.dateOfBirth}
                helperText={errors.dateOfBirth?.message}
                slotProps={{
                  inputLabel: { shrink: true },
                }}
                autoComplete="bday"
              />
            )}
          />
        </Grid>
      </Grid>
    </>
  );
}
