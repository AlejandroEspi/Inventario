"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { useState } from "react";
import {
  Home,
  Package,
  Settings,
  Mail,
  ChevronLeft,
  ChevronRight,
  BarChart3,
  Users,
  FileText,
} from "lucide-react";

const Links = [
  {
    id: 1,
    href: "/Home",
    icono: Home,
    nombre: "Inicio",
  },
  {
    id: 2,
    href: "/Home/Invetario",
    icono: Package,
    nombre: "Inventario",
  },
  {
    id: 3,
    href: "/Home/Reportes",
    icono: BarChart3,
    nombre: "Reportes",
  },
  {
    id: 4,
    href: "/usuarios",
    icono: Users,
    nombre: "Usuarios",
  },
  {
    id: 5,
    href: "/documentos",
    icono: FileText,
    nombre: "Documentos",
  },
  {
    id: 6,
    href: "/configuracion",
    icono: Settings,
    nombre: "Configuración",
  },
];

const Navbard = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const pathname = usePathname();

  const isActive = (href: string) => {
    return pathname === href;
  };

  return (
    <nav
      className={`fixed left-0 top-16 h-[calc(100vh-4rem)] bg-white border-r border-gray-200 shadow-sm transition-all duration-300 z-40 ${
        isCollapsed ? "w-20" : "w-64"
      }`}
    >
      {/* Botón de Colapsar */}
      <button
        onClick={() => setIsCollapsed(!isCollapsed)}
        className="absolute top-6 -right-3 bg-white hover:bg-gray-50 text-gray-600 w-6 h-6 rounded-full border border-gray-200 shadow-md flex items-center justify-center transition-all duration-200 z-10"
      >
        {isCollapsed ? (
          <ChevronRight className="h-4 w-4" />
        ) : (
          <ChevronLeft className="h-4 w-4" />
        )}
      </button>

      <div className="flex flex-col h-full py-6">
        {/* Logo o título */}
        <div className="px-4 mb-6">
          {!isCollapsed ? (
            <div className="flex items-center gap-2 px-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center">
                <Package className="h-4 w-4 text-white" />
              </div>
              <div>
                <h2 className="text-sm font-bold text-gray-800">
                  Sistema de Gestión
                </h2>
                <p className="text-xs text-gray-500">v1.0</p>
              </div>
            </div>
          ) : (
            <div className="flex justify-center">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center">
                <Package className="h-5 w-5 text-white" />
              </div>
            </div>
          )}
        </div>

        {/* Separador */}
        <div className="w-full h-px bg-gray-200 mb-4"></div>

        {/* Enlaces de navegación */}
        <div className="flex-1 px-3 space-y-1 overflow-y-auto">
          {Links.map((link) => {
            const Icon = link.icono;
            const active = isActive(link.href);

            return (
              <Link
                key={link.id}
                href={link.href}
                className={`
                  flex items-center px-3 py-2.5 rounded-lg transition-all duration-200 group
                  ${
                    active
                      ? "bg-gradient-to-r from-blue-500 to-indigo-600 text-white shadow-md"
                      : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                  }
                  ${isCollapsed ? "justify-center" : ""}
                `}
                title={isCollapsed ? link.nombre : ""}
              >
                <Icon className={`h-5 w-5 ${active ? "text-white" : ""}`} />
                {!isCollapsed && (
                  <span className="ml-3 font-medium text-sm">
                    {link.nombre}
                  </span>
                )}
                {!isCollapsed && active && (
                  <div className="ml-auto w-1.5 h-1.5 rounded-full bg-white"></div>
                )}
              </Link>
            );
          })}
        </div>

        {/* Footer de la navbar */}
        {!isCollapsed && (
          <div className="px-3 pt-4 mt-4 border-t border-gray-200">
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-lg p-3">
              <p className="text-xs font-medium text-gray-700 mb-1">
                ¿Necesitas ayuda?
              </p>
              <button className="text-xs text-blue-600 hover:text-blue-700 font-medium">
                Contactar soport :V
              </button>
            </div>
            <div className="mt-3 text-center">
              <p className="text-xs text-gray-500">© 2026 Inventario Pro</p>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbard;
