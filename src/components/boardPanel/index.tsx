import { useCallback, useEffect, useMemo, useState } from "react";
import Grid from "@mui/material/Grid";
//import { useDispatch } from "react-redux";
import { useAppDispatch } from "../../app/store/hooks";
import { CircularProgress } from "@mui/material";
import FloatingButton from "../floatingButton/index";
import {
  Container,
  ListContainer,
  SearchContainer,
  PageTitle,
  OrderContainer,
  OrderItem,
  LoadingContainer,
  PageSubTitle,
} from "./styled";
import Cardboard from "./cardboard";
import Gridboard from "./gridboard";
//import useAppContainerScroll from "../../util/hooks/useAppContainerScroll";
// import { CustomButton } from "../formButtons/FormButton.styled";
import { ArrowDropDown, ArrowDropUp } from "@mui/icons-material";
//import Lineboard from "./lineboard";
import _ from "lodash";
import { useTheme } from "@mui/material/styles";
//import useWindowSize from "../../util/hooks/useWindowsResize";
import { IBaseDto, RequestPayload, Tkey } from "../../model/pi/baseDto";
import {
  DataItem,
  CardboardPanelProps,
  isGetFiltered,
  ContainsFilterX,
} from "./types";
import { PiDeleteAsyncThunk } from "../../app/store/baseActions";
import {
  ContainsFilter,
  ListSortDirection,
  SearchResultDto,
  SortField,
  TipoPaginacaoEnum,
} from "../../model/pi/search";
import { AsyncThunk } from "@reduxjs/toolkit";
import { Search } from "./search";
import { ApiError } from "../../services/app/types.ts/error";
//import { CustomButton } from "../formButtons/FormButton.styled";

function convertFilter(xFilter: ContainsFilterX): ContainsFilter {
  return {
    paths: xFilter.paths,
    value: xFilter.value,
    pageSize: xFilter.pageSize,
    page: xFilter.page,
    sortFieldsSet: xFilter.sortFieldsSet,
  };
}

