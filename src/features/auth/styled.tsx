import React from 'react';
import {
  Box,
  Paper,
  TextField,
  Button,
  FormControl,
  InputLabel,
  Input,
  InputAdornment,
  IconButton,
  Typography,
  useTheme,
} from '@mui/material';
import { Visibility, VisibilityOff } from '@mui/icons-material';

export const LoginBlock: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const theme = useTheme();
  return (
    <Paper
      elevation={0}
      sx={{
        bgcolor: theme.palette.grey[200],
        maxHeight: 400,
        maxWidth: 500,
        height: '100%',
        width: '100%',
        borderRadius: 0,
        margin: 'auto 5vw auto 10vw',
        padding: theme.spacing(5),
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
      }}
    >
      {children}
    </Paper>
  );
};

export const LoginTypography: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const theme = useTheme();
  return (
    <Typography
      sx={{
        color: theme.palette.text.primary,
        fontSize: 30,
        fontWeight: 500,
        width: '100%',
        fontFamily: theme.typography.fontFamily,
      }}
    >
      {children}
    </Typography>
  );
};

export const LogoTypography = () => {
  const theme = useTheme();
  return (
    <Box
      sx={{
        color: theme.palette.primary.main,
        fontSize: 40,
        width: 420,
        fontWeight: 500,
        fontFamily: theme.typography.fontFamily,
        mb: theme.spacing(1.25),
        textAlign: 'center',
      }}
    >
      Nome da Empresa
    </Box>
  );
};

export const SubLogoTypography = () => {
  const theme = useTheme();
  return (
    <Box
      sx={{
        color: theme.palette.primary.main,
        fontSize: 17,
        width: 420,
        fontWeight: 500,
        fontFamily: theme.typography.fontFamily,
        mb: theme.spacing(1.25),
        textAlign: 'center',
      }}
    >
      Subtítulo ou Slogan
    </Box>
  );
};

export const WelcomeTypography: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const theme = useTheme();
  return (
    <Box
      sx={{
        width: '100%',
        fontWeight: 500,
        fontFamily: theme.typography.fontFamily,
        mb: theme.spacing(1.25),
      }}
    >
      {children}
    </Box>
  );
};

export const LoginUser = TextField;

export const LoginPassword: React.FC<React.ComponentProps<typeof Input>> = (props) => {
  const [values, setValues] = React.useState({ password: '', showPassword: false });

  const handleChange =
    (prop: 'password') => (event: React.ChangeEvent<HTMLInputElement>) =>
      setValues({ ...values, [prop]: event.target.value });

  const toggleVisibility = () => setValues((prev) => ({ ...prev, showPassword: !prev.showPassword }));

  return (
    <FormControl>
      <InputLabel htmlFor="password">Senha</InputLabel>
      <Input
        {...props}
        id="password"
        type={values.showPassword ? 'text' : 'password'}
        value={values.password}
        onChange={handleChange('password')}
        endAdornment={
          <InputAdornment position="end">
            <IconButton onClick={toggleVisibility}>
              {values.showPassword ? <Visibility /> : <VisibilityOff />}
            </IconButton>
          </InputAdornment>
        }
      />
    </FormControl>
  );
};

export const LoginButton = Button;

export const LoginForm = (props: React.ComponentProps<'form'>) => (
  <Box component="form" {...props} sx={{ display: 'flex', flex: 1, flexDirection: 'column', width: '100%' }} />
);

export const LinksContainer = () => (
  <Box sx={{ height: 15, display: 'flex', justifyContent: 'space-between' }} />
);

export const LinksItens: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const theme = useTheme();
  return (
    <Box
      component="span"
      sx={{
        fontSize: 12,
        pt: theme.spacing(1.25),
        fontWeight: 500,
        fontFamily: theme.typography.fontFamily,
        '&:hover': {
          cursor: 'pointer',
        },
      }}
    >
      {children}
    </Box>
  );
};

export const LoginError: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const theme = useTheme();
  return (
    <Box
      sx={{
        fontFamily: theme.typography.fontFamily,
        color: theme.palette.error.main,
        alignSelf: 'center',
        pt: theme.spacing(1.25),
        fontSize: 12,
      }}
    >
      {children}
    </Box>
  );
};

export const LogoConteiner = (props: React.ComponentProps<'div'>) => (
  <Box {...props} sx={{ display: 'flex', flex: 1, width: '100%', justifyContent: 'space-between' }} />
);

export const Logo = (props: React.ComponentProps<'div'>) => (
  <Box
    {...props}
    sx={{
      display: 'flex',
      flex: 1,
      justifyContent: 'flex-end',
      alignContent: 'center',
      alignItems: 'center',
      img: {
        '@media (max-width: 500px)': {
          height: 55,
        },
      },
    }}
  />
);

export const Welcome = (props: React.ComponentProps<'div'>) => (
  <Box
    {...props}
    sx={{
      display: 'flex',
      flex: 1,
      flexDirection: 'column',
      width: '80%',
      justifyContent: 'center',
    }}
  />
);

export const DevModeContainer = () => (
  <Box sx={{ position: 'absolute', top: 0, color: '#fff', width: '100%' }} />
);

export const DevModeBar = () => (
  <Box sx={{ bgcolor: '#921f1f', height: 10, width: '100%' }} />
);

export const PopoverInnerContainer = (props: React.ComponentProps<'div'>) => (
  <Box
    {...props}
    sx={{
      height: 100,
      display: 'flex',
      flexDirection: 'column',
      p: 2,
      justifyContent: 'space-between',
    }}
  />
);