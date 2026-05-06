import logo from './logo.svg';
import './App.css';
import { Fragment } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import ConnectionContext from './Naslovna/Contexts/ConnectionContext';
import React from 'react'

function App({ children }) {
  const [connectionState, setConnectionState] = React.useState(null)

  React.useEffect(() =>
  {   
    const userState = localStorage.getItem('userState')
    if ((connectionState == null||connectionState.disconnected) && userState!=undefined)
    {
      console.log('connected user: ' +userState)
    }
  }, [connectionState])

  return (
    <ConnectionContext.Provider value={{
      connectionState,
      setConnectionState: setConnectionState,
    }}>
      {children}
    </ConnectionContext.Provider>
  );
}
export default App;