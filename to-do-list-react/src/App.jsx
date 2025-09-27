
import React from 'react'
import Header from './components/Header'
import Footer from './Footer';
import { Content } from './components/Content';



let userName = "Vasuki";
function App() {
  return (
    <div>

      <Header user = {userName} />
      <Content />
      <Footer user = "vasu" />
    </div>
  )
}

export default App;