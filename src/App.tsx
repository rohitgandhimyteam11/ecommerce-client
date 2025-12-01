import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./components/Home";
import ProductDetail from "./components/PrdouctDetail";
import FooterSummary from "./components/FooterSummary";
export default class App extends React.Component {
  render() {
    return (
      <div style={{ fontFamily: "Arial, sans-serif", minHeight: "100vh", paddingBottom: 80 }}>
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/product/:id/details" element={<ProductDetail />} />
          </Routes>
        </main>
        <FooterSummary />
      </div>
    );
  }
}