import { createContext, useState } from "react";

export const ThemeContext = createContext();

const lightTheme = {
  background: "#f2f2f2",
  card: "#fff",
  text: "#222",
  primary: "#4f46e5",
  summaryLabel: "#666",
};

const darkTheme = {
  background: "#121212",
  card: "#1e1e1e",
  text: "#fff",
  primary: "#6366f1",
  summaryLabel: "#aaa",
};

export function ThemeProvider({ children }) { 
  const [mode, setMode] = useState("light");

  const theme = mode === "light" ? lightTheme : darkTheme;

  function toggleTheme() {
    setMode(prev => (prev === "light" ? "dark" : "light"));
  }

  return (
    <ThemeContext.Provider value={{ theme, mode, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}
