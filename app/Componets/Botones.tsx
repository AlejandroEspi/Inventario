"use client";
import React from "react";
import { Edit, Trash2, Save } from "lucide-react";

interface AccionesTablaProps {
  codigo: string;
}

const AccionesTabla = ({ codigo }: AccionesTablaProps) => {
  const handleEditar = () => {
    console.log("Editando producto:", codigo);
  };

  const handleEliminar = () => {
    console.log("Eliminando producto:", codigo);
  };

  const handleGuardar = () => {
    console.log("Guardando producto:", codigo);
  };

  return (
    <div className="flex gap-2 justify-end">
      <button
        onClick={handleEditar}
        className="px-3 py-1.5 text-sm border border-gray-300 rounded-md hover:bg-blue-50 hover:text-blue-700 hover:border-blue-300 transition-colors flex items-center gap-1"
      >
        <Edit className="h-4 w-4" />
        Editar
      </button>
      <button
        onClick={handleGuardar}
        className="px-3 py-1.5 text-sm border border-gray-300 rounded-md hover:bg-green-50 hover:text-green-700 hover:border-green-300 transition-colors flex items-center gap-1"
      >
        <Save className="h-4 w-4" />
        Guardar
      </button>
      <button
        onClick={handleEliminar}
        className="px-3 py-1.5 text-sm border border-gray-300 rounded-md hover:bg-red-50 hover:text-red-700 hover:border-red-300 transition-colors flex items-center gap-1"
      >
        <Trash2 className="h-4 w-4" />
        Eliminar
      </button>
    </div>
  );
};

export default AccionesTabla;
