
import MainLogo from "../../../../Res/Slike/Logo/logo_color_transparent_hres.png"
import React from "react"
import "./Header.css"

export default function Header(props)
{
    const mStyle = {
        opacity: "1"
    }
    const [opacity, setOpacity] = React.useState(mStyle)

    function headerOnScroll()
    {
        const y = window.scrollY
        const newOpacity = Math.max((125-y/4) / 100, 0)
        setOpacity({
            opacity:newOpacity.toString()
        })
        
    } 

    React.useEffect(
        () =>
        {
            window.addEventListener("scroll", headerOnScroll)
            return ()=>window.removeEventListener("scroll",headerOnScroll)
        },[]
    )
    return (
    // <header className="header" style ={opacity}>
    //     <img className="header--logo" src={MainLogo} />
    //     <h1 className="header--about">Dobrodošli na razglasnu tablu Srbije.</h1>
    // </header>
    <div className="header">
      <div className="headerTitles">
        <span className="headerTitleSm">Fitness & Health</span>
        <span className="headerTitleLg">TEAMGYM</span>
      </div>
      <img
        className="headerImg"
        src="https://images.unsplash.com/photo-1580086319619-3ed498161c77?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1169&q=80"
        alt=""
      />
    </div>
    )
}