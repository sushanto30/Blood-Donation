import {
  createBrowserRouter,

} from "react-router";

import Home from "../Components/Home";

import Register from "../Pages/Register";
import Login from "../Pages/Login";
import RootLayout from "../LayOuts/RootLayout";
import AuthLayout from "../LayOuts/AuthLayout";
import DashboardLayout from "../LayOuts/DashboardLayout";
import Profile from "../Dashboard/Profile";
import MyDonationRequests from "../Dashboard/MyDonationRequests";
import CreateDonationRequest from "../Dashboard/CreateDonationRequest";
import DashboardHome from "../Dashboard/DashboardHome";
import PrivetRoute from "./PrivetRoute/PrivetRoute";
import MakeAdmin from "../Dashboard/Admin/MakeAdmin";
import AllUser from "../Dashboard/Admin/AllUser";
import AllBloodDonationRequest from "../Dashboard/Admin/AllBloodDonationRequest";
import CreateAddBlog from "../Dashboard/Admin/CreateAddBlog";
import AllBlogs from "../Dashboard/Admin/AllBlogs";
import Slider from "../Components/Banner/Slider";
import SearchBlood from "../Components/SearchBlood/SearchBlood";
import PublishedBlog from "../Components/PublishedBlog/PublishedBlog";
import DonationRequests from "../Components/Donation/DonationRequests";
import DonationRequestsDetails from "../Components/Donation/DonationRequestsDetails";
import GiveFund from "../Dashboard/Funding/GiveFund";
import FundingHistory from "../Dashboard/Funding/FundingHistory";
import BlogDetails from "../Dashboard/Admin/BlogDetails";
import BlockUser from "../utilits/BlockUser/BlockUser";
import UserProfile from "../Dashboard/UserProfile";
import EditDonationReq from "../Components/EditDonationReq/EditDonationReq";
import ViewDonation from "../Components/ViewDonationpage/ViewDonation";
import AdminHome from "../Dashboard/Admin/AdminHome/AdminHome";
import PrivateRoute from "./PrivetRoute/PrivetRoute";


const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      {
        index: true,
        Component: Home,
      },
      {
        path: '/search',
        Component: SearchBlood

      },
      {
        path: '/publishedBlog',
        Component: PublishedBlog
      },
      {
        path: '/donate',
        Component: DonationRequests
      },
      {
        path: '/donate/:id',
        element: <PrivateRoute><DonationRequestsDetails></DonationRequestsDetails></PrivateRoute>
      },
      {
        path: '/blogDetails/:id',
        element: <PrivateRoute><BlogDetails></BlogDetails></PrivateRoute>
      }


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
        path: 'login',
        Component: Login
      }
    ]
  },
  {
    path: '/dashboard',
    element: <PrivetRoute><DashboardLayout></DashboardLayout></PrivetRoute>,
    children: [
      {
        path: 'home',
        
        element: <PrivateRoute><DashboardHome></DashboardHome></PrivateRoute>
      },

      {
        path: '/dashboard',
        element:  <PrivateRoute><UserProfile></UserProfile></PrivateRoute> 
      },
      {
        path: 'give-fund',
        // Component: GiveFund,
        element: <PrivateRoute><GiveFund></GiveFund></PrivateRoute>
      },
      {
        path: 'funding-history',
        element: <PrivateRoute><FundingHistory></FundingHistory></PrivateRoute> 
      },
      {
        path: 'my-donation-requests',
        element:<PrivateRoute><MyDonationRequests></MyDonationRequests></PrivateRoute> 
      },
      {
        path:'editDonation/:id',
        element: <PrivateRoute><EditDonationReq></EditDonationReq></PrivateRoute> 
      },{
        path:'/dashboard/viewDonation/:id',
        element: <PrivateRoute><ViewDonation></ViewDonation></PrivateRoute> 
      },
      {
        path: 'create-donation-request',
        element: <PrivateRoute><BlockUser><CreateDonationRequest></CreateDonationRequest></BlockUser></PrivateRoute>
      },
      {
        path: 'make-admin',
        element: <PrivateRoute><MakeAdmin></MakeAdmin></PrivateRoute>
      },
      {
        path:'admin-home',
        element: <PrivateRoute><AdminHome></AdminHome></PrivateRoute> 
      },
      {
        path: 'all-users',
        element: <PrivateRoute><AllUser></AllUser></PrivateRoute>  
      },
      {
        path: 'all-donation-requests',
        element:  <PrivateRoute><AllBloodDonationRequest></AllBloodDonationRequest></PrivateRoute>   
      },
      {
        path: 'add-Blog',
        
        element:<PrivateRoute><CreateAddBlog></CreateAddBlog></PrivateRoute> 
      },
      {
        path: 'all-blogs',
        element:<PrivateRoute><AllBlogs></AllBlogs></PrivateRoute> 

      },


    ]
  }
]);


export default router;