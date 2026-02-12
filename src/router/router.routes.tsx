import { createBrowserRouter } from "react-router-dom";
import Home from "../pages/Home";
import Employee from "../pages/Employee";

const router = createBrowserRouter([
    {
        path: '/',
        element: <Home />,
        children: [
            {
                index: true,
                element: <Home />
            },
            {
                path: '/employee',
                element: <Employee />
            }
        ]
    }
]);

export default router