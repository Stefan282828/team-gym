import { Sidebar, Menu, MenuItem, useProSidebar } from "react-pro-sidebar";
import HomeOutlinedIcon from "@mui/icons-material/HomeOutlined";
import PeopleOutlinedIcon from "@mui/icons-material/PeopleOutlined";
import ContactsOutlinedIcon from "@mui/icons-material/ContactsOutlined";
import CalendarTodayOutlinedIcon from "@mui/icons-material/ContactsOutlined";
import MenuOutlinedIcon from "@mui/icons-material/MenuOutlined";
import { useState } from "react";
import  './Layout.module.css';
import EditPage from "./EditPage";
import { useLoaderData, useNavigate } from "react-router-dom";
import { userActions } from "../store/user";
import { useSelector,useDispatch } from "react-redux";
import AdminPanelSettingsIcon from '@mui/icons-material/AdminPanelSettings';
import DataTable from "./Datatable";
import Neka from "./Neka";
import ModeEditIcon from '@mui/icons-material/ModeEdit';
import GavelIcon from '@mui/icons-material/Gavel';
import PedalBikeIcon from '@mui/icons-material/PedalBike';
import LogoutIcon from '@mui/icons-material/Logout';
import { useContext,useEffect } from "react";
import AuthContext from "../store/auth-context";
import AddModeratorIcon from '@mui/icons-material/AddModerator';
import TabelaModerator from './TabelaModerator';
import { FaUserCog } from 'react-icons/fa';
import PostaviOglas from '../../Plan/Komponente/PlanerZaTrenera';
import Plans from './Planovi'
import Treneri from './Treneri'
import { BiCalendarWeek } from 'react-icons/bi';
import { RiCalendar2Fill } from 'react-icons/ri';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import FitnessCenterOutlinedIcon from '@mui/icons-material/FitnessCenterOutlined';
import SupervisedUserCircleOutlinedIcon from '@mui/icons-material/SupervisedUserCircleOutlined';
export function layoutLoader({ params })
{
  const userState = localStorage.getItem('userState')
  const userStateObj = JSON.parse(userState)
  if (params.filters == undefined)
    params.filters = ''
  if (!params.filters.includes(`&userId=${userStateObj.id}`))
    params.filters += `&userId=${userStateObj.id}`
}

