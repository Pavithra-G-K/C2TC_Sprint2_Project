import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import ShopOwnerService from "../api/ShopOwnerService";

function ShopOwnerList() {
  const [owners, setOwners] = useState([]);

  useEffect(() => {
    loadOwners();
  }, []);

  const loadOwners = async () => {
    const response = await ShopOwnerService.getAllOwners();
    setOwners(response.data);
  };

  const deleteOwner = async (id) => {
    await ShopOwnerService.deleteOwner(id);
    loadOwners();
  };

  return (
    <div>
      <h2 className="text-center mb-4 fw-bold">Shop Owners List</h2>
      <table className="table table-striped table-hover shadow">
        <thead className="table-dark">
          <tr>
            <th>Owner ID</th>
            <th>Owner Name</th>
            <th>Shop Name</th>
            <th>City</th>
            <th>Phone</th>
            <th>Email</th>
            <th>Shop Type</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {owners.map((owner) => (
            <tr key={owner.ownerId}>
              <td>{owner.ownerId}</td>
              <td>{owner.ownerName}</td>
              <td>{owner.shopName}</td>
              <td>{owner.city}</td>
              <td>{owner.phone}</td>
              <td>{owner.email}</td>
              <td>{owner.shopType}</td>
              <td>
                <Link to={`/update/${owner.ownerId}`} className="btn btn-warning btn-sm me-2">
                  Edit
                </Link>
                <button onClick={() => deleteOwner(owner.ownerId)} className="btn btn-danger btn-sm">
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ShopOwnerList;
