"use client";
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";

// 📊 DATOS - Cambia estos según tu inventario
const chartData = [
  { producto: "Persue", stock: 2, objetivo: 50 },
  { producto: "Producto B", stock: 150, objetivo: 200 },
  { producto: "Producto C", stock: 300, objetivo: 250 },
  { producto: "Producto D", stock: 180, objetivo: 300 },
];

// 🎨 CONFIGURACIÓN - Define colores y etiquetas
const chartConfig = {
  stock: {
    label: "Stock Actual",
    color: "#22c55e", // verde
  },
  objetivo: {
    label: "Objetivo",
    color: "#3b82f6", // azul
  },
} satisfies ChartConfig;

const Grafica = () => {
  return (
    <div className="w-full bg-white p-6 border border-gray-200 shadow-lg rounded-xl">
      {/* Título de la gráfica */}
      <div className="mb-4">
        <h2 className="text-2xl font-bold text-gray-800">Stock vs Objetivo</h2>
        <p className="text-sm text-gray-500">
          Comparación de inventario actual
        </p>
      </div>

      {/* Contenedor de la gráfica */}
      <ChartContainer config={chartConfig} className="min-h-[300px] w-full">
        <BarChart data={chartData}>
          {/* Cuadrícula */}
          <CartesianGrid strokeDasharray="3 3" vertical={false} />

          {/* Eje X (nombres de productos) */}
          <XAxis
            dataKey="producto"
            tickLine={false}
            axisLine={false}
            tickMargin={10}
          />

          {/* Eje Y (valores) */}
          <YAxis
            tickLine={false}
            axisLine={false}
            tickFormatter={(value) => `${value}g`}
          />

          {/* Tooltip al hacer hover */}
          <ChartTooltip content={<ChartTooltipContent />} />

          {/* Leyenda */}
          <ChartLegend content={<ChartLegendContent />} />

          {/* Barras de datos */}
          <Bar
            dataKey="stock"
            fill="var(--color-stock)"
            radius={[8, 8, 0, 0]}
          />
          <Bar
            dataKey="objetivo"
            fill="var(--color-objetivo)"
            radius={[8, 8, 0, 0]}
          />
        </BarChart>
      </ChartContainer>
    </div>
  );
};

export default Grafica;
