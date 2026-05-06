import { useEffect, useReducer } from "react";
import Header from "./Komponente/Header/Header"
import Posts from "./Komponente/posts/Posts";
import Footer from "./Komponente/footer/Footer";
import Sidebar from "./Komponente/sidebar/Sidebar";
import SearchBar from "./Komponente/Searchbar/Searchbar";
import OglasStavka from "./Komponente/OglasStavka/OglasStavka"
import React from 'react'
import "./Naslovna.css"
const changeWindowWidth = 'change-window-width'
const actionChangeWindowWidth = { type: changeWindowWidth }
const ROOT_API_URL = "http://localhost:5105/"

export default function Naslovna()
{

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };
  
  const [showScrollButton, setShowScrollButton] = React.useState(false);
  
  const handleScroll = () => {
    if (window.pageYOffset > 300) {
      setShowScrollButton(true);
    } else {
      setShowScrollButton(false);
    }
  };
  
  React.useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  

    return (
        
        <div className="naslovna">
                <Header/>
                {/* <SearchBar /> */}
                <>
                <Posts></Posts>
                <Sidebar />
                {showScrollButton && (
  <button className="scroll-to-top-button" onClick={scrollToTop}>
    <i className="fas fa-chevron-up"></i>
  </button>
)}
      </>
            <Footer />
        </div>
        
    )
}