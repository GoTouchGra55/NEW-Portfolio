import Footer from "./Components/Footer";
import Main from "./Components/Main";
import NavBar from "./Components/NavBar";
import Projects from "./Components/Projects";
import Contact from "./Components/Contact";

function App() {
  return (
    <div>
      <NavBar />
      {/* Small border */}
      <div className="h-px w-full bg-border mb-px fixed mt-20" />
      <Main />
      <Projects />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
