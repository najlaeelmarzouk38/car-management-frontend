import React, { useState } from "react";

export default function CarForm({ fetchCars }) {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");

  const handleAdd = async () => {
    if (!name.trim() || price <= 0) {
      alert("Enter valid name and price");
      return;
    }
    try {
      await fetch("http://localhost:5000/api/cars", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, price: Number(price) }),
      });
      setName("");
      setPrice("");
      fetchCars();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="card mb-4 shadow-lg mx-auto" style={{ maxWidth: "400px", transition: "0.3s" }}>
      <div className="card-body">
        <h5 className="card-title text-center mb-3">Add New Car</h5>

        {/* Name input */}
        <input
          type="text"
          placeholder="Car Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="form-control mb-3 shadow-sm"
          style={{
            transition: "0.3s",
          }}
          onMouseOver={(e) => (e.target.style.borderColor = "#0d6efd")}
          onMouseOut={(e) => (e.target.style.borderColor = "#ced4da")}
        />

        {/* Price input */}
        <input
          type="number"
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          className="form-control mb-3 shadow-sm"
          style={{
            transition: "0.3s",
          }}
          onMouseOver={(e) => (e.target.style.borderColor = "#0d6efd")}
          onMouseOut={(e) => (e.target.style.borderColor = "#ced4da")}
        />

        <button
          onClick={handleAdd}
          className="btn btn-primary w-100 shadow"
        >
          Add Car
        </button>
      </div>
    </div>
  );
}
