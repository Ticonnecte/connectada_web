// import { Params, PathRouteProps, RouteObject } from 'react-router-dom'
// import { SvgIconTypeMap } from '@mui/material/SvgIcon';
// import { OverridableComponent } from '@mui/material/OverridableComponent';

// export interface IRouter {
//   from: IRouteNode | undefined
//   to: IRouteNode | undefined
//   current: IRouteNode | null
// }

// export class RouterState implements IRouter {
//   from: IRouteNode | undefined
//   to: IRouteNode | undefined
//   current: IRouteNode | null

//   constructor() {
//     this.from = undefined
//     this.to = undefined
//     this.current = null
//   }
// }

// //export interface INodeRoute extends PathRouteProps  {
// export interface IRouteNode {   // extends NonIndexRouteObject {
//   code: string
//   subCode?: string
//   menuName?: string
//   //path: string
//   requiredPermission?: IPermissions
//   title: string
//   isMenu?: boolean
//   hint?: string
//   hiddenBorder?: boolean
//   params?: Params
//   //icon?: OverridableComponent<SvgIconTypeMap<{}, "svg">>
//   icon?: OverridableComponent<SvgIconTypeMap<{}, "svg">> & {
//     muiName: string; }
//   component?: React.ReactNode | null
//   route?: RouteObject | PathRouteProps
// }
