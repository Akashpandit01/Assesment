import { Routes, Route } from "react-router-dom";


import Inquiry from "./component/Inquiry";
import Lead from "./component/Lead";

import Quotation from "./component/Quotation";
import Follow from "./component/Follow";
import Victory from "./component/Victory";
import AppLayout from "./component/layout/Applayout";
import Price from "./component/Prize";
import Product from "./component/Product";

export default function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="/" element={<Inquiry />} />
        <Route path="/lead" element={<Lead />} />
        <Route path="/product" element={<Product />} />
        <Route path="/price" element={<Price />} />
        <Route path="/quotation" element={<Quotation />} />
        <Route path="/follow" element={<Follow />} />
        <Route path="/victory" element={<Victory />} />
      </Route>
    </Routes>
  );
}