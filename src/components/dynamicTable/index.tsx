import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";

type GridColumn = {
  label: string;
  dataIndex?: string[];
  render?: (value: any, record: any) => React.ReactNode;
};

interface DynamicTableProps<T = any> {
  data: T[];
  columns: GridColumn[];
  onRemove?: (item: T, index: number) => void;
  onEdit?: (item: T, index: number) => void;
  showDeleteIcon?: boolean;
  showEditIcon?: boolean;
}

export function DynamicTable<T>({
  data,
  columns,
  onRemove,
  onEdit,
  showDeleteIcon = false,
  showEditIcon = false,
}: DynamicTableProps<T>) {
  return (
    <TableContainer component={Paper} elevation={2}>
      <Table size="small">
        <TableHead>
          <TableRow>
            {columns.map((col, index) => (
              <TableCell key={index}>
                <strong>{col.label}</strong>
              </TableCell>
            ))}
            {(showEditIcon || showDeleteIcon) && <TableCell />}
          </TableRow>
        </TableHead>
        <TableBody>
          {data.map((item, rowIndex) => (
            <TableRow key={rowIndex}>
              {columns.map((col, colIndex) => {
                let value: any = item;

                // Calcula o valor pelo dataIndex, se houver
                if (col.dataIndex) {
                  for (const key of col.dataIndex) {
                    value = value?.[key];
                  }
                }

                // Se tiver render, usa ele
                const cellContent = col.render
                  ? col.render(value, item)
                  : value;

                return <TableCell key={colIndex}>{cellContent}</TableCell>;
              })}
              {(showEditIcon || showDeleteIcon) && (
                <TableCell>
                  {showEditIcon && (
                    <IconButton
                      onClick={() => onEdit?.(item, rowIndex)}
                      color="primary"
                      size="small"
                    >
                      <EditIcon fontSize="small" />
                    </IconButton>
                  )}
                  {showDeleteIcon && (
                    <IconButton
                      onClick={() => onRemove?.(item, rowIndex)}
                      color="error"
                      size="small"
                    >
                      <DeleteIcon fontSize="small" />
                    </IconButton>
                  )}
                </TableCell>
              )}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
