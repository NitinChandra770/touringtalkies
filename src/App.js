import React, { Component } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import FleetOperators from "./components/FleetOperators";
import ScrollToTop from "./components/ScrollToTop";
import Moviemakers from "./components/Moviemakers";
import Travellers from "./components/Travellers";
import Productlines from "./components/Productlines";
import Privacy from "./components/Privacy";
import Navbar from "./components/Navbar";
import Terms from "./components/Terms";
import "./App.css";
import Body from "./components/Body";
import Footer from "./components/Footer";

export default class App extends Component {
  render() {
    return (
      <Router>
         <ScrollToTop />
        <div className="app-container d-flex flex-column min-vh-100">
          <Navbar />
          <Routes>
            <Route
              path="/"
              element={
                <>
                <div className="flex-fill">
                  <Body />
                  </div>
                </>
              }
            />
            <Route path="/fleetoperators" element={<FleetOperators />} />
             <Route path="/moviemakers" element={<Moviemakers />} />
            <Route path="/travellers" element={<Travellers />} /> 
            <Route path="/productlines" element={<Productlines />} /> 
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/terms" element={<Terms />} /> 
          </Routes>
           <Footer />
        </div>
      </Router>
    );
  }
}
