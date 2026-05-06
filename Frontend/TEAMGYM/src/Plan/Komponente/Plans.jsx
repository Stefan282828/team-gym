import React, { useState, useEffect } from 'react';
import './Plans.css';

const Plans = () => {
  const [plans, setPlans] = useState([]);

  useEffect(() => {
    // Fetch planova iz baze podataka putem C# koda
    fetchPlansFromDatabase();
  }, []);

  const fetchPlansFromDatabase = () => {
    // Poziv C# koda za dohvat planova iz baze podataka
    // Zamijenite ovaj dio koda sa stvarnim pozivom prema vašem C# kodu
    const fetchedPlans = [
      { id: 1, name: 'Plan 1', duration: '30 days' },
      { id: 2, name: 'Plan 2', duration: '60 days' },
      { id: 3, name: 'Plan 3', duration: '90 days' }
    ];

    setPlans(fetchedPlans);
  };

  return (
    <div className="container">
      <h2 className="title">Available Plans</h2>
      {plans.length > 0 ? (
        <ul className="plan-list">
          {plans.map(plan => (
            <li key={plan.id} className="plan-item">
              <div className="plan-name">{plan.name}</div>
              <div className="plan-duration">{plan.duration}</div>
            </li>
          ))}
        </ul>
      ) : (
        <p className="no-plans-message">No plans available</p>
      )}
    </div>
  );
};

export default Plans;
