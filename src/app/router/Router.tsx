// import React, { useEffect, useMemo, Suspense, FC } from 'react';
// import { BrowserRouter, Routes, Route, Navigate, PathRouteProps } from "react-router-dom";
// import { Login } from '../../features/auth/Login';
// import Master from '../../features/master';
// import { useAppDispatch, useAppSelector } from '../store/hooks';
// import LocalStorageService from '../../services/app/localStorageService';
// import useAutorizedRoutes from './useAutorizedRoutes';


// import { actions } from '../store/rootReducer';
// import Fallback from '../../components/fallback/styled';
// import NotFound from '../../features/master/notFound';
// import { useCallback } from 'react';
// import { RootState } from '../store/rootReducer';
// import LocaleProvider from 'antd/es/locale';
// import { IRouteNode } from '../types/route'

// interface MasteredRouteProps {
//     Component: FC;
// }

// interface PrivateRouteProps extends IRouteNode {
// }

// export function Router() {
//   //const { autorizedRoutes } = useAutorizedRoute();
//   const autorizedRoutes = useAutorizedRoutes();
//   const token = LocalStorageService.getItem("token")
//   const dispatch = useAppDispatch();

//   const MasteredRoute: FC<MasteredRouteProps> = ({ Component }) => {
//       return (
//           <Master>
//               <Suspense fallback={<Fallback />}>
//                   <Component />
//               </Suspense>
//           </Master>
//       );
//   };

//   const PrivateRoute: FC<IRouteNode> = ({ ...props }) => {
//       document.title = props.title ?? ''

//       const dispatch = useAppDispatch();

//       useEffect(() => {
//           dispatch(actions.router.setCurrent(props));
//       }, [props, dispatch]);

//       return <Route { ...props.route as PathRouteProps } />
//   };

//   const RedirectLogin: FC = () => {
//       const dispatch = useAppDispatch();

//       useEffect(() => {
//           dispatch(actions.router.clear());
//       }, [dispatch]);

//       return <Navigate to="/login" />;
//   };

//   const component = useMemo(() : FC => {
//       const PrivateRoutes: FC = () => {
//           return (
//               <Routes>
//                   {autorizedRoutes.map((m : IRouteNode, i) =>
//                       <PrivateRoute route={m} key={i} exact path={m.path} component={m.component}></PrivateRoute>
//                   )}
//                   <PrivateRoute key={99} component={NotFound}></PrivateRoute>
//               </Routes>
//           );
//       };

//       return (
//           <BrowserRouter>
//               <Route>
//                   <Route key={-2} path="/login" element={<Login />}></Route>
//                   {token ? <MasteredRoute Component={PrivateRoutes} /> : <RedirectLogin />}
//               </Route>
//           </BrowserRouter>
//       );
//   }, [token, autorizedRoutes]);

//   return component;
// }
