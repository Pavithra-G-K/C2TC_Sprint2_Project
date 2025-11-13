import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import ShopOwnerService from "../api/ShopOwnerService";

function AddShopOwner() {
  const [owner, setOwner] = useState({
    ownerId: "",
    ownerName: "",
    shopName: "",
    city: "",
    phone: "",
    email: "",
    shopType: ""
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setOwner({ ...owner, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await ShopOwnerService.addOwner(owner);
    navigate("/");
  };

  return (
    <div className="card shadow p-4">
      <h3 className="text-center mb-4 text-primary">Add New Shop Owner</h3>
      <form onSubmit={handleSubmit}>
        {Object.keys(owner).map((key) => (
          <div className="mb-3" key={key}>
            <label className="form-label text-capitalize">{key}</label>
            <input
              type="text"
              className="form-control"
              name={key}
              value={owner[key]}
              onChange={handleChange}
              required
            />
          </div>
        ))}
        <button className="btn btn-success w-100">Submit</button>
      </form>
    </div>
  );
}

export default AddShopOwner;
