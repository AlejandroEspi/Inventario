"use client";
import React, { FC, PropsWithChildren } from "react";
import BarraHearder from "../Componets/BarraHearder";
import Navbard from "../Componets/Navbard";
import { NextUIProvider } from "@nextui-org/react";

const layoutHome: FC<PropsWithChildren> = ({ children }) => {
  return (
    <div className="min-h-screen bg-gray-100">
      <BarraHearder></BarraHearder>
      <Navbard />
      <main className="ml-64 pt-16 transition-all duration-300">
        <NextUIProvider>
          <div className="p-6">{children}</div>
        </NextUIProvider>
      </main>
    </div>
  );
};

export default layoutHome;
