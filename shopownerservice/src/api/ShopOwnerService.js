import axios from "axios";

const BASE_URL = "http://localhost:8080/shopowners";

class ShopOwnerService {
  getAllOwners() {
    return axios.get(BASE_URL);
  }

  getOwnerById(ownerId) {
    return axios.get(`${BASE_URL}/${ownerId}`);
  }

  addOwner(owner) {
    return axios.post(BASE_URL, owner);
  }

  updateOwner(ownerId, owner) {
    return axios.put(`${BASE_URL}/${ownerId}`, owner);
  }

  deleteOwner(ownerId) {
    return axios.delete(`${BASE_URL}/${ownerId}`);
  }
}

export default new ShopOwnerService();
