import { BrowserRouter, Routes, Route} from "react-router-dom";
import { useAppSelector } from './store/hooks';
import Home from "../features/home/Home.js";
import Login from "../features/auth/Login.js";
import RequireAuth from "./router/requireAuthRoutes.js";


export default function AllRoutes() {
  const useSelector = useAppSelector
  const isAuthenticated = useSelector((state: any) => state.auth.logged)

  // useEffect(() => {
  //   if (isAuthenticated)  {
  //     navigate('/')
  //   }
  // }, [isAuthenticated])

  //localStorage.setItem('token', 'qNGSumLLc1_CFqzMQlFW33JtdSrJLeTnI4bP4a09QcWfpPjdCFAw5Ktgmq-vODbn3NYrkt0wwqzKv_qww36bvhjXLa6ov8WVRk9k16duhYjVDrpZNE7pVaojFc-odHiGqNDAUvVWoO52Hj0GWGG7sZTzq7vnZ8uEtbDuY2lz0kdhvQSG9AU70ihyHFq636vc7ZIv-FH-rPPq_5loqbarrvqMQfNRcfPpfEzhGrWukD9iIO4tQROGSTsnQTO8HqaY9DTSSu8AKZ6JvbGwa47XnJYigSloaD7UrODQtHkSqJCe-fEwbCMPqcYIFseeXiaJkLzYqMjTOg9GxQqCyUFhgbPwh4q2opj8h_Xv-sCYw_8twpqrXH_97eExmC6peI542fNs7W8GSWyPP3ULlUKpuOnHYQw_hFmVZBQt3ZC2-SMrZxJ0pYl_Bz-8MbZP4ul69dsjAjgeHMUMB56OJzuOEmnhsqQI7DLgUBmGQOm7sA9AgNIOqQfWnO255zhLj8GFGj00QinvfmNzV5Z481yw5Jpof0fXhFj0yRIml4NE7Hc')

  return (
    <BrowserRouter>
      <Routes>
        {/* Rotas públicas */}
        <Route path="/login" element={<Login />} />
        {/* <Route path="/denylogin" element={<DenyLogin />} /> */}
       

        {/* Rotas protegidas */}
        <Route element={<RequireAuth isAuthenticated={isAuthenticated} />}>
          <Route index path="/" element={<Home />} />
        </Route> 

        {/* Layout principal com rotas aninhadas */}
        {/* <Route element={isAuthenticated ? <MainLayout /> : <Navigate to="/login" />}>
        </Route> */}
      </Routes>
    </BrowserRouter>
  );
}
