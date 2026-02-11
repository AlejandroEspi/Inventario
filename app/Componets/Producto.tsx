"use client";
import React from "react";
import { Plus } from "lucide-react";

const BotonNuevoProducto = () => {
  const handleNuevo = () => {
    console.log("Creando nuevo producto");
    //logica
  };

  return (
    <button
      onClick={handleNuevo}
      className="bg-green-600 hover:bg-green-700 text-white shadow-md px-6 py-3 rounded-lg flex items-center gap-2 font-medium transition-colors"
    >
      <Plus className="h-5 w-5" />
      Nuevo Producto
    </button>
  );
};

export default BotonNuevoProducto;
