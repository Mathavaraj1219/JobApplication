import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import './index.css';
import Navbar from "./components/navbar.jsx";
import AddForm from "./application/addForm.jsx";
import List from "./application/listApplication.jsx";

export default function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<AddForm/>} />
        <Route path="/list" element={<List/>} />
      </Routes>
    </Router>
  );
}

