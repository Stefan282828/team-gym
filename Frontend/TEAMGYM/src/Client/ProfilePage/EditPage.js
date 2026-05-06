import './EditPage.css';
import { userActions } from "../store/user";
import { useSelector,useDispatch } from "react-redux";
import { Link } from 'react-router-dom';
import { useRef,useContext, useState } from 'react';
import AuthContext from '../store/auth-context';
import PopUpModal from '../LoginPage/PopUpModal';
import defaultImage from './istockphoto-1300845620-612x612.jpg';
const EditPage = () =>{
  const[errorPop,setErrorPop]=useState();

  const validatePassword = (password) => {
    // Provera da li lozinka sadrži cifru, veliko slovo i broj
    const hasDigit = password.includes("0") || password.includes("1") || password.includes("2") || password.includes("3") || password.includes("4") || password.includes("5") || password.includes("6") || password.includes("7") || password.includes("8") || password.includes("9");
    const hasUppercase = /[A-Z]/.test(password);
    const hasNumber = /[0-9]/.test(password);
    const hasLength =password.length>7;
          // Vraćanje rezultata validacije
    return hasDigit && hasUppercase && hasNumber && hasLength;
  };
  const authCtx = useContext(AuthContext);
 let token= localStorage.getItem('token');
 //console.log(token);
  const ImeRef = useRef();
  const PrezimeRef=useRef();
  const TelefonRef=useRef();
  const AdresaRef=useRef();
  const sifraRef=useRef();
  const novaSifraRef=useRef();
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
    slika:state.user.uslika,
    id:state.user.uid
    //<span className="text-black-50">veljkoveljovic13@gmail.com</span>
  }));
  let savedUserState=localStorage.getItem('userState');
  //console.log(user.slika);
  //console.log(savedUserState);
  if(savedUserState)
  {
    dispatch(userActions.setValues(JSON.parse(savedUserState)));
  }

  //console.log(user.name+" "+user.surname+""+user.role);
