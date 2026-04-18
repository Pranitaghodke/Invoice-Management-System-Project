import { useEffect, useState } from "react";
import api from "../services/api";
import { useNavigate } from "react-router-dom";
import { useParams } from "react-router-dom";
import { useLocation } from "react-router-dom";

const InvoiceList = () => {
    const { id } = useParams(); // ✅ ADD THIS
    const navigate = useNavigate();
    const location = useLocation();

  const [invoices, setInvoices] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [pageNumber, setPageNumber] = useState(1);
  const [search, setSearch] = useState("");
const [filter, setFilter] = useState("");



  const getStatus = (status) => {
  switch (status) {
    case 0: return "Pending";
    case 1: return "Paid";
    case 2: return "Overdue";
    case 3: return "Partial";
    default: return "Unknown";
  }
};

const styles = {
  container: {
    maxWidth: "800px",
    margin: "40px auto",
    padding: "20px",
    backgroundColor: "#ffffff",
    borderRadius: "10px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
  },

  heading: {
    marginBottom: "20px",
    textAlign: "center",
  },

  table: {
    width: "100%",
    borderCollapse: "collapse",
  },

  th: {
    backgroundColor: "#4CAF50",
    color: "white",
    padding: "10px",
    textAlign: "left",
  },

  td: {
    padding: "10px",
    borderBottom: "1px solid #ddd",
  },

  tr: {
    transition: "0.2s",
  },

  pagination: {
    marginTop: "15px",
    textAlign: "center",
  },

  button: {
    padding: "6px 12px",
    margin: "5px",
    border: "none",
    backgroundColor: "#4CAF50",
    color: "white",
    borderRadius: "5px",
    cursor: "pointer",
  },
  deleteBtn: {
  background: "red",
  color: "#fff",
  border: "none",
  padding: "5px 8px",
  borderRadius: "5px",
  cursor: "pointer"
}
};

  useEffect(() => {
    fetchInvoices();
  }, [pageNumber, location.state]);

  const fetchInvoices = async () => {
    setLoading(true);
    setError("");

    try {
      const res = await api.get(`/invoices?pageNumber=${pageNumber}&pageSize=5`);
      console.log(res.data); 
      
      // adjust based on your backend response
      setInvoices(res.data.data || res.data);
    } catch (err) {
      setError("Failed to load invoices");
    } finally {
      setLoading(false);
    }
  };

  const isOverdue = (dueDate) => {
    return new Date(dueDate) < new Date();
  };


  const filteredInvoices = invoices
  .filter((inv) =>
    inv.invoiceNumber.toLowerCase().includes(search.toLowerCase())
  )
  .filter((inv) =>
    filter === "" ? true : inv.status.toString() === filter
  );

  const handleDelete = async (id) => {
  const confirmDelete = window.confirm("Are you sure you want to delete?");

  if (!confirmDelete) return;

  try {
    await api.delete(`/invoices/${id}`);
    alert("Invoice deleted");

    fetchInvoices(); // refresh list
  } catch (err) {
    alert("Error deleting invoice");
  }
};


  return (
  <div style={styles.container}>
    <h2 style={styles.heading}>Invoice List</h2>
    <button
  style={{ ...styles.button, marginBottom: "15px" }}
  onClick={() => navigate("/create-invoice")}

>
  + Create Invoice
</button>


    <div style={{ marginBottom: "15px", display: "flex", gap: "10px" }}>

  {/* 🔍 Search */}
  <input
    type="text"
    placeholder="Search Invoice..."
    value={search}
    onChange={(e) => setSearch(e.target.value)}
    style={{
      padding: "8px",
      borderRadius: "5px",
      border: "1px solid #ccc", 
    }}
  />

  {/* 🔽 Filter */}
  <select
    value={filter}
    onChange={(e) => setFilter(e.target.value)}
    style={{
      padding: "8px",
      borderRadius: "5px",
    }}
  >
    <option value="">All</option>
    <option value="0">Pending</option>
    <option value="1">Paid</option>
    <option value="2">Overdue</option>
    <option value="3">Partial</option>
  </select>
</div>

    <table style={styles.table}>
      <thead>
        <tr>
          <th style={styles.th}>ID</th>
          <th style={styles.th}>Invoice No</th>
          <th style={styles.th}>Total</th>
          <th style={styles.th}>Outstanding</th>
          <th style={styles.th}>Status</th>
        </tr>
      </thead>

      <tbody>
        {filteredInvoices.map((inv) => (
          <tr
  key={inv.invoiceId}
  onClick={() => navigate(`/invoices/${inv.invoiceId}`)}
  style={{
    cursor: "pointer",
    backgroundColor: inv.status === 2 ? "#ffe6e6" : "white",
  }}
>
            <td style={styles.td}>{inv.invoiceId}</td>
            <td style={styles.td}>{inv.invoiceNumber}</td>
            <td style={styles.td}>₹ {inv.grandTotal}</td>
            <td style={styles.td}>₹ {inv.outstandingBalance}</td>
            <td style={styles.td}>{getStatus(inv.status)}</td>
            <td>
  <button
    style={styles.deleteBtn}
    onClick={(e) => {
      e.stopPropagation(); // prevent row click
      handleDelete(inv.invoiceId);
    }}
  >
    ❌
  </button>
</td>
          </tr>
        ))}
      </tbody>
    </table>

    {/* Pagination */}
    <div style={styles.pagination}>
      <button
        style={styles.button}
        onClick={() => setPageNumber(pageNumber - 1)}
        disabled={pageNumber === 1}
      >
        Previous
      </button>

      <span style={{ margin: "0 10px" }}>Page {pageNumber}</span>

      <button
        style={styles.button}
        onClick={() => setPageNumber(pageNumber + 1)}
      >
        Next
      </button>
    </div>
  </div>
);
};

export default InvoiceList;