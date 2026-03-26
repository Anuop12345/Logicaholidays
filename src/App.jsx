import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "./App.css";
import { Routes, Route } from "react-router-dom";
import Home from "./components/Head";
import Header from "./components/Header";
import Footer from "./components/Footer";
import { HeroSection, Reviwe, Memories, Services, Strengths, Joyfully } from "./components/About";
import { Main,Touch,MapSection} from "./components/Contact";
import {Mainvisa,Simple,Visa,Visa_Joyfully} from "./components/allvisa";
import{ Touvisa,Available_visa}from "./components/tourist";
import {InternationalMain,PackagesSection }from "./components/international";
import {DomesticMain,DomesticSection }from "./components/domestic";
import { PopularMain, PopularSection } from "./components/popular";
function App() {
  return (
    <div className="d-flex flex-column min-vh-100">

      <Header />

      <main className="flex-grow-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={ <><HeroSection /><Reviwe /><Memories />  <Services />  <Strengths /> <Joyfully />  </> }/>
          <Route path="/Contact" element={<> <Main /> <Touch /> <MapSection /></>} />
         <Route path="/allvisa" element={<><Mainvisa /> <Simple  /> <Visa  />  <Visa_Joyfully   /> </>} />
         <Route path="/tourist-visa" element={ <>< Touvisa /> < Available_visa />  </>} />
          <Route path="/international" element= {<>< InternationalMain />< PackagesSection /></>}/>
          <Route path="/domestic" element= {<>< DomesticMain />< DomesticSection /></>}/>
         <Route path="/popular" element={<><PopularMain /><PopularSection /></>} />
        </Routes>
      </main>

      <Footer />

    </div>
  );
}

export default App;