// app/Componets/TablaInvetario.tsx
"use client";
import React from "react";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Package } from "lucide-react";
import BotonNuevoProducto from "./Producto";
import AccionesTabla from "./Botones";

interface Producto {
  codigo: string;
  nombre: string;
  stockGramos: number;
  cantidadFrasco: number;
}

const inventario: Producto[] = [
  {
    codigo: "1213",
    nombre: "Persue",
    stockGramos: 2,
    cantidadFrasco: 2,
  },
  {
    codigo: "1214",
    nombre: "Producto B",
    stockGramos: 150,
    cantidadFrasco: 5,
  },
  {
    codigo: "1215",
    nombre: "Producto C",
    stockGramos: 300,
    cantidadFrasco: 10,
  },
];

const TablaInventario = () => {
  return (
    <div className="space-y-6">
      {/* Encabezado con título y botón */}
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="bg-blue-100 p-3 rounded-lg">
            <Package className="h-8 w-8 text-blue-600" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-gray-800">
              Inventario de Productos
            </h1>
            <p className="text-sm text-gray-500 mt-1">Gestiona tu inventario</p>
          </div>
        </div>
        <BotonNuevoProducto />
      </div>

      {/* Tabla */}
      <div className="rounded-xl border border-gray-200 bg-white shadow-sm overflow-hidden">
        <Table>
          <TableCaption className="py-4">
            Lista completa de productos en inventario
          </TableCaption>
          <TableHeader>
            <TableRow className="bg-gray-50">
              <TableHead className="font-semibold">Código</TableHead>
              <TableHead className="font-semibold">
                Nombre del Producto
              </TableHead>
              <TableHead className="font-semibold">Stock (gramos)</TableHead>
              <TableHead className="font-semibold">
                Cantidad de Frascos
              </TableHead>
              <TableHead className="text-right font-semibold">
                Acciones
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {inventario.map((producto) => (
              <TableRow
                key={producto.codigo}
                className="hover:bg-gray-50 transition-colors"
              >
                <TableCell className="font-medium text-gray-900">
                  {producto.codigo}
                </TableCell>
                <TableCell className="text-gray-700">
                  {producto.nombre}
                </TableCell>
                <TableCell>
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                    {producto.stockGramos}g
                  </span>
                </TableCell>
                <TableCell className="text-gray-700">
                  {producto.cantidadFrasco} frascos
                </TableCell>
                <TableCell>
                  <AccionesTabla codigo={producto.codigo} />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};

export default TablaInventario;
