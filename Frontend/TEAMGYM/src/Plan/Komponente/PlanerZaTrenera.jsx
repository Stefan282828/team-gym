import React, { useState } from "react";
import "./PlanerZaTrenera.css";

const PlanerZaTrenera = () => {
  const [naziv, setNaziv] = useState("");
  const [dan, setDan] = useState("");
  const [grupaMisicaNaziv, setGrupaMisicaNaziv] = useState("");
  const [jela, setJela] = useState("");
  const [vezbe, setVezbe] = useState("");
  const [nazivTipaJela, setNazivTipaJela] = useState("");
  const [kalorijeJela, setKalorijeJela] = useState("");
  const [kalorijeVezbe, setKalorijeVezbe] = useState("");
  const [uneseniPodaci, setUneseniPodaci] = useState([]);

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("naziv", naziv);
    formData.append("dan", dan);
    formData.append("grupaMisicaNaziv", grupaMisicaNaziv);
    formData.append("jela", jela);
    formData.append("vezbe", vezbe);
    formData.append("nazivTipaJela", nazivTipaJela);
    formData.append("kalorijeJela", kalorijeJela);
    formData.append("kalorijeVezbe", kalorijeVezbe);

    try {
      const response = await fetch("http://localhost:5105/Planer/PlanerZaTrenera", {
        method: "POST",
        body: formData,
      });

      if (response.ok) {
        const data = await response.json();
        console.log(data.message); // Možete manipulisati odgovorom ovde

        const noviUnosPodataka = {
          naziv,
          dan,
          grupaMisicaNaziv,
          jela,
          vezbe,
          nazivTipaJela,
          kalorijeJela,
          kalorijeVezbe,
        };

        alert("Uspešno ste uneli plan!");

        setUneseniPodaci([...uneseniPodaci, noviUnosPodataka]);

        setNaziv("");
        setDan("");
        setGrupaMisicaNaziv("");
        setJela("");
        setVezbe("");
        setNazivTipaJela("");
        setKalorijeJela("");
        setKalorijeVezbe("");
      } else {
        console.error("Greška prilikom slanja podataka");
      }
    } catch (error) {
      console.error("Greška prilikom slanja podataka:", error);
    }
  };

  return (
    <div className="postavi-oglas-container">
      <h2>PLANNER</h2>
      <form onSubmit={handleFormSubmit}>
        <div className="form-group">
          <label htmlFor="naziv">Naziv:</label>
          <input
            type="text"
            id="naziv"
            value={naziv}
            onChange={(e) => setNaziv(e.target.value)}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="dan">Dan:</label>
          <input
            type="text"
            id="dan"
            value={dan}
            onChange={(e) => setDan(e.target.value)}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="grupaMisicaNaziv">Grupa mišića:</label>
          <input
            type="text"
            id="grupaMisicaNaziv"
            value={grupaMisicaNaziv}
            onChange={(e) => setGrupaMisicaNaziv(e.target.value)}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="jela">Jela:</label>
          <input
            type="text"
            id="jela"
            value={jela}
            onChange={(e) => setJela(e.target.value)}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="vezbe">Vezbe:</label>
          <input
            type="text"
            id="vezbe"
            value={vezbe}
            onChange={(e) => setVezbe(e.target.value)}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="nazivTipaJela">Naziv tipa jela:</label>
          <input
            type="text"
            id="nazivTipaJela"
            value={nazivTipaJela}
            onChange={(e) => setNazivTipaJela(e.target.value)}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="kalorijeJela">Kalorije jela:</label>
          <input
            type="number"
            id="kalorijeJela"
            value={kalorijeJela}
            onChange={(e) => setKalorijeJela(e.target.value)}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="kalorijeVezbe">Kalorije vežbe:</label>
          <input
            type="number"
            id="kalorijeVezbe"
            value={kalorijeVezbe}
            onChange={(e) => setKalorijeVezbe(e.target.value)}
            required
          />
        </div>
        <button type="submit">Pošalji</button>
      </form>

      <table>
        <thead>
          <tr>
            <th>Naziv</th>
            <th>Dan</th>
            <th>Grupa mišića</th>
            <th>Jela</th>
            <th>Vezbe</th>
            <th>Naziv tipa jela</th>
            <th>Kalorije jela</th>
            <th>Kalorije vežbe</th>
          </tr>
        </thead>
        <tbody>
          {uneseniPodaci.map((podaci, index) => (
            <tr key={index}>
              <td>{podaci.naziv}</td>
              <td>{podaci.dan}</td>
              <td>{podaci.grupaMisicaNaziv}</td>
              <td>{podaci.jela}</td>
              <td>{podaci.vezbe}</td>
              <td>{podaci.nazivTipaJela}</td>
              <td>{podaci.kalorijeJela}</td>
              <td>{podaci.kalorijeVezbe}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default PlanerZaTrenera;