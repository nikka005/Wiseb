import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage";
import TransactionsPage from "./pages/TransactionsPage";
import PlaceholderPage from "./pages/PlaceholderPage";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/transactions" element={<TransactionsPage />} />
          <Route path="/cards" element={<PlaceholderPage title="Cards" />} />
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
      </BrowserRouter>
    </div>
  );
}

export default App;
