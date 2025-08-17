import { createBrowserRouter } from "react-router";
import App from "../App";
import Home from "../components/pages/Home";
import MainLayout from "../MainLayout";
import User from "../components/User";

const router = createBrowserRouter([
    {
        path: '/',
        element: <MainLayout />,
        children: [
            {
                path: '/',
                element: <Home />
            },
            {
                path: "/product",
                element: <App />
            },
            {
                path: "/user/:id",
                element: <User />
            }
        ]
    },

])
export default router;