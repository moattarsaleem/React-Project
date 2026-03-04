import React from 'react'
import './App.css';
import Header from './mycomponents/Header';
import Todos from './mycomponents/Todos';
import Footer from './mycomponents/Footer';

function App() {
  return (
    <>
      <Header title={76} />
      <Todos />
      <Footer />
    </>
  )
}

export default App;