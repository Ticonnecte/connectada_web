// import { createSlice, PayloadAction } from "@reduxjs/toolkit"
// import { IRouteNode, IRouter, RouterState } from '../types/route'
// import { registerRoutes } from './registerRoutes'
// import { Params } from "react-router-dom"
// import _ from 'lodash'

// export interface IGoto {
//   fromCode: string
//   toCode: string
//   params?: Params
// }

// const routeSlice = createSlice({
//   name: "router",
//   initialState: new RouterState(),
//   reducers: {
//     goTo: (_state, action: PayloadAction<IGoto>) => {
//       let newRoute: IRouteNode | undefined = registerRoutes.find(f => f.code === action.payload.toCode || f.subCode === action.payload.toCode)
//       let oldRoute: IRouteNode | undefined = registerRoutes.find(f => f.code === action.payload.fromCode || f.subCode === action.payload.fromCode)
//       let result: IRouter = new RouterState()
//       result.from = _.cloneDeep(oldRoute)
//       result.to = _.cloneDeep(newRoute)
//       if (result.to && action.payload.params)  {
//         if (typeof action.payload.params === "object")  {
//           result.to.params = _.cloneDeep(action.payload.params)
//         }
//         else{
//           result.to.params = action.payload.params
//         }
//       }
//       return result
//     },
//     setCurrent: (state, action: PayloadAction<IRouteNode>) => {
//       return { ...state, current: action.payload }
//     },
//     clear: () => new RouterState()
//   }
// })

// const actions = routeSlice.actions
// const reducer = routeSlice.reducer

// export { actions, reducer }