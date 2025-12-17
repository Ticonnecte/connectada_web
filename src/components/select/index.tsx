import React, { ReactNode } from 'react';
import { CircularProgress } from '@mui/material';
import Select, { SelectChangeEvent } from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import InputLabel from '@mui/material/InputLabel';
import { v4 as uuidv4 } from 'uuid';
import FormControl from '@mui/material/FormControl';
import LabelError from '../labelError';
import { SelectContainer } from './styled';
import { LoadingContainer } from '../boardPanel/styled';

interface SelectProps {
  data: { id: number; description: string }[];
  maxWidth?: string;
  minWidth?: string;
  width?: string;
  label?: string;
  inputRef?: React.Ref<HTMLInputElement>;
  errorMessage?: string;
  padding?: string;
  marginBottom?: string;
  loading?: boolean;
  backgroundColor?: string;
  emptyLabel?: string;
  value?: '' | any
  onChange: (event: SelectChangeEvent, child?: ReactNode | undefined) => void
  disabled?: boolean;
}

const SelectComponent: React.FC<SelectProps> = (props) => {
  const {
    data,
    maxWidth,
    minWidth,
    width,
    label,
    inputRef,
    errorMessage,
    padding,
    marginBottom,
    loading = false,
    backgroundColor,
  } = props;

  const selectId = uuidv4();

  const preparedData = !data || !data.length
    ? [
        {
          id: -1,
          description: props.emptyLabel ?? 'Nenhuma informação encontrada',
        },
      ]
    : data;

  return (
    <SelectContainer style={{ padding }}>
      {loading && (
        <LoadingContainer>
          <CircularProgress color="inherit" size={25} />
        </LoadingContainer>
      )}
      {!loading && (
        <>
          <FormControl style={{ display: 'flex' }}>
            <InputLabel id={selectId}>{label}</InputLabel>
            <Select
              inputRef={inputRef}
              labelId={selectId}
              label={label}
              style={{
                maxWidth,
                minWidth,
                width,
                marginBottom,
                backgroundColor,
              }}
              value={props.value ?? ''}
              onChange={props.onChange}
              disabled={props.disabled}
            >
              {preparedData.map((m) => (
                <MenuItem key={m.id} value={m.id}>
                  {m.description}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
          <LabelError message={errorMessage} />
        </>
      )}
    </SelectContainer>
  );
};

export default SelectComponent;
