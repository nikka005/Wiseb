import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage";
import TransactionsPage from "./pages/TransactionsPage";
import PlaceholderPage from "./pages/PlaceholderPage";
import { DataProvider } from "./lib/dataContext";
import AdminLogin from "./admin/AdminLogin";
import AdminLayout from "./admin/AdminLayout";
import AdminSettings from "./admin/AdminSettings";
import AdminCurrencies from "./admin/AdminCurrencies";
import AdminTransactions from "./admin/AdminTransactions";
import AdminBanner from "./admin/AdminBanner";
import RequireAuth from "./admin/RequireAuth";

function PublicSite() {
  return (
    <DataProvider>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/transactions" element={<TransactionsPage />} />
        <Route path="/cards" element={<PlaceholderPage title="Cards" />} />
        <Route path="/send" element={<PlaceholderPage title="Send money" />} />
        <Route path="/recipients" element={<PlaceholderPage title="Recipients" />} />
        <Route path="/manage" element={<PlaceholderPage title="Manage" />} />
        <Route path="/profile" element={<PlaceholderPage title="Profile" />} />
        <Route path="/team" element={<PlaceholderPage title="Team" />} />
        <Route path="/payments/scheduled" element={<PlaceholderPage title="Scheduled" />} />
        <Route path="/payments/direct-debits" element={<PlaceholderPage title="Direct Debits" />} />
        <Route path="/payments/recurring" element={<PlaceholderPage title="Recurring card payments" />} />
        <Route path="/payments/bills" element={<PlaceholderPage title="Bills" />} />
        <Route path="/payments/batch" element={<PlaceholderPage title="Batch" />} />
        <Route path="/payments/invoices" element={<PlaceholderPage title="Invoices" />} />
        <Route path="/payments/links" element={<PlaceholderPage title="Payment links" />} />
        <Route path="/payments/quick-pay" element={<PlaceholderPage title="Quick Pay" />} />
      </Routes>
    </DataProvider>
  );
}

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          {/* Admin sub-app (separate layout, no Wise sidebar) */}
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route
            path="/admin"
            element={
              <RequireAuth>
                <AdminLayout />
              </RequireAuth>
            }
          >
            <Route index element={<AdminSettings />} />
            <Route path="settings" element={<AdminSettings />} />
            <Route path="currencies" element={<AdminCurrencies />} />
            <Route path="transactions" element={<AdminTransactions />} />
            <Route path="banner" element={<AdminBanner />} />
          </Route>

          {/* Public site */}
          <Route path="/*" element={<PublicSite />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
