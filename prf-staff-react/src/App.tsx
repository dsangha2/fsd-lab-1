import NavBar from "./components/NavBar";
import Welcome from "./components/Welcome";
import Directory from "./components/Directory";
import Footer from "./components/Footer";
import "./App.css";

export default function App() {
  return (
    <>
      <header>
        <NavBar />
        <Welcome />
      </header>
      <Directory />
      <Footer />
    </>
  );
}
