/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Routes, Route } from "react-router-dom";
import MapBase from "./pages/MapBase";
import Dashboard from "./pages/Dashboard";
import Planner from "./pages/Planner";
import Heritage from "./pages/Heritage";
import Specialties from "./pages/Specialties";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MapBase />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/planner" element={<Planner />} />
        <Route path="/heritage" element={<Heritage />} />
        <Route path="/specialties" element={<Specialties />} />
      </Routes>
    </BrowserRouter>
  );
}
