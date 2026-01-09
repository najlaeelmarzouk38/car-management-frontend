import React, { useState, useEffect } from "react";
import 'bootstrap/dist/css/bootstrap.min.css';
import CarForm from "./components/CarForm";
import CarList from "./components/CarList";

export default function App() {
  const [cars, setCars] = useState([]);

  const fetchCars = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/cars");
      const data = await res.json();
      setCars(data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchCars();
  }, []);

  return (
    <div className="container py-5">
      <h1 className="text-center mb-5">Car Management Dashboard</h1>
      <CarForm fetchCars={fetchCars} />
      <CarList cars={cars} fetchCars={fetchCars} />
    </div>
  );
}
