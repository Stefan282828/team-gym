import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import 'mdb-react-ui-kit/dist/css/mdb.min.css';
import "@fortawesome/fontawesome-free/css/all.min.css";
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Login from './Client/LoginPage/Login';
import { AuthContextProvider } from './Client/store/auth-context';
import Naslovna from "./Naslovna/Stranice/Naslovna/Naslovna"
import SignUp from './Client/LoginPage/SignUp';
import App from './App';
import { ProSidebarProvider } from 'react-pro-sidebar';
import Layout, { layoutLoader } from './Client/ProfilePage/Layout';
import EmailSentForgot from './Client/LoginPage/EmailSentForgot';
import { Provider } from 'react-redux';
import store from './Client/store';
import Navbar from './Naslovna/Komponente/Navbar/Navbar'
import ForgotPasswordPage from './Client/LoginPage/ForgotPasswordPage';
import PlanerZaTrenera from './Plan/Komponente/PlanerZaTrenera';

import './res/colors.css'
import ErrorPage from './ErrorPage';

const root = ReactDOM.createRoot(document.getElementById('root'));


const router = createBrowserRouter(
  [
    {
      path: '/',
      element: <Navbar />,
      errorElement:<ErrorPage/>,
      children: [
        {
          path: "/:N?/:M?/:orderBy?/:orderType?/:filters?",
          element: <Naslovna />,
          // loader:naslovnaLoader
        },
        {
          path: "login",
          element: <Login/>
        },
        {
          path: "signup",
          element: <SignUp />
        },
        {
          path: 'test/:N?/:M?/:orderBy?/:orderType?/:filters?',
          element: <Layout />,
          loader:layoutLoader
        },
        {
          path:'forgot',
          element:<ForgotPasswordPage></ForgotPasswordPage>
        },
        {
          path:'email',
          element:<EmailSentForgot></EmailSentForgot>
        },
        {
          path:'neka',
          // element:<App3></App3>
        },
        {
          path: '/profil/:username',
          // element:<ViewUser></ViewUser>
        },   
        {
    
          path:'planerzatrenera',
    
          element:<PlanerZaTrenera></PlanerZaTrenera>
    
        },
      ]
    }
  ]

   )
root.render(

  <Provider store = {store}>
  <AuthContextProvider>
      <ProSidebarProvider>
        <App>
        {/* <Navbar> */}
          <RouterProvider router={router}>

          </RouterProvider>
          {/* </Navbar> */}
      </App>
        
    
  </ProSidebarProvider>
  </AuthContextProvider>
  </Provider>

);


