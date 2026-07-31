import HomePage from "./Home";
import Navbar from "./components/NavBar";
import { HashRouter as Router, Routes, Route } from "react-router-dom";
import Footer from "./components/footer";
import Contact from "./components/contact";
import Services from "./components/services";
import About from "./components/about";


function App() {
  return (
   
    <> <Router>
      <Navbar />

      <Routes>
<Route path="/" element={<HomePage />} /> 
<Route path="/contact" element={<Contact />} /> 
<Route path="/services" element={<Services />} /> 
<Route path="/About" element={<About />} /> 


</Routes>    
<Footer/></Router>
    </>
  );
}

export default App;