/* eslint-disable react-hooks/exhaustive-deps */
import React, {
  useCallback,
  useEffect,
  useMemo,
  //useRef,
  useState,
} from "react";
// import styled, { css } from "styled-components";
import { styled } from "@mui/material/styles";

import {
  ChevronLeft,
  ChevronRight,
  //Clear,
  DeleteOutline,
  FindInPage,
  GetApp,
  //Search as SearchIcon,
} from "@mui/icons-material";
import {
  Box,
  Chip,
  //PaperTypeMap,
  SelectChangeEvent,
  TableCell,
  TableContainer,
  TableRow,
} from "@mui/material";
import { Popover } from "antd";
import Select from "../select";
//import { OverridableComponent } from "@mui/material/OverridableComponent";
import { TipoPaginacaoEnum } from "../../model/pi/search";

// interface GridContainerProps {
//   children?: React.ReactNode[];
//   paddingLeft?: number;
//   paddingRight?: number;
// }

// interface GridTableContainerProps {
//   children?: React.ReactNode;
//   component: OverridableComponent<PaperTypeMap>;
// }

export const Container = styled("div")`
  width: 100%;
`;

export const StyledErrosContent = styled("div")(({ theme }) => ({
  position: "relative",
  opacity: 0.9,
  color: theme.palette.common.white,
  backgroundColor: theme.palette.error.dark,
  paddingLeft: "10px",
  padding: "3px",
  maxWidth: "309px",
  letterSpacing: "0.7px",
  marginBottom: "3px",
  marginTop: "10px",
  borderRadius: "3px",
  "@media only screen and (max-width: 450px)": {
    fontSize: "12px",
  },
}));

export const SearchContainer = styled("div")(({ theme }) => ({
  backgroundColor: theme.palette.common.white,
}));

export const OrderContainer = styled("div")(({ theme }) => ({
  backgroundColor: theme.palette.common.white,
  display: "flex",
  flexWrap: "wrap",
}));

export const OrderItem = styled("div", {
  shouldForwardProp: (prop) => prop !== "current",
})<{ current: boolean }>(({ theme, current }) => ({
  backgroundColor: theme.palette.common.white,
  cursor: "pointer",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  margin: "0px 5px",
  ...(current && {
    borderBottom: `1px solid ${theme.palette.primary.dark}`,
  }),
}));

export const ListContainer = styled("div")(({ theme }) => ({
  minHeight: "calc(100% - 100px)",
  paddingBottom: 25,
  marginBottom: 25,
  borderRadius: 3,
  backgroundColor: theme.palette.common.white,
  "@media only screen and (max-width: 600px)": {
    "& .MuiGrid-container": {
      justifyContent: "center",
    },
  },
}));

interface PvPageTitleProps {
  filter: any;
  totalCount: number;
  listCount: number;
  onSearch: (filter: any) => void;
  title: string;
  className?: string;
  color?: string;
  noMedia?: boolean;
  hidePagination?: boolean;
}

