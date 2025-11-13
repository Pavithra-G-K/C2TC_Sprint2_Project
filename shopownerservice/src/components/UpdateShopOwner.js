import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import ShopOwnerService from "../api/ShopOwnerService";

function UpdateShopOwner() {
  const { ownerId } = useParams();
  const [owner, setOwner] = useState({});
  const navigate = useNavigate();

  useEffect(() => {
    loadOwner();
  }, []);

  const loadOwner = async () => {
    const response = await ShopOwnerService.getOwnerById(ownerId);
    setOwner(response.data);
  };

  const handleChange = (e) => {
    setOwner({ ...owner, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await ShopOwnerService.updateOwner(ownerId, owner);
    navigate("/");
  };

  return (
    <div className="card shadow p-4">
      <h3 className="text-center mb-4 text-warning">Update Shop Owner</h3>
      <form onSubmit={handleSubmit}>
        {Object.keys(owner).map((key) => (
          <div className="mb-3" key={key}>
            <label className="form-label text-capitalize">{key}</label>
            <input
              type="text"
              className="form-control"
              name={key}
              value={owner[key] || ""}
              onChange={handleChange}
            />
          </div>
        ))}
        <button className="btn btn-warning w-100">Update</button>
      </form>
    </div>
  );
}

export default UpdateShopOwner;
