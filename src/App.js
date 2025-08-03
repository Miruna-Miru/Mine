import { AboutMe } from "./components/AboutMe";
import { Descp } from "./components/Descp";
import { Navbar } from "./components/Navbar";
import { Edu } from "./components/Edu";
import { MyWork } from "./components/MyWork";
import { Contact } from "./components/Contact";
import './App.css'
import AOS from 'aos';
import 'aos/dist/aos.css';
import { useEffect } from 'react';

function App() {
  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);
  return (
    <>
      <Navbar/>
      <AboutMe/>
      <Descp/>
      <Edu/>
      <MyWork/>
      <Contact/>
    </>
  );
}

export default App;
