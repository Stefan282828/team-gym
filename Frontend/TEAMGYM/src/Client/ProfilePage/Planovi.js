// import React, { useEffect, useState } from 'react';
// import './Planovi.css';

// const Planovi = () => {
//   const [planovi, setPlanovi] = useState([]);

//   useEffect(() => {
//     fetchPlanovi();
//   }, []);

//   const fetchPlanovi = async () => {
//     try {
//       const response = await fetch('PUTANJA_DO_API-ja_ZA_DOHVAT_PLANOVA');
//       if (!response.ok) {
//         throw new Error('Neuspješan zahtjev za dohvaćanje planova.');
//       }
//       const data = await response.json();
//       setPlanovi(data);
//     } catch (error) {
//       console.error(error);
//     }
//   };

//   return (
//     <div className='planovi-container'>
//       <h1 className='planovi-heading'>Stranica za planove</h1>
//       <div className='planovi-list'>
//         {planovi.length > 0 ? (
//           <ul>
//             {planovi.map((plan) => (
//               <li key={plan.id}>
//                 <div className='planovi-item'>
//                   <h3 className='planovi-naziv'>{plan.naziv}</h3>
//                   <p className='planovi-tip-jela'>Tip jela: {plan.tipJela}</p>
//                   <p className='planovi-jelo'>Jelo: {plan.jelo}</p>
//                   <p className='planovi-kolicina'>Količina (gr): {plan.kolicina}</p>
//                   <p className='planovi-grupa-misica'>Grupa mišića: {plan.grupaMisica}</p>
//                   <p className='planovi-vezba'>Vežba: {plan.vezba}</p>
//                   <img className='planovi-slika' src={plan.slika} alt='Slika plana' />
//                 </div>
//               </li>
//             ))}
//           </ul>
//         ) : (
//           <p>Nema planova.</p>
//         )}
//       </div>
//     </div>
//   );
// };

// export default Planovi;

// import React, { useEffect, useState } from 'react';
// import './Planovi.css';

// const Planovi = () => {
//   const [planovi, setPlanovi] = useState([]);

//   useEffect(() => {
//     fetchPlanovi();
//   }, []);

//   const fetchPlanovi = async () => {
//     // Simulacija dohvatanja podataka iz baze
//     const data = [
//       {
//         id: 1,
//         naziv: 'Plan 1',
//         tipJela: 'Doručak',
//         jelo: 'Ovsena kaša sa voćem',
//         kolicina: '200',
//         grupaMisica: 'Noge',
//         vezba: 'Čučnjevi',
//         slika: 'https://example.com/slika1.jpg'
//       },
//       {
//         id: 2,
//         naziv: 'Plan 2',
//         tipJela: 'Ručak',
//         jelo: 'Piletina sa povrćem',
//         kolicina: '300',
//         grupaMisica: 'Leđa',
//         vezba: 'Veslanje',
//         slika: 'https://example.com/slika2.jpg'
//       },
//       {
//         id: 3,
//         naziv: 'Plan 3',
//         tipJela: 'Večera',
//         jelo: 'Losos sa krompirom',
//         kolicina: '250',
//         grupaMisica: 'Ruke',
//         vezba: 'Biceps pregib',
//         slika: 'https://example.com/slika3.jpg'
//       }
//     ];

//     setPlanovi(data);
//   };

//   return (
//     <div className='planovi-container'>
//       <h1 className='planovi-heading'>Stranica za planove</h1>
//       <div className='planovi-list'>
//         {planovi.length > 0 ? (
//           <div className='planovi-grid'>
//             {planovi.map((plan) => (
//               <div key={plan.id} className='planovi-card'>
//                 <img className='planovi-slika' src={plan.slika} alt='Slika plana' />
//                 <div className='planovi-content'>
//                   <h3 className='planovi-naziv'>{plan.naziv}</h3>
//                   <p className='planovi-tip-jela'>Tip jela: {plan.tipJela}</p>
//                   <p className='planovi-jelo'>Jelo: {plan.jelo}</p>
//                   <p className='planovi-kolicina'>Količina (gr): {plan.kolicina}</p>
//                   <p className='planovi-grupa-misica'>Grupa mišića: {plan.grupaMisica}</p>
//                   <p className='planovi-vezba'>Vežba: {plan.vezba}</p>
//                 </div>
//               </div>
//             ))}
//           </div>
//         ) : (
//           <p>Nema planova.</p>
//         )}
//       </div>
//     </div>
//   );
// };

