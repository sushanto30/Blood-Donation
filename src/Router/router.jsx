import {
  createBrowserRouter,
   
} from "react-router";
 
import Home from "../Components/Home";
 
import Register from "../Pages/Register";
import Login from "../Pages/Login";
import RootLayout from "../LayOuts/RootLayout";
import AuthLayout from "../LayOuts/AuthLayout";


const router = createBrowserRouter([
  {
    path: "/",
    Component:RootLayout,
    children:[
      {
        index: true,
        Component: Home,
      },
     
    ]
  },
  {
    path: '/',
    Component: AuthLayout,
    children: [
       {
       path: 'register',
        Component: Register
      },
      {
        path:'login',
        Component:Login
      }
    ]
  }
]);


export default router;