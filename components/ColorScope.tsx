"use client";
import { createContext, useContext, useState, type ReactNode } from "react";

type Ctx = { color: string; setColor: (c: string) => void };
const C = createContext<Ctx | null>(null);

/** Shares the chosen colour between the gallery and the options on a product page. */
export default function ColorScope({ initial, children }: { initial: string; children: ReactNode }) {
  const [color, setColor] = useState(initial);
  return <C.Provider value={{ color, setColor }}>{children}</C.Provider>;
}
export const useColorScope = () => useContext(C);
