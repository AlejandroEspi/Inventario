import TablaInvetario from "@/app/Componets/TablaInvetario";
import React from "react";

const pageInventiario = () => {
  return (
    <div className="bg-gradient-to-br from-gray-50 to-gray-100 p-4 rounded-2xl border border-gray-200 shadow-lg">
      <TablaInvetario></TablaInvetario>
    </div>
  );
};

export default pageInventiario;
