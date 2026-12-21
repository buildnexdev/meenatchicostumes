import { createContext, useContext, useEffect, useState } from "react";
import { fetchSite } from "./api";

const SiteContext = createContext(null);

export function SiteProvider({ children }) {
  const [site, setSite] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchSite()
      .then(setSite)
      .catch((e) => setError(e.message));
  }, []);

  return (
    <SiteContext.Provider value={{ site, error, loading: !site && !error }}>
      {children}
    </SiteContext.Provider>
  );
}

export function useSite() {
  const ctx = useContext(SiteContext);
  if (!ctx) throw new Error("useSite must be used inside SiteProvider");
  return ctx;
}
