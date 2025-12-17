export interface IPiLookupModel<Tkey> {
    value: Tkey;
    text: string;
    group: string;
 }

  export enum ListSortDirection {
    Ascending = 0,
    Descending = 1,
}

export interface SortField {
    Key: string;
    Value: ListSortDirection;
}

export interface ContainsFilter {
    paths: string[];
    value: string | undefined
    pageSize: number;
    page: number;
    sortFieldsSet: SortField[]
}

export enum TipoPaginacaoEnum   {
    PorPagina = 1,
    Cumulativo = 2   
}
  
export interface SearchResultDto<TDto>  {
    data: TDto[]
    page: number
    totalRows: number
    pageSize: number
    tipoPaginacao: TipoPaginacaoEnum    
}

// GetPage

export enum LogicalOperatorEnum
{
    And = 1,
    Or = 2
}

export enum FilterOperatorEnum
{
    Igual = 1,
    Diferente,
    Maior,
    Menor,
    MaiorOuIgual,
    MenorOuIgual,
    IniciandoPor,
    Contendo,
    FinalizandoPor,
    NaoContendo
}

export interface SearchField   {
    FieldName: string
    FieldValue: any
    FilterOperator: FilterOperatorEnum
}

export interface SearchOptions  {
    PageNumber: number
    PageSize: number
    LogicalOperator: LogicalOperatorEnum
    SearchFieldsSet: SearchField[]
    SortFieldsSet: SortField[]
}
