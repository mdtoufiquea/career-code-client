import {
  createBrowserRouter,
  
} from "react-router";
import RootLayout from "../Layout/RootLayout";
import Home from "../Pages/Home/Home";
import Register from "../Pages/Register/Register";
import Signin from "../Pages/Signin/Signin";
import JobDetails from "../Pages/JobDetails";
import PrivateRoute from "../Route/PrivateRoute";
import JobApply from "../Pages/JobApply";
import MyApplication from "../Pages/MyApplication";
import AddJob from "../Pages/AddJob";
import MyPostedJobs from "../Pages/MyPostedJobs";


const router = createBrowserRouter([
  {
    path: "/",
   Component: RootLayout,
   children:[
    {
      index: true,
      Component: Home
    },
    {
      path:'/register',
      Component: Register
    },
    {
      path:'/login',
      Component: Signin
    },
    {
      path:'/jobs/:id',
      loader: ({params}) => fetch(`http://localhost:3000/jobs/${params.id}`),
      Component: JobDetails
    },
    {
      path:'/jobApply/:id',
      element: <PrivateRoute><JobApply></JobApply></PrivateRoute>
    },
    {
      path: '/myApplication',
      element: <PrivateRoute><MyApplication></MyApplication></PrivateRoute>
    },
    {
      path:'/addJob',
      Component: AddJob
    },
    {
      path:'/myPostedJobs',
      element: <PrivateRoute><MyPostedJobs></MyPostedJobs></PrivateRoute>
    }
   ]
  },
]);

export default router;