import {
  Paper,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow
} from "@mui/material"
import { useTheme } from "@mui/material/styles"
import { styled } from "@mui/system";
import PopConfirm from "../popConfirm/index";
import React, { useState } from "react";
import { getFormatedVal, getVal } from "../../util/functions";
import {
  Empty,
  GridRemoveIconCell,
  GridTableCell,
  GridTableRow,
  GridTableCellFixed,
  GridTableContainer,
  GridContainer,
  GridTableCellLine2,
} from "./styled";
import { GridboardProps } from "./types";
import { DragIndicator } from "@mui/icons-material";

const StyledTable = styled(Table)`
  border-collapse: separate;
`;

const Gridboard: React.FC<GridboardProps> = (props) => {
  const {
    data,
    columns,
    paddingLeft,
    paddingRight,
    size,
    showRemove,
    fieldNameShowToRemove,
    customAction,
    onDoubleClickEdit,
    showCustomIcon,
    CustomIcon,
    custonOnClick,
    onItemDrop = undefined,
    onRemove,
    topEmphasis = undefined
  } = props;

  const theme = useTheme()
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
  const [popConfirmContent, setPopConfirmContent] = useState<string | null>(
    null
  );
  const [popConfirmOK, setPopConfirmOK] = useState<(() => void) | undefined>();
  const [popConfirmCancel, setPopConfirmCancel] = useState<
    (() => void) | undefined
  >();

  const getPopConfirmOkFunction = (id: any, item: any) => {
    return () => {
      if (onRemove) onRemove(id, item);
      setAnchorEl(null);
    };
  };

  const getPopConfirmCancelFunction = () => {
    return () => {
      setAnchorEl(null);
    };
  };

  return (
    <GridContainer
      paddingLeft={paddingLeft !== undefined ? `${paddingLeft}px` : undefined}
      paddingRight={paddingRight !== undefined ? `${paddingRight}px` : undefined}
    >
      <PopConfirm
        anchorEl={anchorEl}
        content={popConfirmContent}
        onOk={popConfirmOK}
        onCancel={popConfirmCancel}
        onBlur={() => {
          setAnchorEl(null);
        }}
      />
      <Paper>
        <GridTableContainer>
          <StyledTable size={size} aria-label="simple table">
            <TableHead>
              <TableRow>
              {onItemDrop && 
                <TableCell
                  key={-1}
                />              
              }
              {columns.map((item, colIdx) => (
                <TableCell
                  style={{ minWidth: item.minWidth, width: item.width }}
                  key={colIdx}
                >
                  <strong>
                    {item.label + (item.labelLine2 ? "/" + item.labelLine2 : "")}
                  </strong>
                </TableCell>
              ))}
              <GridTableCellFixed key={99}></GridTableCellFixed>
            </TableRow>
          </TableHead>

          <TableBody>
            {!data?.length && (
              <GridTableRow>
                <GridTableCell colSpan={columns.length + 1}>
                  <Empty />
                </GridTableCell>
              </GridTableRow>
            )}
            {data?.map((item, dataIdx) => (
              <GridTableRow key={dataIdx}>
                {onItemDrop && 
                  <GridTableCell
                    key={-1}
                    align="left"
                    title="Segure e arraste"
                    draggable
                    onDragStart={(event) => {
                      event.dataTransfer.setData('item', JSON.stringify(item))
                      event.dataTransfer.setData('startIndex', dataIdx.toString())
                    }}
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={(e) => {
                      e.preventDefault()
                      if (onItemDrop) {
                        const startIndex = parseInt(e.dataTransfer.getData('startIndex'))
                        const endIndex = dataIdx
                        const droppedItem = JSON.parse(e.dataTransfer.getData('item'))
                        onItemDrop(startIndex, endIndex, droppedItem)
                      }
                    }}
                    style={{
                      width: '25px',
                      //height: '40px',
                      backgroundColor: theme.palette.primary.dark,          // Atualizado
                      textAlign: 'center',
                      justifyContent: 'center',
                      alignItems: 'center',
                      //lineHeight: '50px',
                      cursor: 'grab',
                    }}
                  >
                    <DragIndicator style={{ color: theme.palette.grey[300] }} /> {/* Atualizado */}
                  </GridTableCell>
                }
                {columns?.map((col, colIdx) => (
                  <GridTableCell
                    key={colIdx}
                    align="left"
                    title={
                      col.title
                        ? col.title(item)
                        : col?.label
                        ? `${col?.label}: ${getFormatedVal(
                            getVal(item, col.dataIndex),
                            col.type
                          )}`
                        : ""
                    }
                    onDoubleClick={() => {
                      if (onDoubleClickEdit)
                        onDoubleClickEdit(item.id ?? item.key, item);
                    }}
                    style={{
                      backgroundColor: (topEmphasis ?? -1) > dataIdx ? theme.palette.primary.light : "inherit"
                    }}
                  >
                    {col.render ? (
                      col.render(item, dataIdx)
                    ) : (
                      <>
                        {col.icon && <>{col.icon}</>}
                        {getFormatedVal(
                          getVal(item, col.dataIndex),
                          col.type,
                          col?.options
                        )}
                        {col.dataIndexLine2 && (
                          <>
                            <br />
                            <GridTableCellLine2
                              color={col.line2color}
                              title={
                                col.titleLine2
                                  ? col.titleLine2(item)
                                  : `${col.labelLine2}: ${getFormatedVal(
                                      getVal(item, col.dataIndexLine2),
                                      col.type2,
                                      col?.options2
                                    )}`
                              }
                            >
                              {col.iconLine2 && <>{col.iconLine2}</>}
                              {getFormatedVal(
                                getVal(item, col.dataIndexLine2),
                                col.type2
                              )}
                            </GridTableCellLine2>
                          </>
                        )}
                      </>
                    )}
                  </GridTableCell>
                ))}
                {customAction && customAction.length > 0 && (
                  <GridTableCellFixed key={98} align="left">
                    {(customAction ?? []).map((elem, index) => (
                      <React.Fragment key={index}>
                        {elem(item, dataIdx)}
                      </React.Fragment>
                    ))}
                  </GridTableCellFixed>
                )}
                {(showRemove ||
                  (fieldNameShowToRemove !== undefined &&
                    !!item[fieldNameShowToRemove])) && (
                  <GridTableCellFixed key={99} align="left"
                    style={{
                      backgroundColor: (topEmphasis ?? -1) > dataIdx ? theme.palette.primary.light : "inherit"
                    }}
                  >
                    <GridRemoveIconCell
                      onClick={(event: {
                        currentTarget: React.SetStateAction<HTMLElement | null>;
                      }) => {
                        setPopConfirmContent("Tem certeza que deseja excluir?");
                        setAnchorEl(event.currentTarget);
                        setPopConfirmOK(() =>
                          getPopConfirmOkFunction(item?.id, item)
                        );
                        setPopConfirmCancel(() =>
                          getPopConfirmCancelFunction()
                        );
                      }}
                    />
                  </GridTableCellFixed>
                )}
                {showCustomIcon && CustomIcon != undefined && (
                  <GridTableCellFixed key={100} align="left">
                    <CustomIcon
                      style={{ cursor: "pointer" }}
                      onClick={() => {
                        if (custonOnClick) custonOnClick(item);
                      }}
                    />
                  </GridTableCellFixed>
                )}
              </GridTableRow>
            ))}
          </TableBody>
        </StyledTable>
        </GridTableContainer>
      </Paper>
    </GridContainer>
  );
}

export default Gridboard;
