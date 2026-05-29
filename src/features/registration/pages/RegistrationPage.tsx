import Container from '@mui/material/Container';
import Paper from '@mui/material/Paper';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Alert from '@mui/material/Alert';
import Typography from '@mui/material/Typography';
import Divider from '@mui/material/Divider';
import CircularProgress from '@mui/material/CircularProgress';
import { FormProvider } from 'react-hook-form';
import { Link as RouterLink } from 'react-router-dom';
import PageHeader from '@/shared/components/PageHeader';
import { useRegistrationForm } from '../hooks/useRegistrationForm';
import {
  IdentitySection,
  ContactSection,
  CredentialsSection,
  PreferencesSection,
} from '../components';

export default function RegistrationPage() {
  const { form, onSubmit, isSubmitting, serverErrors, addressValidation } =
    useRegistrationForm();

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <PageHeader
        title="Citizen Registration"
        subtitle="Create your account to access City of Annapolis services"
      />

      <Paper elevation={3} sx={{ p: { xs: 2, sm: 4 } }}>
        {serverErrors.general && (
          <Alert severity="error" sx={{ mb: 3 }}>
            {serverErrors.general}
          </Alert>
        )}

        {serverErrors.email && (
          <Alert severity="error" sx={{ mb: 3 }}>
            {serverErrors.email}
          </Alert>
        )}

        {serverErrors.address && (
          <Alert severity="warning" sx={{ mb: 3 }}>
            {serverErrors.address}
            {addressValidation?.suggestedAddress && (
              <Typography variant="body2" sx={{ mt: 1 }}>
                Suggested address: {addressValidation.suggestedAddress}
              </Typography>
            )}
          </Alert>
        )}

        <FormProvider {...form}>
          <Box
            component="form"
            noValidate
            onSubmit={form.handleSubmit(onSubmit)}
          >
            <IdentitySection />

            <Divider sx={{ my: 3 }} />

            <ContactSection />

            <Divider sx={{ my: 3 }} />

            <CredentialsSection />

            <Divider sx={{ my: 3 }} />

            <PreferencesSection />

            <Box sx={{ mt: 4, display: 'flex', justifyContent: 'center' }}>
              <Button
                type="submit"
                variant="contained"
                size="large"
                disabled={isSubmitting}
                sx={{ minWidth: 200 }}
              >
                {isSubmitting ? (
                  <>
                    <CircularProgress size={20} sx={{ mr: 1 }} color="inherit" />
                    Creating Account…
                  </>
                ) : (
                  'Create Account'
                )}
              </Button>
            </Box>
          </Box>
        </FormProvider>

        <Box sx={{ mt: 3, textAlign: 'center' }}>
          <Typography variant="body2" color="text.secondary">
            Already have an account?{' '}
            <Typography
              component={RouterLink}
              to="/login"
              variant="body2"
              color="primary"
              sx={{ textDecoration: 'none', '&:hover': { textDecoration: 'underline' } }}
            >
              Sign in
            </Typography>
          </Typography>
        </Box>
      </Paper>
    </Container>
  );
}
