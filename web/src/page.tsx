import { StrictMode, useEffect } from "react";
import { App } from "./App";
import type { PageData } from "./features/cards";

function HydrationMark() {
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      document.documentElement.setAttribute("data-hydrated", "");
    });
    return () => {
      cancelAnimationFrame(frame);
    };
  }, []);
  return null;
}

export function page(data: PageData) {
  return (
    <StrictMode>
      <HydrationMark />
      <App {...data} />
    </StrictMode>
  );
}
