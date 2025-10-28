import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";


import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/footer/Footer";
import Hero from "./components/landingpage/Hero";
import AboutUs from "./components/aboutus/About";
import Contact from "./components/Contactus/Contact"; // create this file
import MovieCard from "./components/MovieCard/MovieCard";
import MovieDetails from "./components/MovieDetails/MovieDetails";
// import Services from "./Services"; // create this file or route to sub-services
// import Demo from "./Trailer";

// import Fetch from "./Fetch";
// import API from "./ApiMethod";

// import Ref from "./useRef";
// import ConditionalComponent from "./Controlled";
// import UseEffect from "./useEffect";
// import Ref from "./useRef";
// import CustomComponent from "./CustomComponent";
// import Ref from "./useRef";
// import "./App.css";
// import StateFirstMethod from './StateFirstMethod';
// import StateSecondMethod from "./StateSecondMethod";

// import Counter from "./CounterApp";
// import ABC from "./props";
// import Rendering from "./rendering";
// import Lisit from "./lisit";

// import MovieSearch from "./moviesearch";
// index.js or App.js

function App() {
  return (
    <>
    {/* // <div> */}
      {/* <h1> welcome to react world</h1> */}

      {/* <StateFirstMethod/>
       <StateSecondMethod/> */}
      {/* <Counter/> */}

      {/* <ABC name={'rahi'} age={'25'} city={'pune'}/>
       <ABC name={'tushar'} age={'45'} city={'Mumbai'}/>
       <ABC name={'ganesh'} age={'55'} city={'banglore'}/> */}

      {/* <Rendering/> */}
      {/* <Lisit/> */}
      {/* <MovieSearch/> */}
      {/* <Ref/> */}
      {/* <ConditionalComponent/> */}
      {/* <CustomComponent/> */}
      {/* <UseEffect/> */}

      <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Hero />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/moviecard" element={<MovieCard />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/movie/:id" element={<MovieDetails />} />
        {/* <Route path="/Moviesearch" element={<MovieSearch/>}/> */}
        {/* <Route path="/services" element={<Services />} /> */}
        {/* You can also define sub-services if needed */}
      </Routes>
      <Footer />
      </Router>
      {/* <Fetch/> */}
      {/* <API/> */}
      {/* <Demo/> */}
    {/* </div> */}
  </>
  );
}

export default App;
