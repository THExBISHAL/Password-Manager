import "./App.css";
import Navbar from "./Component/Navbar";
import { Outlet } from "react-router-dom";

function App() {
  return (
    <div className="min-h-screen w-screen bg-green-100 flex flex-col">
      {/* Fixed navbar */}
      <div className="fixed top-0 left-0 w-full z-50 h-16">
        <Navbar />
      </div>

      <div className="flex-1 overflow-auto mt-16">
        <Outlet />
      </div>
    </div>
  );
}

export default App;
