import "./index.css";
import StatusCard from "./components/StatusCard";
import Header from "./components/Header";
import Footer from "./components/Footer";
import NavLink from "./components/NavLink";

function App() {

  return (
    <div className="app-container">
      {/* Exercise 3 */}
      <Header />

      {/* Exercise 4 */}
      <div style={{ textAlign: "center" }}>
        <NavLink />
      </div>

      {/* Exercise 1 */}
      <div style={{ textAlign: "center", marginTop: "20px" }}>
        <button className="btn">Click Me</button>
      </div>

      {/* Exercise 2 */}
      <StatusCard type="success" message="Operation Successful!" />
      <StatusCard type="error" message="Something went wrong!" />

      <Footer />

    </div>
  )
}

export default App

