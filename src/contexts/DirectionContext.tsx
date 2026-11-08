import { createContext, useContext } from "react";

export type Direction = "ltr" | "rtl";

/** Safe default keeps isolated component tests LTR without a provider. */
export const DirectionContext = createContext<Direction>("ltr");

export function useDirection(): Direction {
  return useContext(DirectionContext);
}