const Layout =() =>{
  let token2 = localStorage.getItem('token');
  const storedObj = JSON.parse(localStorage.getItem('userState'));
  const [oglasList,setOglasList]= useState([]);
  const navigate =useNavigate();
  useEffect(() => {
    if(storedObj)
    {
    const url = `http://localhost:5105/Ocena/VratiMtihNOcena/${encodeURIComponent(storedObj.id)}?M=${0}&N=${10}`;
    //console.log(user.id);
    fetch(url)
    .then(odgovor => odgovor.json())
    .then(odgovorTekst =>  {
          //console.log("ocene");
          //console.log(odgovorTekst);
          const formatiranaLista = odgovorTekst.lista.map((element) => {
            let dateString=element.datum;
            //console.log(dateString);
            const year = parseInt(dateString.substring(0, 4));
            const month = parseInt(dateString.substring(5, 7)) - 1; // Mesec treba biti umanjen za 1 jer meseci u Date objektu kreću od 0 (januar je 0, februar je 1, itd.)
              const day = parseInt(dateString.substring(8, 10));
            
// Kreiranje novog Date objekta
            const noviDatum = new Date(year, month, day);
            //console.log(noviDatum);
            return { ...element, datum: noviDatum };
            
          });
          
          setOglasList(formatiranaLista);
          //console.log(oglasList);
          })
          .catch((error) => {
            //console.log(error);
          });
    
    //console.log("Lista:");
      //console.log(oglasList);
    }
  }, []);
  
  //console.log(oglasList);
  const authCtx = useContext(AuthContext);
  const storedPage = localStorage.getItem('page');
const parsedPage = JSON.parse(storedPage);
  const [page, setPage] = useState(parsedPage);
  const dispatch=useDispatch();
  const user = useSelector(state =>({
    name:state.user.uname,
    surname:state.user.usurname,
    username:state.user.uusername,
    address:state.user.uaddress,
    email:state.user.uemail,
    phone:state.user.uphone,
    uplata:state.user.uuplata,
    role:state.user.urole,
    id:state.user.uid
  }));
  const fetchFavorites = (userId, M, N, orderBy, orderType) => {
    //console.log(userId);
    const url = `http://localhost:5105/Ocena/VratiMtihNOcena/${storedObj.id}?M=${M}&N=${N}`;
    
    fetch(url)
    .then(odgovor => odgovor.json())
    .then(odgovorTekst =>  {
          //console.log("ocene");
          //console.log(odgovorTekst);
          const formatiranaLista = odgovorTekst.lista.map((element) => {
            let dateString=element.datum;
            //console.log(dateString);
            const year = parseInt(dateString.substring(0, 4));
            const month = parseInt(dateString.substring(5, 7)) - 1; // Mesec treba biti umanjen za 1 jer meseci u Date objektu kreću od 0 (januar je 0, februar je 1, itd.)
              const day = parseInt(dateString.substring(8, 10));

// Kreiranje novog Date objekta
            const noviDatum = new Date(year, month, day);
            //console.log(noviDatum);
            return { ...element, datum: noviDatum };

            
          });
          
          setOglasList(formatiranaLista);
          //console.log(oglasList);
          })
          .catch((error) => {
            console.log(error);
          });
  };
  //console.log(user.name+" "+user.surname);
  const savedUserState=localStorage.getItem('userState');
  //console.log(savedUserState);
  if(savedUserState)
  {
    dispatch(userActions.setValues(JSON.parse(savedUserState)));
  }
  dispatch(userActions.getValues());
  //console.log(user.name+" "+user.surname+""+user.role);
  const[promenaUgovora,setPromenaUgovora]=useState(true);
  const [promenaTabela,setPromenaTabela]= useState(true);
  //console.log(page);
  const handlerUgovora = () =>{
    let obj={
      ugovori:"a",
      
      tabele:"",
      oglasi:"",
      korisnik:"2",
      ocene:"",
      izmene:"",
      moderator:"",
      planovi: ""
    }
    localStorage.setItem('page', JSON.stringify(obj));
    setPage({
      ugovori:"a",
      
      tabele:"",
      oglasi:"",
      korisnik:"2",
      ocene:"",
      izmene:"",
      moderator:"",
      planovi: ""
    });
  }

  const handlerTabela =() =>{
    let obj={
      ugovori:"",
      korisnik:"1",
      
      oglasi:"",
      tabela:"1",
      ocene:"",
      izmene:"",
      moderator:"",
      planovi: false
    }
    localStorage.setItem('page', JSON.stringify(obj));

    
    setPage({
      ugovori:"",
      korisnik:"1",
      
      oglasi:"",
      tabela:"1",
      ocene:"",
      izmene:"",
      moderator:"",
      planovi: ""
    });

  }
  //console.log("profilnasidebar");
  const [isPromena,SetPromena]=useState(true);
  const handlerOglasa = ()=>{
    let obj ={
      ugovori:"",
      korisnik:"1",
     
      oglasi:"1",
      tabele:"",
      ocene:"",
      izmene:"",
      moderator:"",
      planovi: ""
    }
    localStorage.setItem('page', JSON.stringify(obj));

    setPage({
      ugovori:"",
      korisnik:"1",
     
      oglasi:"1",
      tabele:"",
      ocene:"",
      izmene:"",
      moderator:"",
      planovi: ""
    })
  }
  const handler = ()=>{
    //console.log("2");
    let obj={
      ugovori:"",
     
      tabele:"",
      oglasi:"",
      korisnik:"2",
      ocene:"2",
      izmene:"",
      moderator:"",
      planovi: ""
    }
    localStorage.setItem('page', JSON.stringify(obj));
    setPage({
      ugovori:"",
      
      tabele:"",
      oglasi:"",
      korisnik:"2",
      ocene:"2",
      izmene:"",
      moderator:"",
      planovi: ""
    });
   

  }
  const handlerOcena = () =>{
    //console.log("2");
    let obj={
      ugovori:"",
      
      tabele:"",
      oglasi:"",
      korisnik:"2",
      ocene:"2",
      izmene:"",
      moderator:"",
      planovi: ""
    };
    localStorage.setItem('page', JSON.stringify(obj));
    setPage({
      ugovori:"",
      
      tabele:"",
      oglasi:"",
      korisnik:"2",
      ocene:"2",
      izmene:"",
      moderator:"",
      planovi: ""
    });

  }
  const handlerIzmena = () =>{
    //console.log("2");
    let obj={
      ugovori:"",
      
      tabele:"",
      oglasi:"",
      korisnik:"2",
      ocene:"",
      izmene:"2",
      moderator:"",
      planovi: ""
    };
    localStorage.setItem('page', JSON.stringify(obj));
    setPage({
      ugovori:"",
      
      tabele:"",
      oglasi:"",
      korisnik:"2",
      ocene:"",
      izmene:"2",
      moderator:"",
      planovi: ""
    });
    //console.log("posle");
    //console.log(page);


  }
  let navigacija = useNavigate();
  const routeChange = () =>{
    let path = `/`;
    navigacija(path);
    //console.log("hahahah");
  }
  
const handlerLogout = () =>{
  authCtx.logout();
  //console.log(authCtx.token);

  dispatch(userActions.resetValues());
  //console.log(userActions.getValues());

  // Remove user state from localStorage
  localStorage.removeItem("userState");
  localStorage.removeItem('token');
  localStorage.removeItem("email");
  localStorage.removeItem("page");
  navigate('/');
}
const handlerModerator = () => {
  let obj = {
    ugovori: "",
    
    tabele: "",
    oglasi: "",
    korisnik: "2",
    ocene: "",
    izmene: "",
    moderator: "1", // Postavite moderator na "1" umesto "2"
    planovi: ""
  };
  localStorage.setItem('page', JSON.stringify(obj));
  setPage(obj);
}

const handlerModerator2 = () => {
  let obj = {
    ugovori: "",
    
    tabele: "",
    oglasi: "",
    korisnik: "2",
    ocene: "",
    izmene: "",
    moderator: "2",
    planovi: ""
  };
  localStorage.setItem('page', JSON.stringify(obj));
  setPage(obj);
}

const handlerPlanovi = () => {
  let obj = {
    ugovori: "",
    
    tabele: "",
    oglasi: "",
    korisnik: "2",
    ocene: "",
    izmene: "",
    moderator: "",
    planovi: "2"
  };
  localStorage.setItem('page', JSON.stringify(obj));
  setPage(obj);
}

const handlerTreneri = () => {
  let obj = {
    ugovori: "",
    
    tabele: "",
    oglasi: "",
    korisnik: "2",
    ocene: "",
    izmene: "",
    moderator: "",
    planovi: "",
    treneri: "2"
  };
  localStorage.setItem('page', JSON.stringify(obj));
  setPage(obj);
}

const handlerMoji = () =>{
  let obj ={
  ugovori:"",
  
  tabele:"",
  oglasi:"",
  korisnik:"",
  ocene:"",
  izmene:"",
  moderator:"",
  planovi: ""
}
  localStorage.setItem('page', JSON.stringify(obj));
  setPage({
    ugovori:"",
    
    tabele:"",
    oglasi:"",
    korisnik:"",
    ocene:"",
    izmene:"",
    moderator:"",
    planovi: ""
  });
  }


  const loaderData = useLoaderData();
  //console.log(loaderData)

  const { collapseSidebar } = useProSidebar();
    if(savedUserState)
    {  
  return (
      <>
      
      <div id="app" style={({ height: "100vh" }, { display: "flex" })}>
        <Sidebar style={{ height: "100vh", backgroundColor:"#FFFFFF",position:'sticky',top:'60px', marginTop: '15%' }}>
        <Menu>
          {/* <MenuItem
            // icon={<MenuOutlinedIcon />}
            // onClick={() => {
            //   collapseSidebar();
            // }}
           // style={{ textAlign: "center" }}
          //>
            {" "} */}
            
            {/* <h3>Profile</h3> */}
          {/* </MenuItem> */}
          <MenuItem icon={<HomeOutlinedIcon></HomeOutlinedIcon>}onClick={routeChange}>Home page</MenuItem>
          <MenuItem icon={<PeopleOutlinedIcon />} onClick={handlerMoji}>Personal info</MenuItem>
          {/* <MenuItem icon={<PedalBikeIcon />}onClick={handlerOglasa}>Oglasi koje pratim</MenuItem>
          <MenuItem icon={<GavelIcon />}onClick={handlerUgovora}>Ugovori</MenuItem> */}
          {/* <MenuItem icon={<CalendarTodayOutlinedIcon />}>O nama</MenuItem> */}
          {/* <MenuItem icon={<ContactsOutlinedIcon />}onClick={handlerOcena}>Ocene</MenuItem> */}
          {/* <MenuItem icon = {<SettingsIcon></SettingsIcon>}>Settings</MenuItem> */}
          <MenuItem icon = {<ModeEditIcon></ModeEditIcon>}onClick={handlerIzmena}>Change data</MenuItem>
          {user.role=="User"?(<MenuItem icon={<FitnessCenterOutlinedIcon />} onClick={handlerPlanovi}>Planovi</MenuItem>):<></>}
          {user.role=="User"?(<MenuItem icon={<SupervisedUserCircleOutlinedIcon />} onClick={handlerTreneri}>Treneri</MenuItem>):<></>}

          {user.role=="Admin"?(<MenuItem icon ={<AdminPanelSettingsIcon></AdminPanelSettingsIcon>}onClick={handlerTabela}>Admin Settings</MenuItem>):<></>}
          {user.role=="Moderator"?(<MenuItem icon ={<FaUserCog></FaUserCog>}onClick={handlerModerator}>Trainer Settings</MenuItem>):<></>}
          {user.role=="Moderator"?(<MenuItem icon ={<RiCalendar2Fill></RiCalendar2Fill>}onClick={handlerModerator2}>PLanner</MenuItem>):<></>}

          {/* {user.role=="Moderator"?(<MenuItem icon={<FitnessCenterOutlinedIcon />} onClick={handlerPlanovi}>Planovi</MenuItem>):<></>} */}

          <MenuItem icon = {<LogoutIcon></LogoutIcon>}onClick={handlerLogout}>Logout</MenuItem>
        </Menu>
      </Sidebar>
      <main style={{ width: '100%', height: '100%' }}>
        {page.tabele==""?(<></>):<DataTable></DataTable>}
        {page.korisnik!=""?(<></>):<Neka handlerIzmena={handlerIzmena} loaderData={loaderData}></Neka>}
        {page.izmene==""?(<></>):<EditPage></EditPage>}
        {page.moderator === "1" ? <TabelaModerator /> : null}
        {page.moderator === "2" ? <PostaviOglas /> : null}
        {console.log(page.planovi)}
        {page.planovi=="" ? (<></>) : <Plans />}
        {page.treneri ? <Treneri /> : null}
        
      </main>
      </div>
      </>
    );
          }
          else{
            return<div></div>
          }
}
export default Layout;