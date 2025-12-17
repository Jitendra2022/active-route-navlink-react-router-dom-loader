import { createBrowserRouter, RouterProvider } from "react-router-dom";
import About from "../pages/About";
import AppLayout from "../layout/AppLayout";
import Home from "../pages/Home";
import ContactUS from "../pages/ContactUS";

const router = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    children: [
      { path: "/", element: <Home /> },
      {
        path: "/home",
        element: <Home />,
        loader: async () => {
          return fetch("https://jsonplaceholder.typicode.com/posts");
        },
      },
      { path: "/about", element: <About /> },
      { path: "/contact-us", element: <ContactUS /> },
    ],
  },
]);

const AppRouter = () => <RouterProvider router={router}  hydrateFallbackElement={<div>Loading...</div>}/>;
export default AppRouter;