export const CardboardPanel = <TView extends IBaseDto<Tkey>, TFilter extends ContainsFilter = ContainsFilter>(
  props: CardboardPanelProps<TView, TFilter extends ContainsFilter ? TFilter : ContainsFilter>
) => {
  const {
    //useDispatch,
    action,
    actionRemove,
    pageTitle,
    //containerId = undefined,
    listCount,
    loading,
    data,
    columns,
    onSearch,
    onDoubleClickEdit,
    onClickAdd,
    deletePermission,
    fieldNameShowToRemove,
    addPermission = false,
    hideSearch = false,
    hidePagination = false,
    showDownload = false,
    onDownload,
    // percentToGetMore,
    // getMoreLoading = false,
    // getMoreButton,
    defaultFilter,
    orderbyOptions = [],
    //noMore,
    totalCount,
    group = false,
    type,
    onRemove,
    customAction,
    showEmpty,
    width,
    showTitle = true,
    dataLoadEnd,
    onItemDrop = undefined,
    topEmphasis = undefined,
    // upperTitle,
    // origin,
    // showPrint = false,
  } = props;

  const theme = useTheme();
  const SEARCH_PENDING = theme.palette.error.dark; // Mapeado de `pendingSearchTextColor`
  //const SEARCH_CONCLUDED = "rgba(0, 0, 0, 0.82)"; // Mapeado de `labelFont` (valor custom)

  const DEFAULT_PAGE_SIZE = 15;

  const dispatch = useAppDispatch();
  //const { percent, direction } = useAppContainerScroll({ containerId });
  //const [searchExecutionIndicatorColor, setSearchExecutionIndicatorColor] =
    useState(SEARCH_PENDING);
  const filterInit: ContainsFilterX | undefined =
    defaultFilter == undefined
      ? undefined
      : { ...defaultFilter, tipoPaginacao: TipoPaginacaoEnum.PorPagina };
  const [filter, setFilter] = useState<ContainsFilterX | undefined>(filterInit);
  const [internalTotalCount, setInternalTotalCount] =
    useState<number>(totalCount);

  useEffect(() => {
    if (action && defaultFilter !== undefined) {
      search({ ...defaultFilter, tipoPaginacao: TipoPaginacaoEnum.PorPagina });
    }
  }, [defaultFilter]);

  //const [w] = useWindowSize();

  //const isMobile = w < 600;

  const genericRemove = useCallback(
    async (id: Tkey, item: DataItem) => {
      if (onRemove) onRemove(id, item);
      //else if (actionRemove && isGetFiltered(action)) {
      else if (actionRemove) {
        try {
          debugger
          const response = await dispatch(
            (
              actionRemove as PiDeleteAsyncThunk<
                TView,
                IBaseDto<Tkey>,
                IBaseDto<Tkey>,
                IBaseDto<Tkey>
              >
            )(id)
          )
          debugger
          if (!(response.payload instanceof ApiError)) {
            search(filter as ContainsFilterX)
          }
        } catch (e) {
          // setTimeout(() => {
          //   search(filter as ContainsFilterX)
          // }, 5000);
        }
      }
    },
    [filter]
  );

  // useEffect(() => {
  //   if (
  //     isMobile &&
  //     (percentToGetMore ?? 90) < (percent ?? 100) &&
  //     !getMoreLoading &&
  //     !loading &&
  //     direction === "down"
  //   ) {
  //     forward_debounced(1);
  //   }
  // }, [percent, percentToGetMore, getMoreLoading, loading, direction, filter]);

  const getType = useMemo(() => {
    if (!type) return "card";
    return type;
  }, [type]);

  // const forward_debounced = _.debounce(
  //   (offset: number) => {
  //     if (!noMore && filter) {
  //       let newFilter: ContainsFilterX = { ...filter };
  //       if (true || isGetFiltered(action)) {
  //         newFilter = {
  //           ...filter,
  //           tipoPaginacao: TipoPaginacaoEnum.Cumulativo,
  //           page: (filter as ContainsFilter).page + offset,
  //         };
  //       }
  //       // else  {
  //       //   newFilter = {
  //       //     ...filter,
  //       //     tipoPaginacao: PAGINACAO_CUMULATIVA,
  //       //     pageNumber: (filter as SearchOptions).PageNumber + offset
  //       //   }
  //       //}
  //       search(newFilter);
  //     }
  //   },
  //   400,
  //   { leading: true, trailing: true }
  // );

  const getBoardBody = () => {
    switch (getType) {
      case "card":
        return (
          <Cardboard
            data={data}
            showEmpty={showEmpty !== undefined ? showEmpty : true}
            group={group}
            width={width}
            onRemove={genericRemove}
            showDownload={showDownload}
            onDownload={onDownload}
            showRemove={!!deletePermission}
            fieldNameShowToRemove={fieldNameShowToRemove}
            onDoubleClickEdit={onDoubleClickEdit}
          ></Cardboard>
        );
      case "grid":
        return (
          <Gridboard
            data={data}
            columns={columns ?? []}
            customAction={customAction}
            onItemDrop={onItemDrop}
            showRemove={deletePermission}
            fieldNameShowToRemove={fieldNameShowToRemove}
            onRemove={genericRemove}
            onDoubleClickEdit={onDoubleClickEdit}
            topEmphasis={topEmphasis}
          />
        );
      // case "line":
      //   return (
      //     <Lineboard
      //       columns={columns}
      //       data={data}
      //       action={action}
      //       dispacth={dispatch}
      //       upperTitle={upperTitle}
      //       group={group}
      //       showRemove={deletePermission}
      //       showRemoveField={showRemoveField}
      //       onRemove={genericRemove}
      //       showDownload={showDownload}
      //       onDoubleClickEdit={onDoubleClickEdit}
      //     />
      //   );
      default:
        return null;
    }
  };

  const changeOrder = (name: string) => {
    let newSort: SortField[] = [];
    if (true || isGetFiltered(action)) {
      if (
        filter &&
        (filter as ContainsFilterX).sortFieldsSet &&
        (filter as ContainsFilterX).sortFieldsSet.length > 0 &&
        (filter as ContainsFilterX).sortFieldsSet[0].Key === name
      ) {
        newSort.push({
          Key: name,
          Value: ((filter as ContainsFilterX).sortFieldsSet[0]
            .Value as unknown as boolean)
            ? ListSortDirection.Ascending
            : ListSortDirection.Descending,
        });
      } else {
        newSort.push({ Key: name, Value: 0 });
      }
      let newFilter: ContainsFilterX = {
        ...(filter as ContainsFilterX),
        page: 1,
        sortFieldsSet: newSort,
        tipoPaginacao: TipoPaginacaoEnum.PorPagina,
      };

      search(newFilter);
      if (props.onChangeFilter) {
        props.onChangeFilter(newFilter);
      }
    }
  };

  const orderBody = useMemo(() => {
    if (!orderbyOptions) return null;
    if (true || isGetFiltered(action)) {
      return orderbyOptions.map((m) => {
        let idx = ((filter as ContainsFilterX).sortFieldsSet ?? []).findIndex(
          (e) => e.Key === m.name
        );
        if (idx >= 0) {
          return (
            <OrderItem
              current={true}
              key={m.name}
              onClick={(event) => {
                event.preventDefault();
                changeOrder(m.name);
              }}
            >
              <>
                {" "}
                {(filter as ContainsFilterX).sortFieldsSet[idx].Value ? (
                  <ArrowDropDown />
                ) : (
                  <ArrowDropUp />
                )}{" "}
              </>
              {m.label}
            </OrderItem>
          );
        } else {
          return (
            <OrderItem
              current={false}
              key={m.name}
              onClick={(event) => {
                event.preventDefault();
                changeOrder(m.name);
              }}
            >
              {m.label}
            </OrderItem>
          );
        }
      });
    } else return null;
  }, [filter?.sortFieldsSet, orderbyOptions]);

  const search = async (filter: ContainsFilterX) => {
    let response = null;
    if (onSearch) {
      return onSearch(filter).then(() => {
        setFilter(filter);
      });
    } else if (action && filter && isGetFiltered(action)) {
      response = await dispatch(action(convertFilter(filter)));
    } else if (action && filter) {
      response = await dispatch(
        (action as unknown as AsyncThunk<TView, RequestPayload<TFilter>, any>)({
          params: filter,
        })
      );
    }
    if (response) {
      let result = response.payload as unknown as SearchResultDto<TView>;
      let newFilter = {
        ...filter,
        page: result.page ?? 1,
        pageSize: result.pageSize ?? DEFAULT_PAGE_SIZE,
        tipoPaginacao: result.tipoPaginacao,
      };
      setInternalTotalCount(result.totalRows ? result.totalRows : 0);
      setFilter(newFilter);
      if (dataLoadEnd) {
        setTimeout(() => {
          dataLoadEnd(newFilter, result.data);
        }, 75);
      }
      //setSearchExecutionIndicatorColor(SEARCH_CONCLUDED);
    }
    return response;
  };

  // const print = () => {
  //   let columnsSel = (columns ? columns : [])
  //     .flatMap((elem) => [elem.dataIndex, elem.dataIndexLine2])
  //     .flatMap((elem) => elem)
  //     .filter((elem) => elem != undefined);
  //   let newData = data;
  //   if (getType === "card") {
  //     newData = data.map((elem) =>
  //       elem.fields.map((f) => {
  //         return { [f.label]: f.value };
  //       })
  //     );
  //     newData = newData.map((elem, idx) => {
  //       let obj = {};
  //       for (let i = 0; i < elem.length; i++) {
  //         obj = { ...obj, ...elem[i] };
  //       }
  //       let complementaryProperties = columnsSel.filter(
  //         (e) => Object.getOwnPropertyNames(obj).indexOf(e) < 0
  //       );
  //       for (let i = 0; i < complementaryProperties.length; i++) {
  //         obj[complementaryProperties[i]] =
  //           data[idx][complementaryProperties[i]];
  //       }
  //       return obj;
  //     });
  //   }

  //   dispatch(
  //     routerActions.goTo(origin, "print", {
  //       data: newData,
  //       columns,
  //       origin,
  //       pageTitle,
  //       filter: filter.value,
  //     })
  //   );
  // };

  return (
    <Container>
      {!hideSearch && (
        <SearchContainer>
          <>
            <Search
              value={filter?.value}
              // sx={{ labelFont: searchExecutionIndicatorColor }}
              // theme={{ ...theme, labelFont: searchExecutionIndicatorColor }}
              //onChange={() => setSearchExecutionIndicatorColor(SEARCH_PENDING)}
              onSearch={(value: string | undefined) =>
                filter != undefined
                  ? search({ ...filter, value })
                  : console.log("Filtro Vazio!")
              }
              placeholder={props?.placeholder}
            ></Search>
            {orderbyOptions && <OrderContainer>{orderBody}</OrderContainer>}
          </>
        </SearchContainer>
      )}
      <ListContainer>
        {!loading && showTitle && (
          <>
            <PageTitle
              key={internalTotalCount}
              title={pageTitle}
              listCount={listCount}
              totalCount={internalTotalCount}
              onSearch={search}
              filter={filter}
              hidePagination={hidePagination}
              //print={print}
            />
            <PageSubTitle
            />
          </>
        )}
        <Grid container justifyContent="flex-start">
          {loading && (
            <LoadingContainer>
              <CircularProgress color="inherit" size={25} />
            </LoadingContainer>
          )}
          {!loading && getBoardBody()}
          {/* {getMoreLoading && (
            <LoadingContainer>
              <CircularProgress color="inherit" size={25} />
            </LoadingContainer>
          )} */}
          {/* {getMoreButton && !loading && !getMoreLoading && (
            <NoMoreContainer>
              {!noMore && (
                <CustomButton
                  style={{ maxWidth: 130 }}
                  onClick={(event) => {
                    event.preventDefault();
                    forward_debounced(1);
                  }}
                >
                  Mais
                </CustomButton>
              )}
            </NoMoreContainer>
          )} */}
        </Grid>
      </ListContainer>
      {addPermission && onClickAdd && (
        <FloatingButton
          icon="ADD"
          position={0}
          onClick={onClickAdd}
        ></FloatingButton>
      )}
      {/* {showPrint && (
        <FloatingButton
          icon="Print"
          position={1}
          onClick={print}
        ></FloatingButton>
      )} */}
    </Container>
  );
};
