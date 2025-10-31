import MainPage from "../src/Pages/Form";
import { Routes, Route } from "react-router-dom";
import {Admin} from "../src/Pages/Admin";

export default function App() {
  return (
    <Routes>
      {/* Default route for the main page */}
      <Route path="/" element={<MainPage />} />

      {/* Route for the Admin Page */}
      <Route path="/admin" element={<Admin/>} />
    </Routes>
  );
}