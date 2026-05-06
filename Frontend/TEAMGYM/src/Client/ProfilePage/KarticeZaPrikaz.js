import KarticaOglasNova from "./KarticaOglasNova";
import './KarticaOglasNova.css';
import { useSelector,useDispatch } from "react-redux";
const KarticeZaPrikaz = ({oglasList}) =>{
    //const [oglasList,setOglasList]= useState([]);
    //console.log(oglasList);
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
}));
let data=localStorage.getItem('userState');
  let parsedData = JSON.parse(data);
  let id = parsedData.id;
  return (

    <>
    <div className="container grid grid--3-cols margin-right-md oglasiKartica" >
        {oglasList.map((oglas) => (
          <KarticaOglasNova  key={oglas.id} oglas={oglas} slika={oglas.slikeZaSlanje} />
        ))}
        </div>
      </>
    );
}
export default KarticeZaPrikaz;