import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Login from "./pages/Login";
import InvoiceList from "./pages/InvoiceList";
import PrivateRoute from "./routes/PrivateRoute";
import CreateInvoice from "./pages/CreateInvoice";
import InvoiceDetail from "./pages/InvoiceDetail";
import AddPayment from "./pages/AddPayment";
import AgingDashboard from "./pages/AgingDashboard";
import RevenueDashboard from "./pages/RevenueDashboard";
import Navbar from "./components/Navbar";

/* ✅ Component INSIDE Router → can use useLocation */
function AppContent() {
  const location = useLocation();

  return (
    <>
      {/* ✅ Hide navbar on login page */}
      {location.pathname !== "/" && <Navbar />}

      <Routes>
        {/* Login */}
        <Route path="/" element={<Login />} />

        {/* Invoice List */}
        <Route
          path="/invoices"
          element={
            <PrivateRoute>
              <InvoiceList />
            </PrivateRoute>
          }
        />

        {/* Create Invoice */}
        <Route
          path="/create-invoice"
          element={
            <PrivateRoute>
              <CreateInvoice />
            </PrivateRoute>
          }
        />

        {/* Invoice Detail */}
        <Route
          path="/invoices/:id"
          element={
            <PrivateRoute>
              <InvoiceDetail />
            </PrivateRoute>
          }
        />

        {/* Add Payment */}
        <Route
          path="/invoices/:id/add-payment"
          element={
            <PrivateRoute>
              <AddPayment />
            </PrivateRoute>
          }
        />

        {/* Dashboards */}
        <Route path="/aging" element={<AgingDashboard />} />
        <Route path="/revenue" element={<RevenueDashboard />} />
      </Routes>
    </>
  );
}

/* ✅ Wrap everything with BrowserRouter */
function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;