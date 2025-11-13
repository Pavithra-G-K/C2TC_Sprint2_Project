import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import ShopOwnerList from "./components/ShopOwnerList";
import AddShopOwner from "./components/AddShopOwner";
import UpdateShopOwner from "./components/UpdateShopOwner";

function App() {
  return (
    <Router>
      <Navbar />
      <div className="container mt-4">
        <Routes>
          <Route path="/" element={<ShopOwnerList />} />
          <Route path="/add" element={<AddShopOwner />} />
          <Route path="/update/:ownerId" element={<UpdateShopOwner />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
