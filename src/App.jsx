import Footer from "./Sections/Footer";
import Main from "./Sections/Main";
import NavBar from "./Components/NavBar";
import Projects from "./Sections/Projects";
import Contact from "./Sections/Contact";
import Logs from "./pages/Logs";

import { BrowserRouter, Route, Routes } from "react-router-dom";
import Research from "./pages/Research";

function App() {
  return (
    <BrowserRouter>
      <NavBar />
      {/* Small border */}
      <div className="h-px w-full bg-border mb-px fixed mt-20" />

      <Routes>
        <Route
          path="/"
          element={
            <>
              <Main />
              <Projects />
              <Contact />
            </>
          }
        />

        <Route path="/logs" element={<Logs />} />
        <Route path="/research" element={<Research />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;
