// import { registerRoutes } from './registerRoutes';
// import { homeRoutes } from '../../features/home/homeRoutes';
// import { authRoutes } from '../../features/auth/authRoutes';
// import { useAppSelector } from '../store/hooks';
// import { useMemo } from 'react';
// import { IRouteNode } from '../types/route';
// import { IPermissions } from '../../model/pi/auth'; 

// export const allRoutes: IRouteNode[] = [...homeRoutes, ...registerRoutes, ...authRoutes];

// export default function useAuthorizedRoutes() {
//   const permissions = useAppSelector((state: any) => state.auth?.permissions) as IPermissions;
//   const routes: IRouteNode[] = [...registerRoutes];
//   const authorizedRoutes = useMemo(() => {
//     return [...homeRoutes, ...routes.filter((f) => {
//       let permission = permissions[f.subCode as string] ?? permissions[f.code as string];

//       if (!permission && Array.isArray(f.subCode)) {
//         let result = false;
//         for (let index = 0; index < f.subCode.length; index++) {
//           permission = permissions[f.subCode[index]];
//           if (!permission) return false;
//           result = permission[f.requiredPermission as string];
//           if (result) break;
//         }
//         return result;
//       }

//       if (!permission) return false;

//       return permission[f.requiredPermission as string];
//     })];
//   }, [permissions, routes]);

//   return { authorizedRoutes };
// };
