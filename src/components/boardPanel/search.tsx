import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Box, InputBase, IconButton, Button, useTheme } from '@mui/material';
import { Clear as ClearIcon, Search as SearchIcon } from '@mui/icons-material';

interface PvSearchProps {
  value?: string;
  onChange?: (value: string) => void;
  onSearch?: (value?: string) => void;
  placeholder?: string;
}

export const Search: React.FC<PvSearchProps> = ({ value: initialValue = '', onChange, onSearch, placeholder }) => {
  const [value, setValue] = useState(initialValue);
  const lastValue = useRef({ value: '' }).current;
  const theme = useTheme();

  const handleKeyPress = useCallback(
    (event: React.KeyboardEvent<HTMLInputElement>) => {
      if (event.key === 'Enter') {
        onSearch?.(value);
      }
    },
    [onSearch, value]
  );

  useEffect(() => {
    lastValue.value = value;
  }, [value]);

  return (
    <Box
      sx={{
        borderBottom: `1px solid ${theme.palette.divider}`,
        height: 32,
        borderRadius: 1,
        display: 'flex',
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        bgcolor: 'common.white',
        px: 1,
        gap: 1,
      }}
    >
      <InputBase
        value={value}
        onChange={(e) => {
          setValue(e.target.value);
          onChange?.(e.target.value);
        }}
        onKeyPress={handleKeyPress}
        placeholder={placeholder}
        sx={{
          flex: 1,
          color: 'text.primary',
          fontSize: 17,
          ml: { xs: 1, sm: 5 },
          '&:focus': {
            outline: 'none',
          },
        }}
      />

      <IconButton
        onClick={() => {
          setValue('');
          onSearch?.(undefined);
        }}
        sx={{
          color: 'text.secondary',
          opacity: value ? 1 : 0,
          transition: 'opacity 0.5s',
          pr: 1.25,
        }}
      >
        <ClearIcon />
      </IconButton>

      <Button
        variant="contained"
        onClick={() => onSearch?.(value)}
        disableElevation
        sx={{
          height: '100%',
          width: 150,
          backgroundColor: 'primary.dark',
          color: 'common.white',
          fontSize: '1rem',
          letterSpacing: '0.7px',
          borderBottom: '1px solid rgba(0,0,0,0.82)',
          borderRadius: 0,
          py: 0,
          '& svg': {
            fontSize: 18,
            mb: 0.25,
            mr: 0.75,
          },
          '&:hover': {
            backgroundColor: '#297DBC',
          },
          '&:focus': {
            outline: 'none',
          },
          '&:active': {
            borderBottom: '0 solid black',
            pb: 0,
          },
        }}
      >
        <SearchIcon />
        Filtrar
      </Button>
    </Box>
  );
};