const PvPageTitle: React.FC<PvPageTitleProps> = (props) => {
  const MAX_CHIPS = 5;

  const [pages, setPages] = useState<string[]>([]);
  const [pageSize, setPageSize] = useState<number>(props.filter?.pageSize);
  const pagesCount: number = useMemo(() => {
    return Math.ceil(
      (props?.totalCount ? props.totalCount : 0) / props.filter?.pageSize
    );
  }, [props.filter?.pageSize, props.totalCount]);

  const listedPagesCount: number = useMemo(() => {
    return props.listCount / props.filter?.pageSize;
  }, [props.filter?.pageSize, props.listCount]);

  const showLegendaPorPagina: boolean = useMemo(() => {
    return (
      !!props.listCount &&
      props.filter?.tipoPaginacao === TipoPaginacaoEnum.PorPagina
    );
  }, [props.filter?.tipoPaginacao, props.listCount]);

  const showLegendaCumulativa: boolean = useMemo(() => {
    return (
      !!props.listCount &&
      props.filter?.tipoPaginacao === TipoPaginacaoEnum.Cumulativo
    );
  }, [props.filter?.tipoPaginacao, props.listCount]);

  useEffect(() => {
    if (props.filter?.pageSize) {
      setPageSize(props.filter?.pageSize);
    }
  }, [props.filter?.pageSize]);

  useEffect(() => {
    if (
      pagesCount &&
      props.filter?.page &&
      pages.indexOf(props.filter?.page) < 0
    ) {
      let newPages: string[] = [];
      let inicioDoMeio: number = pagesCount;
      let fimDoMeio: number = 1;
      if (props.filter?.page >= MAX_CHIPS) {
        newPages = ["<"];
        inicioDoMeio = props.filter?.page - MAX_CHIPS + 3;
        if (props.filter?.page === pagesCount) {
          inicioDoMeio--;
        }
      } else {
        newPages = ["1"];
        if (pagesCount > 1) {
          inicioDoMeio = 2;
        }
      }
      fimDoMeio = inicioDoMeio;
      while (
        fimDoMeio < pagesCount &&
        inicioDoMeio + MAX_CHIPS - 2 > fimDoMeio
      ) {
        newPages.push((fimDoMeio++).toString());
      }

      if (fimDoMeio === pagesCount && fimDoMeio !== 1) {
        newPages.push(fimDoMeio.toString());
      } else if (fimDoMeio < pagesCount) {
        newPages.push(">");
      }
      setPages(newPages);
    }
  }, [pagesCount, props.filter]);

  const clickHandle = (
    event: React.MouseEvent<HTMLDivElement, MouseEvent>,
    page: any
  ) => {
    event.preventDefault();
    if (page === props.filter?.page) {
      return;
    }
    if (Number.parseInt(page)) {
      let filter = {
        ...props.filter,
        tipoPaginacao: TipoPaginacaoEnum.PorPagina,
        page: page,
      };
      props.onSearch(filter);
    } else {
      if (page === "<") {
        page = Number.parseInt(pages[1]) - 1;
      }
      if (page === ">" && MAX_CHIPS > 2) {
        page = pages[MAX_CHIPS - 2] + 1;
      }
      let filter = {
        ...props.filter,
        tipoPaginacao: TipoPaginacaoEnum.PorPagina,
        pageNumber: page,
        page: page,
      };
      props.onSearch(filter);
    }
  };

  const pageSizeHandle = (pageSize: number) => {
    let page = props.filter?.page;
    if (!page) {
      page = props.filter?.pageNumber;
    }
    page = Math.trunc((props.filter?.pageSize * page) / pageSize);
    let filter = {
      ...props.filter,
      tipoPaginacao: TipoPaginacaoEnum.PorPagina,
      pageSize: pageSize,
      pageNumber: page,
      page: page,
    };
    props.onSearch(filter);
  };

  return (
    <div className={props.className}>
      <span className="ltTitle">{props.title}</span>
      {(props.totalCount > 0 || props.listCount > 0) && pages.length > 0 && (
        <span className="ltCount" key={pages.length}>
          {!props.hidePagination &&
            pages.map((page, idx) => (
              <Chip
                style={{ marginTop: 2 }}
                key={idx}
                title={page}
                label={page}
                onClick={(event) => clickHandle(event, page)}
                color={
                  page === props.filter?.page
                    ? "primary"
                    : page + listedPagesCount > props.filter?.page &&
                      page < props.filter?.page
                    ? "secondary"
                    : "default"
                }
              />
            ))}
          {!props.hidePagination && (
            <Select
              label=" "
              //style={{ marginTop: -1 }}
              value={pageSize}
              onChange={(event: SelectChangeEvent) =>
                pageSizeHandle(Number.parseInt(event.target.value))
              }
              width="60px"
              data={[
                { id: 2, description: "2" },
                { id: 5, description: "5" },
                { id: 10, description: "10" },
                { id: 15, description: "15" },
                { id: 25, description: "25" },
                { id: 50, description: "50" },
                { id: 100, description: "100" },
              ]}
            />
          )}
        </span>
      )}
      {showLegendaPorPagina && !props.hidePagination && (
        <span className="ltCount">
          {props.filter?.page >= 0
            ? `${(props.filter?.page - 1) * props.filter?.pageSize + 1} a ${
                (props.filter?.page - 1) * props.filter?.pageSize +
                props.listCount
              }, de ${props.totalCount}`
            : ""}
        </span>
      )}
      {showLegendaCumulativa && !props.hidePagination && (
        <span className="ltCount">
          {`${props.listCount} de ${props.totalCount}`}
        </span>
      )}
    </div>
  );
};

