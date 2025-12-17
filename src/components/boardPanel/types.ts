import { AsyncThunk } from "@reduxjs/toolkit";
import { PiDeleteAsyncThunk, PiGetFilteredAsyncThunk, PiGetPageAsyncThunk } from "../../app/store/baseActions";
import { IBaseDto, RequestPayload, Tkey } from "../../model/pi/baseDto";
import { ContainsFilter, SearchResultDto, TipoPaginacaoEnum } from "../../model/pi/search";
import { ReactNode } from "react";

export interface OrderbyOptions {
  label: string
  name: string
}

export interface GridColumn {
  label?: string
  dataIndex?: string[]
  labelLine2?: string
  dataIndexLine2?: string[]
  icon?: ReactNode
  render?: (item: any, dataIdx: number) => ReactNode
}
export interface DataItem {
  groupBy?: string;
  title: string;
  titleHoverContent?: React.ReactNode;
  subTitle?: string;
  fields?: any[];
  id: string;
  [key: string]: any;
}

export interface ContainsFilterX extends ContainsFilter {
  tipoPaginacao: TipoPaginacaoEnum
}

export interface CardboardPanelProps<TView extends IBaseDto<Tkey>, TFilter extends ContainsFilter = ContainsFilter> {
  //useDispatch: UseDispatch<Dispatch<UnknownAction>>
  //action: PiGetFilteredAsyncThunk<TView, any> | PiGetPageAsyncThunk<TView, any> | undefined
  //action?: PiGetFilteredAsyncThunk<TView, any> | AsyncThunk<TView, RequestPayload, any> | undefined
  action?: PiGetFilteredAsyncThunk<TView, IBaseDto<Tkey>, IBaseDto<Tkey>, IBaseDto<Tkey>> | PiGetPageAsyncThunk<TView, IBaseDto<Tkey>, IBaseDto<Tkey>, IBaseDto<Tkey>> | AsyncThunk<SearchResultDto<TView>, RequestPayload<TFilter>, any> | undefined
  //actionRemove: (arg : Tkey) => boolean
  actionRemove?: PiDeleteAsyncThunk<TView, IBaseDto<Tkey>, IBaseDto<Tkey>, IBaseDto<Tkey>> | undefined
  pageTitle: string;
  containerId?: string;
  listCount: number;
  loading: boolean;
  data: any[];
  width?: number | string | undefined;
  columns?: any[];
  onDoubleClickEdit?: (id: any, item: any) => void;
  onClickAdd?: () => void;
  deletePermission?: boolean;
  fieldNameShowToRemove?: string;
  addPermission?: boolean;
  hideSearch?: boolean;
  showDownload?: boolean;
  onDownload?: (id: any) => void;
  percentToGetMore?: number;
  getMoreLoading?: boolean;
  getMoreButton: boolean;
  //defaultFilter: ContainsFilter | SearchOptions | undefined
  defaultFilter?: ContainsFilter | undefined
  orderbyOptions?: OrderbyOptions[]
  noMore?: boolean;
  totalCount: number;
  group?: boolean
  type?: string;
  onRemove?: (id: Tkey, item: DataItem) => void;
  customAction?: any;
  showEmpty?: boolean;
  showTitle?: boolean;
  topEmphasis?: number | undefined
  dataLoadEnd?: (filter?: ContainsFilter, data?: TView[]) => void;
  upperTitle?: boolean;
  origin?: string;
  showPrint?: boolean;
  hidePagination? : boolean
  placeholder?: string;
  onChangeFilter?: (filter: any) => void;
  //onSearch?: (filter: ContainsFilter | SearchOptions) => Promise<void>;
  onSearch?: (filter: ContainsFilter) => Promise<void>;
  onItemDrop?: (startIndex: number, endIndex: number, item: TView) => void | undefined
}

export interface CardboardProps {
  showRemove: boolean;
  fieldNameShowToRemove?: string;
  onDoubleClickEdit?: (id: string, item: DataItem) => void;
  showDownload: boolean;
  onDownload?: (id: string) => void;
  showEmpty: boolean;
  width?: number | string | undefined
  group: boolean;
  onRemove?: (id: Tkey, item: DataItem) => void;
  data: DataItem[];
}

export interface GridboardProps {
  data: any[];
  columns: any[];
  paddingLeft?: number;
  paddingRight?: number;
  size?: "small" | "medium";
  showRemove?: boolean;
  fieldNameShowToRemove?: string;
  customAction?: any[];
  topEmphasis?: number | undefined
  onDoubleClickEdit?: (id: any, item: any) => void;
  showCustomIcon?: boolean;
  CustomIcon?: React.ComponentType<any>;
  custonOnClick?: (item: any) => void;
  onRemove?: (id: any, item: any) => void;
  onItemDrop?: (startIndex: number, endIndex: number, item: any) => void | undefined
}

export const isGetFiltered = <TView extends IBaseDto<Tkey>>(obj : any): obj is PiGetFilteredAsyncThunk<TView, IBaseDto<Tkey>, IBaseDto<Tkey>, IBaseDto<Tkey>> => {
  //return 'ContainsFilter' in obj    //|| 'ContainsFilter' in obj.params
  return obj.fulfilled.type.indexOf('/getFiltered/') > 0
}

