import React, { useState, useEffect } from 'react';
import './Treneri.css';

const Treneri = () => {
  const [treners, setTreners] = useState([]);
  const [selectedTrener, setSelectedTrener] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [selectedOption, setSelectedOption] = useState(null);
  const [showConfirmationModal, setShowConfirmationModal] = useState(false);

  useEffect(() => {
    fetchTrainerUsers();
  }, []);

  const platiTreneru = async (email, usluga) => {
    try {
      const response = await fetch(`http://localhost:5105/Authentication/PlatiTreneru/${email}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ usluga }),
      });

      if (!response.ok) {
        throw new Error('Greška prilikom plaćanja trenera.');
      }

      const data = await response.json();
      console.log(data); // Uplata je uspešno izvršena.
      alert('Uplata je uspešno izvršena.');
    } catch (error) {
      console.error('Greška prilikom plaćanja trenera:', error);
    }
  };

  const fetchTrainerUsers = async () => {
    try {
      const response = await fetch('http://localhost:5105/Authentication/VratiTrenere');
      if (!response.ok) {
        throw new Error('Greška prilikom dobavljanja trenera.');
      }
      const data = await response.json();
      setTreners(data);
    } catch (error) {
      console.error('Greška prilikom dobavljanja trenera:', error);
    }
  };

  const handleZakaziTrening = (trener) => {
    console.log('Kliknuto na dugme "Zakaži trening"');
    setSelectedTrener(trener);
    setShowModal(true);
  };

  const handlePlati = (usluga) => {
    console.log('Kliknuto na dugme "Plati"');
    console.log('Izabrana usluga:', usluga);
    platiTreneru(selectedTrener.email, usluga);
    setShowConfirmationModal(true);
    setShowModal(false);
  };

  const handleCloseModal = () => {
    console.log('Kliknuto na dugme "Zatvori"');
    setShowModal(false);
    setSelectedOption(null);
    setShowConfirmationModal(false);
  };

  const handlePotvrdiPlacanje = () => {
    console.log('Kliknuto na dugme "Potvrdi placanje"');
    setShowConfirmationModal(false);
    setSelectedTrener(null);
    setSelectedOption(null);
  };

  const handleOptionModalClose = () => {
    console.log('Kliknuto na dugme "Zatvori" (prozor za izbor opcija)');
    setShowModal(false);
    setSelectedOption(null);
  };

  return (
    <div className="treneri-container">
      {treners.map((trener) => (
        <div key={trener.id} className="trener-card">
          {/* <div className="trener-image-container">
            <img src={trener.slika} alt="Slika trenera" className="trener-image" />
          </div> */}
          <div className="trener-info-container">
            <div className="trener-info">
              <h3>{trener.ime} {trener.prezime}</h3>
              {/* <p><strong>Username:</strong> {trener.username}</p> */}
              <p><strong>Email:</strong> {trener.email}</p>
              <p><strong>Telefon:</strong> {trener.telefon}</p>
              <p>{trener.opis}</p>
            </div>
            <div className="trener-buttons">
              <button className="zakazi-trening" onClick={() => handleZakaziTrening(trener)}>
                Zakaži trening
              </button>
            </div>
          </div>
        </div>
      ))}

      {showModal && selectedTrener && (
        <div className="option-modal">
          <div className="option-modal-content">
            <button className="close-modal" onClick={handleOptionModalClose}>
              <i className="fas fa-times"></i>
            </button>
            <h3 className="modal-title">Odaberite uslugu:</h3>
            <div className="options-container">
              <div className="option-card">
                <h3>Ishrana</h3>
                <p className="cena">Cena: 1500din</p>
                <button className="plati" onClick={() => handlePlati('ishrana')}>
                  Plati
                </button>
              </div>
              <div className="option-card">
                <h3>Trening</h3>
                <p className="cena">Cena: 2000din</p>
                <button className="plati" onClick={() => handlePlati('trening')}>
                  Plati
                </button>
              </div>
              <div className="option-card">
                <h3>Trening+ishrana</h3>
                <p className="cena">Cena: 3600din</p>
                <button className="plati" onClick={() => handlePlati('trening+ishrana')}>
                  Plati
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {showConfirmationModal && selectedTrener && (
        <div className="confirmation-modal">
          <div className="confirmation-modal-content">
            <h3 className="modal-title">Da li ste sigurni da želite da platite trening treneru {selectedTrener.ime} {selectedTrener.prezime}?</h3>
            {/* <p className="modal-paragraf">Cena: 3600din</p> */}
            <div className="confirmation-buttons">
              <button className="potvrdi-placanje" onClick={handlePotvrdiPlacanje}>
                Potvrdi
              </button>
              <button className="odustani-placanje" onClick={handleCloseModal}>
                Odustani
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Treneri;