const PvSubTitle: React.FC<any> = (props) => {
  return (
    <div className={props.className}>
      {!!props.beforeIcon && props.beforeIcon}
      <span>{props.title}</span>
    </div>
  );
};

// PageTitle convertido (com base em PvPageTitle)
export const PageTitle = styled(PvPageTitle, {
  shouldForwardProp: (prop) => prop !== "color" && prop !== "noMedia",
})<{
  color?: string;
  noMedia?: boolean;
}>(({ theme, color, noMedia }) => ({
  marginTop: 15,
  height: 40,
  marginLeft: 15,
  marginRight: 15,
  paddingLeft: 15,
  paddingRight: 15,
  borderBottom: `1px solid ${theme.palette.grey[300]}`,
  display: "flex",
  flexDirection: "row",
  justifyContent: "space-between",
  fontWeight: 500,
  fontSize: 21,
  color: color ?? "rgba(0, 0, 0, 0.82)",
  "& .ltTitle": {
    display: "flex",
    flex: 1,
    justifyContent: "flex-start",
    height: "100%",
    alignItems: "center",
    whiteSpace: "nowrap",
  },
  "& .ltCount": {
    fontSize: 12,
    alignSelf: "center",
    textAlign: "end",
    display: "flex",
    flex: 1,
    justifyContent: "flex-end",
    height: "100%",
    alignItems: "center",
  },
  ...(noMedia === false && {
    "@media only screen and (max-width: 450px)": {
      paddingLeft: 0,
      "& .ltTitle": {
        fontSize: 13,
        whiteSpace: "nowrap",
        fontWeight: 600,
      },
    },
  }),
}));

// PvSubTitle permanece igual (componente funcional)

// PageSubTitle convertido
const propExclusions = [
  "marginTop",
  "marginLeft",
  "paddingLeft",
  "paddingTop",
  "upperTitle",
  "fontSize",
  "color",
  "noMedia",
  "borderTop",
] as readonly string[];

export const PageSubTitle = styled(PvSubTitle, {
  shouldForwardProp: (prop) => !propExclusions.includes(prop as string),
})<{
  marginTop?: string;
  marginLeft?: string;
  paddingLeft?: string;
  paddingTop?: string;
  upperTitle?: boolean;
  fontSize?: string;
  color?: string;
  noMedia?: boolean;
  borderTop?: boolean;
}>(({ theme, ...props }) => ({
  marginTop: props.marginTop ?? "15px",
  marginLeft: props.marginLeft ?? "15px",
  marginRight: "15px",
  paddingLeft: props.paddingLeft ?? "15px",
  paddingTop: props.paddingTop,
  paddingRight: "15px",
  display: "flex",
  flex: 1,
  flexDirection: "row",
  alignItems: "center",
  borderTop: props.borderTop
    ? `1px solid ${theme.palette.grey[300]}`
    : undefined,
  textTransform: props.upperTitle ? "uppercase" : undefined,
  fontWeight: 600,
  fontSize: props.fontSize ?? "15px",
  letterSpacing: "0.7px",
  color: props.color ?? theme.palette.primary.main,
  ...(props.noMedia === false && {
    "@media only screen and (max-width: 450px)": {
      fontSize: "15px",
    },
  }),
}));

