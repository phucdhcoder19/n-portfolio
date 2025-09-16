import { Suspense } from "react";
import { useRoutes, Routes, Route } from "react-router-dom";
import Home from "./components/home";

// Declare tempo-routes module to avoid TypeScript errors
declare module "tempo-routes" {
  const routes: any[];
  export default routes;
}

function App() {
  // Safely get tempo routes
  let tempoRoutes: any[] = [];
  
  if (import.meta.env.VITE_TEMPO === "true") {
    try {
      // This will be resolved by the tempo plugin when available
      const { default: routes } = require("tempo-routes");
      tempoRoutes = routes || [];
    } catch (error) {
      // tempo-routes not available, continue without it
      console.log("tempo-routes not available");
      tempoRoutes = [];
    }
  }

  return (
    <Suspense fallback={<p>Loading...</p>}>
      <>
        <Routes>
          <Route path="/" element={<Home />} />
        </Routes>
        {import.meta.env.VITE_TEMPO === "true" && tempoRoutes.length > 0 && useRoutes(tempoRoutes)}
      </>
    </Suspense>
  );
}

export default App;