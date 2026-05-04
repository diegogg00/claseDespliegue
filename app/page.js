"use client";
import { useState } from "react";

export default function PersonasPanel() {
  const [personas, setPersonas] = useState([]);
  const [nombre, setNombre] = useState("");
  const [telefono, setTelefono] = useState("");

  // Crear (Agregar)
  const agregarPersona = () => {
    if (nombre.trim() === "" || telefono.trim() === "") return;
    const nuevaPersona = {
      id: Date.now(),
      nombre,
      telefono,
    };
    setPersonas([...personas, nuevaPersona]);
    setNombre("");
    setTelefono("");
  };

  // Eliminar
  const eliminarPersona = (id) => {
    setPersonas(personas.filter((p) => p.id !== id));
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>Panel CRUD - Personas</h1>

      {/* Formulario para agregar */}
      <div style={{ marginBottom: "20px" }}>
        <input
          type="text"
          placeholder="Nombre"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          style={{ marginRight: "10px" }}
        />
        <input
          type="text"
          placeholder="Teléfono"
          value={telefono}
          onChange={(e) => setTelefono(e.target.value)}
          style={{ marginRight: "10px" }}
        />
        <button onClick={agregarPersona}>Agregar</button>
      </div>

      {/* Tabla para ver y eliminar */}
      <table border="1" cellPadding="8" style={{ width: "60%" }}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Nombre</th>
            <th>Teléfono</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {personas.map((p) => (
            <tr key={p.id}>
              <td>{p.id}</td>
              <td>{p.nombre}</td>
              <td>{p.telefono}</td>
              <td>
                <button onClick={() => eliminarPersona(p.id)}>Eliminar</button>
              </td>
            </tr>
          ))}
          {personas.length === 0 && (
            <tr>
              <td colSpan="4">No hay registros</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
