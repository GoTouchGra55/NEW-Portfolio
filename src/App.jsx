import Footer from "./Sections/Footer";
import Main from "./Sections/Main";
import NavBar from "./Components/NavBar";
import Projects from "./Sections/Projects";
import Contact from "./Sections/Contact";
import About from "./Sections/About";
import Logs from "./Sections/Logs";
import Research from "./Sections/Research";

function App() {
  return (
    <div>
      <NavBar />
      {/* Small border */}
      <div className="h-px w-full bg-border mb-px fixed mt-20" />
      <Main />
      <Projects />
      <div className="grid grid-cols-2 gap-5 px-5 pb-15 bg-bg text-text-secondary">
        <Logs />
        <Research />
      </div>
      <About />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
