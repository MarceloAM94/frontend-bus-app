import React, { useEffect, useState } from "react";
import "./App.css";


function App() {
  const [buses, setBuses] = useState([]);
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);

  // Obtener lista de buses (con paginación)
  useEffect(() => {
    fetch(`http://localhost:8080/bus?page=${page}&size=5`, {
      headers: {
        "Authorization": "Basic " + btoa("admin:12345")
      }
    })
      .then(response => {
        if (!response.ok) throw new Error("Error HTTP " + response.status);
        return response.json();
      })
      .then(data => {
        setBuses(data.content);
        setTotalPages(data.totalPages);
      })
      .catch(error => console.error("Error fetching buses:", error));
  }, [page]);

  // Obtener un bus por id
  const fetchBusById = (id) => {
    fetch(`http://localhost:8080/bus/${id}`, {
      headers: {
        "Authorization": "Basic " + btoa("admin:12345")
      }
    })
      .then(response => {
        if (!response.ok) throw new Error("Error HTTP " + response.status);
        return response.json();
      })
      .then(bus => {
        alert(
          `Bus Details:\n` +
          `ID: ${bus.id}\n` +
          `Bus Number: ${bus.busNumber}\n` +
          `License Plate: ${bus.licensePlate}\n` +
          `Brand: ${bus.brand?.name}\n` +
          `Active: ${bus.active ? "Yes" : "No"}\n` +
          `Features: ${bus.features}`
        );
      })
      .catch(error => console.error("Error fetching bus:", error));
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Bus List</h1>
      <table border="1" cellPadding="8">
        <thead>
          <tr>
            <th>ID</th>
            <th>Bus Number</th>
            <th>License Plate</th>
            <th>Features</th>
            <th>Brand</th>
            <th>Active</th>
            <th>Details</th>
          </tr>
        </thead>
        <tbody>
          {buses.map(bus => (
            <tr key={bus.id}>
              <td>{bus.id}</td>
              <td>{bus.busNumber}</td>
              <td>{bus.licensePlate}</td>
              <td>{bus.features}</td>
              <td>{bus.brand?.name}</td>
              <td>{bus.active ? "Yes" : "No"}</td>
              <td>
                <button onClick={() => fetchBusById(bus.id)}>View</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Paginación */}
        <div className="pagination">
        <button disabled={page === 0} onClick={() => setPage(page - 1)}>
            Previous
        </button>
        <span>
            Page {page + 1} of {totalPages}
        </span>
        <button disabled={page === totalPages - 1} onClick={() => setPage(page + 1)}>
            Next
        </button>
        </div>
    </div>
  );
}

export default App;

