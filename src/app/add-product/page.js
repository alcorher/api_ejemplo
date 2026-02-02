"use client";
import { useState } from "react";

export default function AddProduct() {
  const [newProduct, setNewProduct] = useState({ name: "", price: "" });
  const [mensaje, setMensaje] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();

    try {
      const respuesta = await fetch("/api/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newProduct),
      });

      const resultado = await respuesta.json();
      if (respuesta.ok) {
        setMensaje("Creado bien");
        setNewProduct({ name: "", price: "" });
      } else {
        setMensaje(resultado.error || "Ha habido algún problema");
      }
    } catch (error) {
      setMensaje("Error");
    }
  }

  return (
    <div>
      <h1>Añadir producto</h1>
      <form onSubmit={handleSubmit}>
        <label>
          Nombre:
          <input
            type="text"
            onChange={(e) =>
              setNewProduct({ name: e.target.value, price: newProduct.price })
            }
          />
        </label>
        <label>
          Precio:
          <input
            type="number"
            onChange={(e) =>
              setNewProduct({ name: newProduct.name, price: e.target.value })
            }
          />
        </label>
        <button type="submit">Crear</button>
      </form>
      {mensaje}
    </div>
  );
}
