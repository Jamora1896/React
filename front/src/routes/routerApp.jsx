import Home from "../views/Home";
import Login from "../views/Login";
import ErrorNoFound from "../views/ErrorNoFound"

export let routerApp = [
    {
        path: "/login",
        element: <Login/>
    },
    {
        path: "/home",
        element: <Home/>
    },
    {
        path: "*",
        element: <ErrorNoFound/>
    },
];
