import { createBrowserRouter, RouterProvider } from "react-router-dom";
//import AllRoutes from "./app/routes";
import { Providers } from './providers';
import { StrictMode } from "react";
import Root from "./app/router/root";
//import { AppRoutes } from './routes';

function App() {
  // Verifique se o usuário está autenticado no Redux

  const router = createBrowserRouter([
    { path: "*", element: <Root /> },
  ])  

  return (
    <StrictMode>
      <Providers>
        {/* <AllRoutes /> */}
        <RouterProvider router={router} />
      </Providers>
    </StrictMode>
  );
}

export default App;
