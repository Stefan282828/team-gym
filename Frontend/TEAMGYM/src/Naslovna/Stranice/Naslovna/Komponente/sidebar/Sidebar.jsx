import { Link } from "react-router-dom";
import "./sidebar.css";

export default function Sidebar() {
  return (
    <div className="sidebar">
      <div className="sidebarItem">
        <span className="sidebarTitle">ABOUT US</span>
        <img
          src="https://images.unsplash.com/photo-1619361728853-2542f3864532?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80"
          alt=""
        />
        <p>
          Laboris sunt aute cupidatat velit magna velit ullamco dolore mollit
          amet ex esse.Sunt eu ut nostrud id quis proident.
        </p>
      </div>
      <div className="sidebarItem">
        <span className="sidebarTitle">CATEGORIES</span>
        <ul className="sidebarList">
          <li className="sidebarListItem">
            <Link className="link" to="/posts?cat=Life">
              Swimming
            </Link>
          </li>
          <li className="sidebarListItem">
            <Link className="link" to="/posts?cat=Music">
              Fitness
            </Link>
          </li>
          <li className="sidebarListItem">
            <Link className="link" to="/posts?cat=Sport">
              Sport
            </Link>
          </li>
          <li className="sidebarListItem">
            <Link className="link" to="/posts?cat=Style">
              Food
            </Link>
          </li>
          <li className="sidebarListItem">
              <Link className="link" to="/Bodybuildingpage">
                Body Building
              </Link>
          </li>
          <li className="sidebarListItem">
            <Link className="link" to="/posts?cat=Atletic">
              Atletic
            </Link>
          </li>
        </ul>
      </div>
      <div className="sidebarItem">
        <span className="sidebarTitle">FOLLOW US</span>
        <div className="sidebarSocial">
          <a href="/"><i className="sidebarIcon fab fa-facebook-square"></i></a>
          <a href="/"><i className="sidebarIcon fab fa-instagram-square"></i></a>
          <a href="/"><i className="sidebarIcon fab fa-pinterest-square"></i></a>
          <a href="/"><i className="sidebarIcon fab fa-twitter-square"></i></a>
        </div>
      </div>
    </div>
  );
}
