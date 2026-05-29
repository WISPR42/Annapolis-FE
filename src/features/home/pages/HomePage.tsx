import { Link as RouterLink } from 'react-router-dom';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid2';
import Link from '@mui/material/Link';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import BuildOutlined from '@mui/icons-material/BuildOutlined';
import DescriptionOutlined from '@mui/icons-material/DescriptionOutlined';
import MapOutlined from '@mui/icons-material/MapOutlined';
import NotificationsOutlined from '@mui/icons-material/NotificationsOutlined';
import PaymentOutlined from '@mui/icons-material/PaymentOutlined';
import PersonOutlined from '@mui/icons-material/PersonOutlined';

interface ServiceCard {
  title: string;
  description: string;
  icon: typeof BuildOutlined;
  href: string;
}

const services: ServiceCard[] = [
  {
    title: 'Service Requests',
    description: 'Submit and track city service requests',
    icon: BuildOutlined,
    href: '/services/requests',
  },
  {
    title: 'Permits & Licenses',
    description: 'Apply for permits and licenses online',
    icon: DescriptionOutlined,
    href: '/services/permits',
  },
  {
    title: 'Payments',
    description: 'Make payments for city services',
    icon: PaymentOutlined,
    href: '/services/payments',
  },
  {
    title: 'GIS & Maps',
    description: 'Explore city maps and parcel information',
    icon: MapOutlined,
    href: '/services/maps',
  },
  {
    title: 'Notifications',
    description: 'Stay updated with city notifications',
    icon: NotificationsOutlined,
    href: '/notifications',
  },
  {
    title: 'My Account',
    description: 'Manage your account and preferences',
    icon: PersonOutlined,
    href: '/account',
  },
];

const quickLinks = [
  { label: 'New to the platform? Register here', href: '/register' },
  { label: 'Need help? Contact us', href: '/contact' },
  { label: 'View city announcements', href: '/announcements' },
];

const footerLinks = [
  { label: 'Privacy Policy', href: '/privacy' },
  { label: 'Terms of Service', href: '/terms' },
  { label: 'Accessibility', href: '/accessibility' },
  { label: 'Contact Us', href: '/contact' },
];

