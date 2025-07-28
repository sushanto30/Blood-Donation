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
        element: <DonationRequestsDetails></DonationRequestsDetails>
      },
      {
        path: '/blogDetails/:id',
        element: <BlogDetails></BlogDetails>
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
        path: '/dashboard',
        Component: DashboardHome
      },

      {
        path: 'my-profile',
        element: <UserProfile></UserProfile>
      },
      {
        path: 'give-fund',
        Component: GiveFund,
      },
      {
        path: 'funding-history',
        element: <FundingHistory></FundingHistory>
      },
      {
        path: 'my-donation-requests',
        element: <MyDonationRequests></MyDonationRequests>
      },
      {
        path:'editDonation/:id',
        element:<EditDonationReq></EditDonationReq>
      },{
        path:'/dashboard/viewDonation/:id',
        element:<ViewDonation></ViewDonation>
      },
      {
        path: 'create-donation-request',
        element: <BlockUser><CreateDonationRequest /></BlockUser>
      },
      {
        path: 'make-admin',
        element: <MakeAdmin></MakeAdmin>
      },
      {
        path:'admin-home',
        element:<AdminHome></AdminHome>
      },
      {
        path: 'all-users',
        element: <AllUser></AllUser>
      },
      {
        path: 'all-donation-requests',
        element: <AllBloodDonationRequest></AllBloodDonationRequest>
      },
      {
        path: 'add-Blog',
        Component: CreateAddBlog
      },
      {
        path: 'all-blogs',
        element: <AllBlogs></AllBlogs>

      },


    ]
  }
]);


export default router;