import { Route, Routes } from "react-router";
import { Router } from "react-router";

import { Auth, Orders, Home } from "./pages";

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<h1>Home</h1>} />
        <Route path="/auth" element={<h1>Auth</h1>} />
        <Route path="/orders" element={<h1>Orders</h1>} />
      </Routes>
    </Router>
  );
};

export default App;