export default function HomePage() {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      {/* Hero Section */}
      <Box
        component="section"
        aria-label="Welcome banner"
        sx={{
          background: (theme) =>
            `linear-gradient(135deg, ${theme.palette.primary.dark} 0%, ${theme.palette.primary.main} 50%, ${theme.palette.primary.light} 100%)`,
          color: 'primary.contrastText',
          py: { xs: 8, md: 12 },
          textAlign: 'center',
        }}
      >
        <Container maxWidth="lg">
          <Typography
            variant="h2"
            component="h1"
            sx={{
              fontWeight: 700,
              mb: 2,
              fontSize: { xs: '2rem', sm: '2.5rem', md: '3rem' },
            }}
          >
            Welcome to the City of Annapolis
          </Typography>
          <Typography
            variant="h5"
            component="p"
            sx={{
              mb: 4,
              opacity: 0.9,
              fontSize: { xs: '1.1rem', sm: '1.25rem', md: '1.5rem' },
              maxWidth: 640,
              mx: 'auto',
            }}
          >
            Your unified digital platform for city services
          </Typography>
          <Box
            sx={{
              display: 'flex',
              gap: 2,
              justifyContent: 'center',
              flexWrap: 'wrap',
            }}
          >
            <Button
              component={RouterLink}
              to="/register"
              variant="contained"
              size="large"
              sx={{
                bgcolor: 'common.white',
                color: 'primary.main',
                fontWeight: 600,
                px: 4,
                py: 1.5,
                '&:hover': {
                  bgcolor: 'grey.100',
                },
              }}
            >
              Register Now
            </Button>
            <Button
              component={RouterLink}
              to="/login"
              variant="outlined"
              size="large"
              sx={{
                borderColor: 'common.white',
                color: 'common.white',
                fontWeight: 600,
                px: 4,
                py: 1.5,
                '&:hover': {
                  borderColor: 'common.white',
                  bgcolor: 'rgba(255, 255, 255, 0.1)',
                },
              }}
            >
              Sign In
            </Button>
          </Box>
        </Container>
      </Box>

      {/* Services Overview Section */}
      <Box
        component="section"
        aria-label="City services"
        sx={{ py: { xs: 6, md: 8 }, bgcolor: 'background.default', flexGrow: 1 }}
      >
        <Container maxWidth="lg">
          <Typography
            variant="h4"
            component="h2"
            sx={{
              fontWeight: 600,
              textAlign: 'center',
              mb: 1,
            }}
          >
            City Services
          </Typography>
          <Typography
            variant="body1"
            color="text.secondary"
            sx={{ textAlign: 'center', mb: 5, maxWidth: 600, mx: 'auto' }}
          >
            Access the services you need — all in one place
          </Typography>

          <Grid container spacing={3}>
            {services.map((service) => {
              const IconComponent = service.icon;
              return (
                <Grid key={service.title} size={{ xs: 12, sm: 6, md: 4 }}>
                  <Card
                    sx={{
                      height: '100%',
                      display: 'flex',
                      flexDirection: 'column',
                      transition: 'box-shadow 0.2s ease-in-out, transform 0.2s ease-in-out',
                      '&:hover': {
                        boxShadow: 6,
                        transform: 'translateY(-2px)',
                      },
                    }}
                  >
                    <CardContent sx={{ flexGrow: 1, textAlign: 'center', pt: 4 }}>
                      <IconComponent
                        sx={{
                          fontSize: 48,
                          color: 'primary.main',
                          mb: 2,
                        }}
                        aria-hidden="true"
                      />
                      <Typography
                        variant="h6"
                        component="h3"
                        sx={{ fontWeight: 600, mb: 1 }}
                      >
                        {service.title}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {service.description}
                      </Typography>
                    </CardContent>
                    <CardActions sx={{ justifyContent: 'center', pb: 2 }}>
                      <Button
                        component={RouterLink}
                        to={service.href}
                        size="small"
                        aria-label={`Learn more about ${service.title}`}
                      >
                        Learn More
                      </Button>
                    </CardActions>
                  </Card>
                </Grid>
              );
            })}
          </Grid>
        </Container>
      </Box>

      {/* Quick Links Section */}
      <Box
        component="section"
        aria-label="Quick links"
        sx={{ py: { xs: 4, md: 6 }, bgcolor: 'grey.50' }}
      >
        <Container maxWidth="lg">
          <Paper
            elevation={0}
            sx={{
              p: { xs: 3, md: 4 },
              textAlign: 'center',
              bgcolor: 'transparent',
            }}
          >
            <Typography
              variant="h5"
              component="h2"
              sx={{ fontWeight: 600, mb: 3 }}
            >
              Quick Links
            </Typography>
            <Box
              component="nav"
              aria-label="Quick links navigation"
              sx={{
                display: 'flex',
                flexDirection: { xs: 'column', sm: 'row' },
                justifyContent: 'center',
                alignItems: 'center',
                gap: { xs: 1.5, sm: 3 },
              }}
            >
              {quickLinks.map((link) => (
                <Link
                  key={link.href}
                  component={RouterLink}
                  to={link.href}
                  underline="hover"
                  sx={{ fontSize: '1rem' }}
                >
                  {link.label}
                </Link>
              ))}
            </Box>
          </Paper>
        </Container>
      </Box>

      {/* Footer Section */}
      <Box
        component="footer"
        sx={{
          py: 4,
          bgcolor: 'grey.900',
          color: 'grey.300',
        }}
      >
        <Container maxWidth="lg">
          <Box
            sx={{
              display: 'flex',
              flexDirection: { xs: 'column', sm: 'row' },
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: 2,
            }}
          >
            <Typography variant="body2">
              &copy; {new Date().getFullYear()} City of Annapolis. All rights reserved.
            </Typography>
            <Box
              component="nav"
              aria-label="Footer navigation"
              sx={{
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'center',
                gap: { xs: 1.5, sm: 3 },
              }}
            >
              {footerLinks.map((link) => (
                <Link
                  key={link.href}
                  component={RouterLink}
                  to={link.href}
                  underline="hover"
                  sx={{ color: 'grey.400', fontSize: '0.875rem' }}
                >
                  {link.label}
                </Link>
              ))}
            </Box>
          </Box>
        </Container>
      </Box>
    </Box>
  );
}