// export default Planovi;

import React, { useEffect, useState } from 'react';
import './Planovi.css';

const Planovi = () => {
  const [planovi, setPlanovi] = useState([]);
  const [naziv, setNazivPlana] = useState('');

  useEffect(() => {
    fetchPlanovi();
  }, []);

  const fetchPlanovi = async () => {
    try {
      const response = await fetch(`http://localhost:5105/Planer/VratiPlanove?naziv=${naziv}`);
      if (!response.ok) {
        throw new Error('Error fetching planovi');
      }
      const data = await response.json();
      const modifiedData = data.map(plan => {
        const tipJelaNaziv = plan.TipJela ? plan.TipJela.Naziv : '';
        const grupaMisicaNaziv = plan.GrupaMisica ? plan.GrupaMisica.Naziv : '';
        const danNaziv = plan.Dan ? plan.Dan.Naziv : '';
        const razlikaKalorija = plan.RazlikaKalorija ? plan.RazlikaKalorija : '';
  
        const vezbe = plan.Vezbe && plan.Vezbe.length > 0 ? plan.Vezbe.map(v => v.Naziv) : [];
        const jela = plan.Jela && plan.Jela.length > 0 ? plan.Jela.map(j => j.Naziv) : [];
  
        return {
          ...plan,
          TipJelaNaziv: tipJelaNaziv,
          GrupaMisicaNaziv: grupaMisicaNaziv,
          DanNaziv: danNaziv,
          Vezbe: vezbe,
          Jela: jela,
          RazlikaKalorija: razlikaKalorija

        };
      });
      console.log(modifiedData);
      setPlanovi(modifiedData);
    } catch (error) {
      console.error(error);
    }
  };
  
  
  

  const handleNazivPlanaChange = (e) => {
    setNazivPlana(e.target.value);
  };

  const handlePrikaziPlanoveClick = () => {
    fetchPlanovi();
  };

  return (
    <div className='planovi-container'>
      <h1 className='planovi-heading'>Stranica za planove</h1>
      <div className='planovi-form'>
        <label htmlFor=''>Naziv plana:</label>
        <input
          type='text'
          id='naziv'
          value={naziv}
          onChange={handleNazivPlanaChange}
        />
        <button onClick={handlePrikaziPlanoveClick}>Prikaži planove</button>
      </div>
      <div className='planovi-list'>
        {planovi.length > 0 ? (
          <div className='planovi-grid'>
            {planovi.map((plan) => (
              <div key={plan.id} className='planovi-card'>
                <div className='planovi-content'>
                  <h3 className='planovi-naziv'>{plan.Naziv}</h3>
                  <p className='planovi-dan'>Dan: {plan.dan}</p>
                  <p className='planovi-tip-jela'>Tip jela: {plan.tipJelaNaziv}</p>
                  <p className='planovi-grupa-misica'>Grupa mišića: {plan.grupaMisicaNaziv}</p>
                  <p className='planovi-jela'>Jela: {plan.jela.map(j => j.naziv).join(', ')}</p>
                  <p className='planovi-vezbe'>Vežbe: {plan.vezbe.map(v => v.naziv).join(', ')}</p>
                  <p className='planovi-razlika-kalorija'>Razlika Kalorija: {plan.razlikaKalorija}</p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p>Nema planova.</p>
        )}
      </div>
    </div>
  );
};
export default Planovi;



