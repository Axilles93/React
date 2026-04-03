import { json } from "express";
import React, { useEffect, useState } from "react";

export default function Pagination() {
  const [movies, setMovies] = useState([]);
  useEffect(() => {
    fetch("http://localhost:3000/animals")
      .then((res) => res.json()) // 1. Cavabı JSON-a çeviririk
      .then((data) => {
        console.log(data); // 2. Datanı konsolda yoxlayırıq
        setMovies(data); // 3. State-ə yazırıq
      })
      .catch((err) => console.log("Xəta:", err)); // Xətaları tutmaq üçün
  }, []);

  const [currentpage, setCurrentpage] = useState(1); //pagenation sehife

  return (
    <div style={styles.grid}>
      {movies.map((movie) => (
        <div key={movie.id} style={styles.movie}>
          <h3>{movie.title}</h3>
          <p>{movie.desc}</p>
        </div>
      ))}
    </div>
  );
}

const styles = {
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
    gap: "20px",
    padding: "20px",
  },
  card: {
    background: "#f5f5f5",
    padding: "20px",
    borderRadius: "12px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
    textAlign: "center",
  },
};
