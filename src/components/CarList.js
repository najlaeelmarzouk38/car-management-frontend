import React from "react";

export default function CarList({ cars, fetchCars }) {
  const handleDelete = async (id) => {
    try {
      await fetch(`http://localhost:5000/api/cars/${id}`, { method: "DELETE" });
      fetchCars();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="row">
      {cars.map((car) => (
        <div key={car._id} className="col-12 col-md-6 col-lg-4 mb-4">
          <div
            className="card shadow-lg h-100"
            style={{
              transition: "0.3s",
              cursor: "pointer",
            }}
            onMouseOver={(e) => (e.currentTarget.style.transform = "scale(1.03)")}
            onMouseOut={(e) => (e.currentTarget.style.transform = "scale(1)")}
          >
            <div className="card-body d-flex flex-column justify-content-between">
              <h5 className="card-title text-center">{car.name}</h5>
              <p className="card-text text-center">${car.price}</p>
              <button
                className="btn btn-danger mt-auto shadow"
                onClick={() => handleDelete(car._id)}
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
