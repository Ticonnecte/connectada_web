export type Tkey = string | number | Date | any | null | undefined;

export interface IBaseDto<Tkey> {
  key?: Tkey;
  id?: Tkey;
  isNew?: boolean | false;
  //[key: string]: { [key: string]: any}
}

export abstract class BaseDto<Tkey> implements IBaseDto<Tkey> {
  key?: Tkey = undefined;
  id?: Tkey = undefined;
  isNew?: boolean | false;
}

export abstract class MultiTenancy<Tkey> extends BaseDto<Tkey> {}

export interface CustomEndpoint {
  name: string;
  path: string;
  type: "array" | "object" | "string" | "boolean" | "number";
  method: "get" | "post" | "put" | "delete";
}

export interface RequestPayload<T> {
  data?: T;
  params?: any;
}
