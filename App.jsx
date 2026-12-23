import { Routes, Route } from "react-router";
import Dashboard from "./Dashboard";
import Tasks from "./Tasks";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="/tasks/:type" element={<Tasks />} />
    </Routes>
  );
}