// CardContainer convertido usando Box
export const CardContainer = styled(Box)(() => ({
  display: "flex",
  flex: 1,
  padding: "10px 25px",
}));

interface PvCardProps {
  groups?: any[];
  item?: any;
  title: string;
  subTitle: string;
  fields: any[];
  width: number | string | undefined;
  id: any;
  showDownload: boolean;
  showRemove: boolean;
  className?: string;
  setPopConfirmContent: (content: string) => void;
  setAnchorEl: (el: any) => void;
  setPopConfirmOK: (okFunction: () => void) => void;
  setPopConfirmCancel: (cancelFunction: () => void) => void;
  getPopConfirmCancelFunction: () => void;
  getPopConfirmOkFunction: (id: any, obj: any) => void;
  onDoubleClickEdit?: (id: any, item: any) => void;
  onDownload?: (id: any) => void;
  titleHoverContent?: React.ReactNode;
}

const PvCard: React.FC<PvCardProps> = (props) => {
  const {
    groups,
    item,
    className,
    setPopConfirmContent,
    setAnchorEl,
    setPopConfirmOK,
    setPopConfirmCancel,
    getPopConfirmCancelFunction,
    getPopConfirmOkFunction,
    onDoubleClickEdit,
    onDownload,
    titleHoverContent,
  } = props;

  const [current, setCurrent] = useState(0);

  const groupCount = useMemo(() => {
    return groups?.length ?? 0;
  }, [groups]);

  useEffect(() => {
    if (groups?.length === current) setCurrent((old) => old - 1);
  }, [groups, current]);

  const next = useCallback(() => {
    if (current + 1 === groupCount) setCurrent(0);
    else setCurrent((old) => old + 1);
  }, [current, groupCount]);

  const previous = useCallback(() => {
    if (current === 0) setCurrent(groupCount - 1);
    else setCurrent((old) => old - 1);
  }, [current, groupCount]);

  const content = useCallback(
    (props: any, { i, className, isGroup, showRemove, showDownload }: any) => {
      const onRemove = (
        event: React.MouseEvent<HTMLDivElement, MouseEvent>,
        obj: any
      ) => {
        setPopConfirmContent("Tem certeza que deseja excluir?");
        setAnchorEl(event.currentTarget);
        setPopConfirmOK(() => getPopConfirmOkFunction(obj.id, obj));
        setPopConfirmCancel(() => getPopConfirmCancelFunction());
      };

      const onDownloadHandler = (obj: any) => {
        if (onDownload) onDownload(obj.id);
      };

      return (
        current === i && (
          <div key={i} className={className}>
            <div
              className="ccHeader"
              title={titleHoverContent ? undefined : props.title}
            >
              {/*TODO TITLES DO CARD*/}
              {titleHoverContent ? (
                <Popover
                  overlayStyle={{ maxWidth: 500 }}
                  placement="bottomLeft"
                  title={props.title}
                  content={titleHoverContent}
                  getPopupContainer={(e) => e}
                >
                  <span className="ccTitleCard"> {props.title}</span>
                </Popover>
              ) : (
                <span className="ccTitleCard"> {props.title}</span>
              )}
              <span className="ccSubTitleCard">{props.subTitle}</span>
              {isGroup && (
                <div className="ccGroup">
                  <ChevronLeft onClick={previous} />
                  {current + 1}/{groupCount}
                  <ChevronRight onClick={next} />
                </div>
              )}
            </div>
            <div
              className="ccBody"
              onDoubleClick={() => {
                if (onDoubleClickEdit) {
                  onDoubleClickEdit(props.id, item);
                }
              }}
            >
              {props?.fields?.map((m: any, i: number) => {
                if (m.hide) return null;
                return (
                  <div key={i} className="ccBodyLine">
                    {(m.label === "VALOR" ||
                      m.label === "SALDO" ||
                      m.showLabel) && (
                      <label className="ccLabel">{m.label}: </label>
                    )}
                    {!!m.render ? (
                      <p className="ccValue" style={{ color: m.color }}>
                        {m.render(m.value)}{" "}
                      </p>
                    ) : (
                      <p className="ccValue" style={{ color: m.color }}>
                        {" "}
                        {m.value}{" "}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
            {showDownload && (
              <div className="ccDown">
                <GetApp
                  className="ccDownIcon"
                  onClick={() => onDownloadHandler(props)}
                />
              </div>
            )}
            {showRemove && (
              <div className="ccTrash" onClick={(e) => onRemove(e, props)}>
                <DeleteOutline
                  className="ccTrashIcon"
                  //onClick={(e) => onRemove(e, props)}
                />
              </div>
            )}
          </div>
        )
      );
    },
    [
      current,
      groupCount,
      next,
      onDoubleClickEdit,
      previous,
      titleHoverContent,
      getPopConfirmCancelFunction,
      getPopConfirmOkFunction,
      onDownload,
      setAnchorEl,
      setPopConfirmCancel,
      setPopConfirmContent,
      setPopConfirmOK,
      item,
    ]
  );

  return (
    <>
      {groups
        ? groups.map((m, i) =>
            content(m, { i, className, isGroup: true, ...props })
          )
        : content(props, { i: 0, className, isGroup: false, ...props })}
    </>
  );
};

// LoadingContainer
export const LoadingContainer = styled(Box)(({ theme }) => ({
  color: theme.palette.primary.dark, // primaryFont
  justifyContent: "center",
  display: "flex",
  width: "100%",
}));

// NoMoreContainer
export const NoMoreContainer = styled(Box)(({ theme }) => ({
  color: theme.palette.primary.dark, // primaryFont
  padding: 10,
  justifyContent: "center",
  display: "flex",
  width: "100%",
}));

// Card
export const Card = styled(PvCard, {
  shouldForwardProp: (prop) => prop !== "width",
})<{ width: number | string | undefined }>(({ theme, width }) => ({
  width,
  borderRadius: 20,
  // boxShadow: theme.containerShadow, // custom, certifique-se de definir no seu theme
  margin: 10,
  display: "flex",
  flexDirection: "column",
  position: "relative",
  backgroundColor: theme.palette.common.white, // whiteBG
  paddingBottom: 20,

  "& .ccBodyLine": {
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "2%",
  },

  "@media only screen and (max-width: 450px)": {
    width: "95%",
    marginLeft: 1,
    marginRight: 1,
    "& .ccTitleCard": {
      fontSize: "12px !important",
    },
    "& .ccSubTitleCard": {
      fontSize: "10px !important",
    },
    "& .ccBodyLine": {
      fontSize: "12px !important",
    },
  },

  "@media only screen and (max-width: 350px)": {
    width: "95%",
    marginLeft: 1,
    marginRight: 1,
    "& .ccTitleCard": {
      fontSize: "12px !important",
    },
    "& .ccSubTitleCard": {
      fontSize: "10px !important",
    },
    "& .ccBodyLine": {
      fontSize: "12px !important",
    },
  },

  "& .ccHeader": {
    height: 50,
    backgroundColor: theme.palette.primary.dark, // primaryColor
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "1px 9px",

    "& .ccGroup": {
      width: 75,
      display: "flex",
      flex: 0,
      justifyContent: "center",
      alignItems: "center",

      svg: {
        cursor: "pointer",
      },
    },
  },

  "& .ccTitleCard": {
    color: theme.palette.common.white, // veryWhiteFont
    fontWeight: 600,
    fontSize: 17,
    maxWidth: 170,
    overflow: "hidden",
    whiteSpace: "nowrap",
    textOverflow: "ellipsis",
  },

  "& .ccSubTitleCard": {
    color: theme.palette.primary.main, // secondaryColor
    letterSpacing: "0.5px",
    fontWeight: 600,
    fontSize: 13,
  },

  "& .ccBody": {
    display: "flex",
    flexDirection: "column",
    alignContent: "center",
    alignItems: "center",
    gap: "1%",
    padding: "1%",
  },

  "& .ccLabel": {
    color: "rgba(0, 0, 0, 0.82)", // labelFont
    fontWeight: 600,
    fontSize: 12,
    marginRight: 5,
  },

  "& .ccValue": {
    fontWeight: 500,
    color: theme.palette.primary.dark, // primaryFont
    fontSize: 13,
    overflow: "hidden",
    textOverflow: "ellipsis",
    alignSelf: "flex-end",
  },

  "& .ccTrash": {
    position: "absolute",
    bottom: 10,
    right: 10,
    "& .ccTrashIcon": {
      color: "rgba(0, 0, 0, 0.82)", // labelFont
      fontSize: "1.25rem",
      cursor: "pointer",
    },
  },

  "& .ccDown": {
    position: "absolute",
    bottom: 40,
    right: 10,
    "& .ccDownIcon": {
      color: "rgba(0, 0, 0, 0.82)", // labelFont
      fontSize: 24,
      cursor: "pointer",
    },
  },
}));

const PvGridRemoveIconCell: React.FC<any> = (props) => (
  <div className={props.className}>
    <DeleteOutline className="ccTrashIcon" onClick={props.onClick} />
  </div>
);

// GridRemoveIconCell
export const GridRemoveIconCell = styled(PvGridRemoveIconCell)({
  "& .ccTrashIcon": {
    color: "rgba(0, 0, 0, 0.82)", // labelFont
    fontSize: "1.25rem",
    cursor: "pointer",
  },
})

// GridTableCell (sem estilos adicionais)
export const GridTableCell = styled(TableCell)({});

// GridTableCellLine2
export const GridTableCellLine2 = styled(Box)(({ theme }) => ({
  display: "flex",
  flex: 1,
  justifyContent: "flex-start",
  alignItems: "center",
  color: theme.palette.common.black,
  marginTop: 5,
  svg: {
    marginRight: 10,
    fontSize: 15,
  },
}));

// GridTableRow
export const GridTableRow = styled(TableRow)(({ theme }) => ({
  "&:hover": {
    backgroundColor: theme.palette.grey[100], // tableRowHover
    ".MuiTableCell-root": {
      backgroundColor: theme.palette.grey[100],
    },
  },
}));

// GridTableCellFixed
export const GridTableCellFixed = styled(TableCell)(({ theme }) => ({
  position: "sticky",
  right: "-0.3px",
  backgroundColor: theme.palette.common.white, // veryWhiteFont
  width: 10,
  "@media only screen and (max-width: 1000px)": {
    borderLeft: `1px solid ${theme.palette.grey[300]}`, // grey2Border
    paddingLeft: 5,
    paddingRight: 5,
    width: 10,
  },
}));

// GridTableContainer
export const GridTableContainer = styled(TableContainer)({
  paddingLeft: 0,
  paddingRight: 0,
});

// GridContainer
export const GridContainer = styled(Box, {
  shouldForwardProp: (prop) =>
    prop !== "paddingLeft" && prop !== "paddingRight",
})<{
  paddingLeft?: string;
  paddingRight?: string;
}>(({ paddingLeft = "15px", paddingRight = "15px" }) => ({
  width: "100%",
  paddingLeft,
  paddingRight,
  "& .MuiTableCell-root": {
    padding: 5,
  },
}));

const PvEmpty: React.FC<any> = (props) => {
  const { className } = props;

  return (
    <div className={className}>
      <FindInPage />
      <p>Nenhum resultado encontrado.</p>
    </div>
  );
};

// Empty convertido
export const Empty = styled(PvEmpty)(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  width: "100%",
  justifyContent: "center",
  alignItems: "center",
  paddingTop: 20,
  color: theme.palette.primary.dark, // primaryColor

  "& svg": {
    fontSize: 28,
  },
}));
