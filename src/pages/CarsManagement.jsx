import React, { useState, useEffect } from "react";
import { Plus, Edit, Trash2, Search } from "lucide-react";
import API from "../api/axios"; 
import AddCarModal from "./AddCarModal";
import "../styles/management.css";
import "../styles/modal.css";

const CarsManagement = () => {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);

  const apiBaseURL = API.defaults.baseURL;

  useEffect(() => {
    fetchCars();
  }, []);

  const fetchCars = async () => {
    try {
      const { data } = await API.get("/cars");
      setCars(data);
      setLoading(false);
    } catch (err) {
      console.error("Error fetching fleet:", err);
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (
      window.confirm(
        "Are you sure you want to remove this vehicle from the fleet?"
      )
    ) {
      try {
        await API.delete(`/cars/${id}`);
        setCars(cars.filter((car) => car._id !== id));
      } catch (err) {
        alert(
          "Delete failed. Ensure no active reservations exist for this car."
        );
      }
    }
  };

  const filteredCars = cars.filter(
    (car) =>
      car.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
      car.model.toLowerCase().includes(searchTerm.toLowerCase()) ||
      car.plate.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="management-container">
      <header className="management-header">
        <div className="header-text">
          <h1>Fleet Management</h1>
          <p>Manage your vehicles, pricing, and availability.</p>
        </div>
        <button className="add-btn" onClick={() => setIsModalOpen(true)}>
          <Plus size={20} /> Add New Car
        </button>
      </header>

      <div className="table-controls">
        <div className="search-bar">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search by brand, model or plate..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="table-wrapper">
        <table className="management-table">
          <thead>
            <tr>
              <th>Vehicle</th>
              <th>Category</th>
              <th>Plate Number</th>
              <th>Daily Price</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan="6" className="text-center">
                  Loading fleet data...
                </td>
              </tr>
            ) : (
              filteredCars.map((car) => (
                <tr key={car._id}>
                  <td className="car-info-cell">
                    {/* Using the baseURL from axios config */}
                    <img
                      src={`${apiBaseURL}${car.imageUrl}`}
                      alt={car.brand}
                      className="table-thumb"
                    />
                    <div>
                      <strong>
                        {car.brand} {car.model}
                      </strong>
                      <span>
                        {car.fuelType} | {car.transmission}
                      </span>
                    </div>
                  </td>
                  <td>{car.categories?.[0]?.name || "Standard"}</td>
                  <td>
                    <code className="plate-code">{car.plate}</code>
                  </td>
                  <td>
                    <strong>{car.pricePerday} DT</strong>
                  </td>
                  <td>
                    <span
                      className={`badge ${
                        car.available ? "badge-success" : "badge-danger"
                      }`}
                    >
                      {car.available ? "Active" : "Unavailable"}
                    </span>
                  </td>
                  <td className="actions-cell">
                    <button className="icon-btn edit" title="Edit Car">
                      <Edit size={18} />
                    </button>
                    <button
                      className="icon-btn delete"
                      title="Delete Car"
                      onClick={() => handleDelete(car._id)}
                    >
                      <Trash2 size={18} />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
      <AddCarModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onCarAdded={fetchCars}
      />
    </div>
  );
};

export default CarsManagement;