const handlerIzmena = ()=>{
  let proba =-1;
  const ime = ImeRef.current.value;
  const prezime = PrezimeRef.current.value;
  const telefon = TelefonRef.current.value;
  const adresa = AdresaRef.current.value;
  const isImeValid = ime.length > 3 && !/\d/.test(ime);
  const isPrezimeValid = prezime.length > 3 && !/\d/.test(prezime);
  const isAdresaValid = adresa.length > 5 && /\d/.test(adresa);
  const isTelefonValid = /^\d+$/.test(telefon) && telefon.length>7;
  if(isImeValid || isPrezimeValid || isAdresaValid || isTelefonValid)
  {
    //console.log("PROMENAAA");
    //console.log(AdresaRef.current.value);
  fetch("http://localhost:5105/Authentication/UpdateUser/"+ user.username + "/" + ImeRef.current.value + "/" + PrezimeRef.current.value + "/" + AdresaRef.current.value + "/" + TelefonRef.current.value, {
    method: "PUT", // HTTP metoda koja se koristi za zahtev
    headers: {
      "Authorization":`Bearer ${token}`,
      "Content-Type": "application/json", // Tip sadržaja koji se šalje
    },
    body: JSON.stringify({
      // Objekat koji se šalje kao sadržaj
     
    }),
  }).then(odgovorTekst=>{
    if(odgovorTekst.ok)
    {
      proba =1;
      //let updateUser = JSON.parse(localStorage.getItem('userState'));
      let updatedUserState={};
        updatedUserState = {
          name:ImeRef.current.value,
          surname:PrezimeRef.current.value,
          username:user.username,
          address: AdresaRef.current.value,
          email:user.email,
          phone:TelefonRef.current.value,
          uplata:user.uplata,
          role:user.role,
          slika:user.slika,
          id:user.id
      
      }
      alert("Uspešno ste izmenili podatke!");
      localStorage.setItem('userState',JSON.stringify(updatedUserState));
    //   setErrorPop({
    //   title:"Uspešno ste izmenili svoje podatke",
    //   message:"",
    //  });
    }
    else
    {
      setErrorPop({
        title:"Došlo je do greške",
        message:""
       });
    }
    
  }) .catch((error) => {
    //console.log(error);
  });
  if(proba ==1)
  {
  //console.log(savedUserState);
  //console.log(savedUserState.id);
    let obj ={
    name:ImeRef.current.value,
  surname:PrezimeRef.current.value,
  username:user.username,
  address: AdresaRef.current.value,
  email:user.email,
  phone:TelefonRef.current.value,
  uplata:user.uplata,
  role:user.role,
  slika:user.slika,
  id:user.id
  }
  // let jsonStr=JSON.stringify(obj);
  // localStorage.setItem("userState",jsonStr);
  // dispatch(userActions.setValues(JSON.parse(jsonStr)));
}
}
else
{
  setErrorPop({
    title:"Greška",
    message:"Nažalost došlo je do greške. Proverite podatke opet i pokušajte ponovo."
   });
}
}
const handlerSifre = () =>{
  const newPassword = sifraRef.current.value;
  const isPasswordValid = validatePassword(newPassword);
  const newPassword2 = novaSifraRef.current.value;
  const isPasswordValid2 = validatePassword(newPassword2);
  if(isPasswordValid && isPasswordValid2 && newPassword===newPassword2)
  {
  fetch("http://localhost:5105/Authentication/IzmeniSifru/"+ user.username + "/"+sifraRef.current.value, {
    method: "PUT", // HTTP metoda koja se koristi za zahtev
    headers: {
      "Authorization":`Bearer ${token}`,
      "Content-Type": "application/json", // Tip sadržaja koji se šalje
    },
    body: JSON.stringify({
      // Objekat koji se šalje kao sadržaj
     
    }),
  }).then(odgovorTekst=>{
  
    //console.log(odgovorTekst);
  }) .catch((error) => {
    //console.log(error);
  });
    sifraRef.current.value = "";
    novaSifraRef.current.value = "";
    alert("uspesno ste promenili sifru!");
}
else
{
  setErrorPop({
    title:"Greška",
    message:"Nažalost došlo je do greške. Proverite da li Vaša nova lozinka sadrži veliko slovo, cifru i da ima više od 7 karaktera, takođe proverite da li se lozinke poklapaju."
   });
}
}
const errorHandler = () =>{
  setErrorPop(null);
}
// style={{backgroundColor: '#656565'}}
return (
  <section style={{ backgroundColor: "#656565" }}>
  {/* <div className="container rounded mt-5 mb-5" style={{ width: '100%', height: '100%' }}> */}
  {/* {errorPop ? <PopUpModal title={errorPop.title} message={errorPop.message} onConfirm={errorHandler} /> : null} */}
  <div className="row d-flex justify-content-center">
    <div className="col-md-3">
      <div className="d-flex flex-column align-items-center text-center p-3 py-5" style={{ backgroundColor: '#CACACA', borderRadius: '10px', marginTop: '40px' }}>
      <p className="text-muted mb-2" style={{marginTop:'-20px'}}>TEAMGYM</p>
        {user.slika ? (
          <img className="mt-5" style={{ width: "200px", height: "210px" }} src={`data:image/jpeg;base64, ${user.slika}`} />
        ) : (
          <img className="mt-5" style={{ width: "200px", height: "210px" }} src={defaultImage} />
        )}

        <span className="font-weight-bold" style={{ marginTop: '20px' }}>{user.username}</span>
        <span className="text-black-50" style={{ marginLeft: '10px' }}>{user.email}</span>
        <span> </span>
      </div>
    </div>
  </div>

  <div className="row mt-3 d-flex justify-content-center">
    <div className="col-md-9">
      <div className="d-flex flex-column align-items-center justify-content-center" style={{ height: '100%', backgroundColor: '#CACACA', borderRadius: '10px' }}>
        <div className="p-3 py-5" style={{ width: '60%' }}>
          <h4 className="text-center mb-4" style={{ color: 'lightcoral' }}>Update your account</h4>
          <div className="row mt-2">
            <div className="col-md-12"><label className="labels">Ime</label><input type="text" className="form-control" defaultValue={user.name} ref={ImeRef} /></div>
            <div className="col-md-12"><label className="labels">Prezime</label><input type="text" className="form-control" defaultValue={user.surname} ref={PrezimeRef} /></div>
          </div>
          <div className="row mt-3">
            <div className="col-md-12"><label className="labels">Telefon</label><input type="text" className="form-control" defaultValue={user.phone} ref={TelefonRef} /></div>
            <div className="col-md-12"><label className="labels">Adresa</label><input type="text" className="form-control" defaultValue={user.address} ref={AdresaRef} /></div>
          </div>
          <div className="col-md-12"><label className="labels">Email</label><input type="text" className="form-control" defaultValue={user.email} disabled={true} /></div>
          <div className="mt-5 text-center"><button className="btn btn-danger" type="button" onClick={handlerIzmena}>Update</button></div>
        </div>
      </div>
    </div>
  </div>

  <div className="row mt-3 d-flex justify-content-center">
  <div className="col-md-9">
    <div className="d-flex flex-column align-items-center justify-content-center" style={{ height: '100%', backgroundColor: '#CACACA', borderRadius: '10px' }}>
      <div className="p-3 py-5" style={{ width: '60%' }}>
        <h4 className="text-center mb-4" style={{ color: 'lightcoral' }}>Change your password</h4>
        <div className="row mt-2">
          <div className="col-md-12"><label className="labels">Nova Sifra</label><input type="text" className="form-control" placeholder="nova sifra" ref={sifraRef} /></div>
        </div>
        <div className="row mt-3">
          <div className="col-md-12"><label className="labels">Potvrdi sifru</label><input type="text" className="form-control" placeholder="potvrdi novu sifru" ref={novaSifraRef} /></div>
        </div>
        <div className="mt-5 text-center"><button className="btn btn-danger" type="button" onClick={handlerSifre}>Change Password</button></div>
      </div>
    </div>
  </div>
</div>
{/* </div> */}
</section>
);

}
export default EditPage;