// import { useEffect } from "react";
// import { useAppSelector } from "../store/hooks";
// import { useNavigate, Params } from "react-router-dom";
// import { serializeValuesParams } from "../../util/url";
// import { IRouteNode } from "../types/route";

// const useRouterControl = () => {
//   const navigate = useNavigate()
//   const to: IRouteNode | undefined = useAppSelector(state => state.router?.to)
//   const params: Params | undefined = useAppSelector(state => state.router?.to?.params)

//   useEffect(() => {
//     if (!navigate) return;
//     if (!to?.route?.path) return;

//     let path = to.route.path;
//     if (params?.id) {
//       if (typeof params.id === "object") {
//         path = path.replace(':id', serializeValuesParams(params.id));
//         navigate(path, { state: params });
//       } else {
//         path = path.replace(':id', params.id.toString());
//         navigate(path, { state: params });
//       }
//     } else if (params && (typeof params === "number" || typeof params === "string")) {
//       path = path.replace(':id', params);
//       navigate(path);
//     } else {
//       navigate(path, { state: params });
//     }
//   }, [to, navigate, params]);
// };

// export default useRouterControl;
