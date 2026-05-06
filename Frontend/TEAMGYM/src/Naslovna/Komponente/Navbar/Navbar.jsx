import BannerLogo from "../../Res/Slike/Logo/logo_color_transparent_hres.png"
import "./Navbar.css"
import React from "react"
import NavBarContext from '../../Contexts/NavBarContext'
import { Outlet } from "react-router"
import { Link } from "react-router-dom"
import ConnectionContext from "../../Contexts/ConnectionContext"
import { useNavigate } from "react-router-dom"
import { useState } from "react";
import { useEffect } from "react";

export default function Navbar({children}) {
    const navigate = useNavigate();
    let token = localStorage.getItem('token');
    const color_secondary = '#ff3333';
    const [theme, setTheme] = useState('light');
    const toggleTheme = () => {
      if (theme === 'light') {
        setTheme('dark');
      } else {
        setTheme('light');
      }
    };
    useEffect(() => {
      document.body.className = theme;
    }, [theme]);
      

    const {connectionState,setConnectionState} = React.useContext(ConnectionContext)
    const handleLogout = () =>{
        localStorage.removeItem('token');
        localStorage.removeItem('page');
        localStorage.removeItem('userState');
        if (connectionState != null && typeof connectionState.close === 'function') {
            connectionState.close();
        } else {
            //window.location.reload();
        }
        setConnectionState(null);
        window.location.replace("http://localhost:3000/");
    }

    let menuItems = [];

    if(token) {
        menuItems = [
            <Link to="/test" className="mnavbar--link">Profil</Link>,
            <Link to="/" onClick={handleLogout} className="mnavbar--link">Logout</Link>
        ];
    } else {
        menuItems = [
            <Link to="/login" className="mnavbar--link">Login</Link>,
            <Link to="/signup" className="mnavbar--link">Sign up</Link>
        ];
    }

    return (
        <NavBarContext.Provider value={
            {
                opacityStyle: {opacity: '1'}, // Postavljamo početnu vrednost providnosti na 1
                navbarSetCollapsable: () => {}, // Prazna funkcija, ne koristi se u ovom slučaju
                navbarSetEnabled: () => {} // Prazna funkcija, ne koristi se u ovom slučaju
            }
        }>
            <nav className={`mnavbar ${theme === "dark" ? "dark" : "light"}`}>
                {/* <Link to='/'>
                    <img className="mnavbar--banner" src={BannerLogo} alt="Logo"></img>
                </Link> */}
                <Link to='/'>
                <i class="fa fa-home" aria-hidden="true"></i>
                </Link>
                {/* <div className="topLeft">
        <i className="topIcon fab fa-facebook-square"></i>
        <i className="topIcon fab fa-instagram-square"></i>
        <i className="topIcon fab fa-pinterest-square"></i>
        <i className="topIcon fab fa-twitter-square"></i>
      </div> */}
                <div className="mnavbar--menu-items">
                    {menuItems.map((item, index) => (
                        <React.Fragment key={index}>
                            {item}
                        </React.Fragment>
                    ))}
                </div>

                <div className={`mnavbar--theme-toggle ${theme === "dark" ? "dark" : "light"}`}>
                    <button button className="themeToggleBtn" onClick={toggleTheme}>
                        <i className="fas fa-adjust"></i>
                    </button>
                </div>
                {/* <ThemeToggle /> */}

            </nav>
            {/*  {children} */}
            <Outlet/>
        </NavBarContext.Provider>
    )
}
