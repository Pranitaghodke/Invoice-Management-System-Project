import { useEffect, useState } from "react";
import api from "../services/api";
import { useNavigate, useParams } from "react-router-dom";

const InvoiceDetail = () => {

    const getStatus = (status) => {
  switch (status) {
    case 0: return "Pending";
    case 1: return "Paid";
    case 2: return "Overdue";
    case 3: return "Partial";
    default: return "Unknown";
  }
};
  const { id } = useParams();
const navigate = useNavigate();

  const [invoice, setInvoice] = useState(null);

  useEffect(() => {
    fetchInvoice();
  }, []);

  const fetchInvoice = async () => {
    try {
      const res = await api.get(`/invoices/${id}`);
      setInvoice(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  if (!invoice) return <p>Loading...</p>;

  const handleDelete = async () => {
  const confirmDelete = window.confirm("Delete this invoice?");

  if (!confirmDelete) return;

  try {
    await api.delete(`/invoices/${id}`);
    alert("Deleted successfully");
    navigate("/invoices");
  } catch {
    alert("Error deleting");
  }
};

 return (
  <div style={styles.container}>
    
    {/* Header */}
    <div style={styles.header}>
      <h2>Invoice #{invoice.invoiceNumber || invoice.id}</h2>

      <button
        style={styles.button}
        onClick={() => navigate(`/invoices/${invoice.id}/add-payment`)}
      >
        + Add Payment
      </button>

      <button
  style={{ background: "red", color: "#fff", padding: "8px" }}
  onClick={handleDelete}
>
  Delete Invoice
</button>
    </div>

    {/* Summary Card */}
    <div style={styles.card}>
      <p><strong>Status:</strong> {getStatus(invoice.status)}</p>
      <p><strong>Total:</strong> ₹ {invoice.grandTotal}</p>
      <p><strong>Outstanding:</strong> ₹ {invoice.outstandingBalance}</p>
    </div>

    {/* Line Items */}
    <h3>Line Items</h3>

    <div style={styles.table}>
      <div style={styles.tableHeader}>
        <span>Description</span>
        <span>Qty</span>
        <span>Price</span>
        <span>Total</span>
      </div>

      {invoice.lineItems?.map((item, index) => (
        <div key={index} style={styles.row}>
          <span>{item.description}</span>
          <span>{item.quantity}</span>
          <span>{item.unitPrice}</span>
          <span>{item.quantity * item.unitPrice}</span>
        </div>
      ))}
    </div>

  </div>
);
};

const styles = {

  container: {
    maxWidth: "800px",
    margin: "40px auto",
    padding: "20px"
  },

  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "20px"
  },

  card: {
    background: "#f8f9fa",
    padding: "15px",
    borderRadius: "10px",
    marginBottom: "20px"
  },

  button: {
    padding: "8px 12px",
    background: "#28a745",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer"
  },

  table: {
    border: "1px solid #ddd",
    borderRadius: "8px",
    overflow: "hidden"
  },

  tableHeader: {
    display: "grid",
    gridTemplateColumns: "2fr 1fr 1fr 1fr",
    background: "#007bff",
    color: "#fff",
    padding: "10px",
    fontWeight: "bold"
  },

  row: {
    display: "grid",
    gridTemplateColumns: "2fr 1fr 1fr 1fr",
    padding: "10px",
    borderBottom: "1px solid #eee"
  }

};

export default InvoiceDetail;