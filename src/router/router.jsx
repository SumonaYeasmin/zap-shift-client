import {
  createBrowserRouter,

} from "react-router";
import RootLayout from "../layout/RootLayout";

import Home from "../pages/Home/Home/Home";
import AuthLayout from "../layout/AuthLayout/AuthLayout";
import Login from "../pages/Authentication/Login/Login";
import Register from "../pages/Authentication/Register/Register";
import Coverage from "../pages/Coverage/Coverage";
import PrivateRoute from "../routes/PrivateRoute";
import SendParcel from "../pages/SendParcel/SendParcel";
import DashboardLayout from "../layout/DashboardLayout";
import MyParcels from "../pages/Dashboard/MyParcels/Myparcels";




export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      {
        index: true,
        Component: Home
      },
      {
        path: 'coverage',
        Component: Coverage,
        loader: ()=> fetch('./serviceCenter.json')
      },
      {
        path:'sendParcel',
        element: <PrivateRoute><SendParcel></SendParcel></PrivateRoute>,
        loader: ()=> fetch('./serviceCenter.json')

      }
    ]
  },
  {
    path: '/',
    Component: AuthLayout,
    children:[
      {
        path: 'login',
        Component: Login,
      },
      {
        path: 'register',
        Component: Register,
      }
    ]
  },
  {
    path: '/dashboard',
    element: <PrivateRoute><DashboardLayout></DashboardLayout></PrivateRoute>,
    children:[
      {
        path:'myParcels',
        Component: MyParcels,
      }
    ]
  }
]);

// import { createBrowserRouter } from "react-router-dom";
// import RootLayout from "../layout/RootLayout";
// import Home from "../pages/Home/Home/Home";
// import AuthLayout from "../layout/AuthLayout/AuthLayout";
// import Login from "../pages/Authentication/Login/Login";
// import Register from "../pages/Authentication/Register/Register";
// import Coverage from "../pages/Coverage/Coverage";
// import PrivateRoute from "../routes/PrivateRoute";
// import SendParcel from "../pages/SendParcel/SendParcel";
// import DashboardLayout from "../layout/DashboardLayout";
// import MyParcels from "../pages/Dashboard/MyParcels/Myparcels";

// export const router = createBrowserRouter([
//   {
//     path: "/",
//     element: <RootLayout />, // ✅ element ব্যবহার করো
//     children: [
//       {
//         index: true,
//         element: <Home />,
//       },
//       {
//         path: "coverage",
//         element: <Coverage />,
//         loader: () => fetch("./serviceCenter.json"),
//       },
//       {
//         path: "sendParcel",
//         element: (
//           <PrivateRoute>
//             <SendParcel />
//           </PrivateRoute>
//         ),
//         loader: () => fetch("./serviceCenter.json"),
//       },
//     ],
//   },
//   {
//     path: "/",
//     element: <AuthLayout />,
//     children: [
//       {
//         path: "login",
//         element: <Login />,
//       },
//       {
//         path: "register",
//         element: <Register />,
//       },
//     ],
//   },
//   {
//     path: "/dashboard",
//     element: (
//       <PrivateRoute>
//         <DashboardLayout />
//       </PrivateRoute>
//     ),
//     children: [
//       {
//         path: "myParcels",
//         element: <MyParcels />,
//       },
//     ],
//   },
// ]);
