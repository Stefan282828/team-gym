import { useProSidebar } from "react-pro-sidebar";
import  './Layout.module.css';
import { useSelector,useDispatch } from "react-redux";
import React from "react";
import defaultImage from './istockphoto-1300845620-612x612.jpg';
import KarticeZaPrikaz from "./KarticeZaPrikaz";
import { Link } from "react-router-dom";
import PaginationContext from "../../Naslovna/Contexts/PaginationContext";

const Neka = (props) =>{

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
    slika:state.user.uslika
    //<span className="text-black-50">veljkoveljovic13@gmail.com</span>
  }));
  let obj= localStorage.getItem('userState');

  let parsed = JSON.parse(obj);
  const { collapseSidebar } = useProSidebar();
  const handlerStranica = () =>{
    props.handlerIzmena();
  }
  const { oglasNiz, trenutnaStranica,ukupanBr,filters,brojOglasa,filterString } = props.loaderData
  if (ukupanBr != undefined)
  {
      localStorage.setItem('profilnaUkupanBr', ukupanBr)
      localStorage.setItem('profilnaFilterString', filterString)
  }
  const [ukupanBrState, setUkupanBrState] = React.useState(ukupanBr)
  React.useEffect(() =>
    {
        async function temp()
        {
                
            if (ukupanBr == undefined)
            {
              const localStorageUkupanBr = localStorage.getItem('profilnaUkupanBr')
              const localStorageFilterString = localStorage.getItem('profilnaFilterString')
              //console.log('localStorageUkupanBr = '+localStorageUkupanBr)
              if (localStorageUkupanBr != undefined&&localStorageFilterString!=undefined&&localStorageFilterString===filterString)
                  setUkupanBrState(localStorageUkupanBr)
                else
                {
                    const res = await fetch('http://localhost:5105/Oglas/PrebrojiOglaseZaFiltere',         {
                            method: "POST",
                            headers:
                            {
                                "Content-Type":"application/json"
                            },
                            body: JSON.stringify(
                                filters
                            )
                        }) 
                        const result = await res.text()
                        if (!res.ok)
                        {
                            //console.log(result)
                            return
                        }
                        else
                        {
                            const newUkupanBr = Number.parseInt(result)
                            localStorage.setItem('profilnaUkupanBr', ukupanBr)
                            localStorage.setItem('profilnaFilterString', filterString)
                            setUkupanBrState(newUkupanBr)
                        }
                    }
                }
            else
                setUkupanBrState(ukupanBr)
        }
        
        temp()
    },[ukupanBr])
    return(
      <body className="neka-body">
    
    <section style={{ backgroundColor: "#656565" }}>
    <div className="container py-5">
    
      <div className="row">
        <div className="col-lg-12">
        {/*POCETAK*/}<div className="container">
  <div className="row justify-content-center">
    <div className="col-md-3"> {/* Promenjeno na col-md-6 za polovinu širine */}
      <div className="card mb-4">
        <div className="card-body text-center" style={{backgroundColor: '#CACACA', borderRadius: '10px'}}>
        <p className="text-muted mb-2">Fitness & Health</p>
          <img
            src={user.slika ? `data:image/jpeg;base64, ${user.slika}` : defaultImage}
            alt="avatar"
            className="img-fluid"
            style={{ width: 200, height: 220 }}
          />
          <h5 className="my-3">{user.username}</h5>
          <p className="text-muted mb-1">TEAMGYM</p>
          {/* <p className="text-muted mb-4">Adresa: {user.address}</p> */}
          <div className="d-flex justify-content-center mb-2" style={{ marginTop: '20px'}}>
            <button
              type="button"
              className="btn"
              style={{ borderColor: 'lightcoral', color: 'lightcoral', marginRight: '15px'}}
              onMouseOver={(e) => {
                e.target.style.backgroundColor = 'lightcoral';
                e.target.style.color = '#ffffff';
              }}
              onMouseOut={(e) => {
                e.target.style.backgroundColor = '#ffffff';
                e.target.style.color = 'lightcoral';
              }}
            >
              Update
            </button>
            {/* <Link to="/chat/0">
              <button
                type="button"
                className="btn"
                style={{ borderColor: 'teal', color: 'teal' }}
                onMouseOver={(e) => {
                  e.target.style.backgroundColor = 'teal';
                  e.target.style.color = '#ffffff';
                }}
                onMouseOut={(e) => {
                  e.target.style.backgroundColor = '#ffffff';
                  e.target.style.color = 'teal';
                }}
              >
                Inbox
              </button>
            </Link> */}
          </div>
        </div>
      </div>
    </div>
  </div>
</div>
{/*KRAJ*/}
          {/* <div className="card mb-4 mb-lg-0">
            <div className="card-body p-0">
              <ul className="list-group list-group-flush rounded-3">
                <li className="list-group-item d-flex justify-content-between align-items-center p-3">
                  <i className="fas fa-globe fa-lg text-warning" />
                  <p className="mb-0">https://mdbootstrap.com</p>
                </li>
                <li className="list-group-item d-flex justify-content-between align-items-center p-3">
                  <i
                    className="fab fa-github fa-lg"
                    style={{ color: "#333333" }}
                  />
                  <p className="mb-0">mdbootstrap</p>
                </li>
                <li className="list-group-item d-flex justify-content-between align-items-center p-3">
                  <i
                    className="fab fa-twitter fa-lg"
                    style={{ color: "#55acee" }}
                  />
                  <p className="mb-0">@mdbootstrap</p>
                </li>
                <li className="list-group-item d-flex justify-content-between align-items-center p-3">
                  <i
                    className="fab fa-instagram fa-lg"
                    style={{ color: "#ac2bac" }}
                  />
                  <p className="mb-0">mdbootstrap</p>
                </li>
                <li className="list-group-item d-flex justify-content-between align-items-center p-3">
                  <i
                    className="fab fa-facebook-f fa-lg"
                    style={{ color: "#3b5998" }}
                  />
                  <p className="mb-0">mdbootstrap</p>
                </li>
              </ul>
            </div>
          </div> */}
        </div>
        <div className="col-lg-12">
          <div className="card mb-4">
            <div className="card-body">
              <div className="row">
                <div className="col-sm-3">
                  <p className="mb-0">Ime</p>
                </div>
                <div className="col-sm-9">
                  <p className="text-muted mb-0">{user.name}</p>
                </div>
              </div>
              <hr />
              <div className="row">
                <div className="col-sm-3">
                  <p className="mb-0">Prezime</p>
                </div>
                <div className="col-sm-9">
                  <p className="text-muted mb-0">{user.surname}</p>
                </div>
              </div>
              <hr />
              <div className="row">
                <div className="col-sm-3">
                  <p className="mb-0">Email</p>
                </div>
                <div className="col-sm-9">
                  <p className="text-muted mb-0">{user.email}</p>
                </div>
              </div>
              <hr />
              <div className="row">
                <div className="col-sm-3">
                  <p className="mb-0">Telefon</p>
                </div>
                <div className="col-sm-9">
                  <p className="text-muted mb-0">{user.phone}</p>
                </div>
              </div>
              <hr />
              <div className="row">
                <div className="col-sm-3">
                  <p className="mb-0">Adresa</p>
                </div>
                <div className="col-sm-9">
                  <p className="text-muted mb-0">{user.address}</p>
                </div>
              </div>
              {/* odavde pocinje moje */}
              {/* <hr />
              <div className="row">
                <div className="col-sm-3">
                  <p className="mb-0">Visina</p>
                </div>
                <div className="col-sm-9">
                  <p className="text-muted mb-0">{user.address}</p>
                </div>
              </div>
              <hr />
              <div className="row">
                <div className="col-sm-3">
                  <p className="mb-0">Tezina</p>
                </div>
                <div className="col-sm-9">
                  <p className="text-muted mb-0">{user.address}</p>
                </div>
              </div>
              <hr />
              <div className="row">
                <div className="col-sm-3">
                  <p className="mb-0">Cilj</p>
                </div>
                <div className="col-sm-9">
                  <p className="text-muted mb-0">{user.address}</p>
                </div>
              </div> */}
            </div>
          </div>
          <div className="row">
            <div className="col-md-12">
              <div className="card mb-4 mb-md-0">
                <div className="card-body">
                  <p className="mb-4">
                    <span className="text-primary font-italic me-1">
                      Statistika
                    </span>{" "}
                    o klijentu
                  </p>
                  <p className="mb-1" style={{ fontSize: ".77rem" }}>
                      Visina
                  </p>
                  <div className="progress rounded" style={{ height: 5 }}>
                    <div
                      className="progress-bar"
                      role="progressbar"
                      style={{ width: "80%" }}
                      aria-valuenow={80}
                      aria-valuemin={0}
                      aria-valuemax={100}
                    />
                  </div>
                  <p className="mt-4 mb-1" style={{ fontSize: ".77rem" }}>
                    Tezina
                  </p>
                  <div className="progress rounded" style={{ height: 5 }}>
                    <div
                      className="progress-bar"
                      role="progressbar"
                      style={{ width: "72%" }}
                      aria-valuenow={72}
                      aria-valuemin={0}
                      aria-valuemax={100}
                    />
                  </div>
                  <p className="mt-4 mb-1" style={{ fontSize: ".77rem" }}>
                    Godine
                  </p>
                  <div className="progress rounded" style={{ height: 5 }}>
                    <div
                      className="progress-bar"
                      role="progressbar"
                      style={{ width: "89%" }}
                      aria-valuenow={89}
                      aria-valuemin={0}
                      aria-valuemax={100}
                    />
                  </div>
                  <p className="mt-4 mb-1" style={{ fontSize: ".77rem" }}>
                    Mobile Template
                  </p>
                  <div className="progress rounded" style={{ height: 5 }}>
                    <div
                      className="progress-bar"
                      role="progressbar"
                      style={{ width: "55%" }}
                      aria-valuenow={55}
                      aria-valuemin={0}
                      aria-valuemax={100}
                    />
                  </div>
                  <p className="mt-4 mb-1" style={{ fontSize: ".77rem" }}>
                    Backend API
                  </p>
                  <div className="progress rounded mb-2" style={{ height: 5 }}>
                    <div
                      className="progress-bar"
                      role="progressbar"
                      style={{ width: "66%" }}
                      aria-valuenow={66}
                      aria-valuemin={0}
                      aria-valuemax={100}
                    />
                  </div>
                </div>
              </div>
            </div>
            {/* <div className="col-md-6">
              <div className="card mb-4 mb-md-0">
                <div className="card-body">
                  <p className="mb-4">
                    <span className="text-primary font-italic me-1">
                      assigment
                    </span>{" "}
                    Project Status
                  </p>
                  <p className="mb-1" style={{ fontSize: ".77rem" }}>
                    Web Design
                  </p>
                  <div className="progress rounded" style={{ height: 5 }}>
                    <div
                      className="progress-bar"
                      role="progressbar"
                      style={{ width: "80%" }}
                      aria-valuenow={80}
                      aria-valuemin={0}
                      aria-valuemax={100}
                    />
                  </div>
                  <p className="mt-4 mb-1" style={{ fontSize: ".77rem" }}>
                    Website Markup
                  </p>
                  <div className="progress rounded" style={{ height: 5 }}>
                    <div
                      className="progress-bar"
                      role="progressbar"
                      style={{ width: "72%" }}
                      aria-valuenow={72}
                      aria-valuemin={0}
                      aria-valuemax={100}
                    />
                  </div>
                  <p className="mt-4 mb-1" style={{ fontSize: ".77rem" }}>
                    One Page
                  </p>
                  <div className="progress rounded" style={{ height: 5 }}>
                    <div
                      className="progress-bar"
                      role="progressbar"
                      style={{ width: "89%" }}
                      aria-valuenow={89}
                      aria-valuemin={0}
                      aria-valuemax={100}
                    />
                  </div>
                  <p className="mt-4 mb-1" style={{ fontSize: ".77rem" }}>
                    Mobile Template
                  </p>
                  <div className="progress rounded" style={{ height: 5 }}>
                    <div
                      className="progress-bar"
                      role="progressbar"
                      style={{ width: "55%" }}
                      aria-valuenow={55}
                      aria-valuemin={0}
                      aria-valuemax={100}
                    />
                  </div>
                  <p className="mt-4 mb-1" style={{ fontSize: ".77rem" }}>
                    Backend API
                  </p>
                  <div className="progress rounded mb-2" style={{ height: 5 }}>
                    <div
                      className="progress-bar"
                      role="progressbar"
                      style={{ width: "66%" }}
                      aria-valuenow={66}
                      aria-valuemin={0}
                      aria-valuemax={100}
                    />
                  </div>
                </div>
              </div>
            </div> */}
          </div>
        </div>
      </div>
          <PaginationContext.Provider value={
            {
              trenutnaStranica: trenutnaStranica,
              ukupanBr: ukupanBrState,
              currentFilters:filters,
              brojOglasa:brojOglasa
          }
          }>
          {/* <KarticeZaPrikaz oglasList={oglasNiz}></KarticeZaPrikaz> */}
          </PaginationContext.Provider>
    </div>
    
</section>
</body>
    )}
    export default Neka;