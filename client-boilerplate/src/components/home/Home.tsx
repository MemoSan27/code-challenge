"use client";

import { useCallback, useEffect, useState } from "react";
import styles from "./styles/Home.module.css";

export default function Home() {
  const [status, setStatus] = useState("idle");
  const [cars, setCars] = useState([]);

  const getCars = useCallback(async () => {
    try {
      setStatus("loading");

      const response = await fetch("http://localhost:3000/api/car", {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      });

      const { data } = await response.json();

      setStatus("success");
      console.log(data);
      setCars(data);
    } catch (error) {
      setStatus("error");
    }
  }, []);

  useEffect(() => {
    getCars();
  }, []);

  return (
    <div className={styles.home}>
      <div>
        {cars.map((car: any) => (
          <div key={car._id ?? `${car.brand}-${car.model}`}>
            <p>
              <strong>Marca:</strong> {car.brand}
            </p>
            <p>
              <strong>Modelo:</strong> {car.model}
            </p>
            <p>
              <strong>Precio:</strong> {car.price}
            </p>
            <p>
              <strong>Status:</strong> {car.status}
            </p>
            <p>
              <strong>Ciudad:</strong> {car.city}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
