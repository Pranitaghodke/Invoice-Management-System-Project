import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../services/api";


const AddPayment = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  

  const [payment, setPayment] = useState({
    paymentAmount: "",
    paymentMethod: "",
    referenceNumber: ""
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setPayment({
      ...payment,
      [name]:
        name === "paymentAmount" ? Number(value) : value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await api.post(`/invoices/${id}/payments`, payment);
      alert("Payment added successfully!");
      navigate(`/invoices/${id}`);
    } catch (err) {
      console.log(err.response);
      alert("Error adding payment");
    } finally {
      setLoading(false);
    }
  };

  return (
  <div style={styles.container}>
    <div style={styles.card}>
      <h2 style={styles.title}>Add Payment</h2>

      <form onSubmit={handleSubmit} style={styles.form}>

        <div>
          <label>Amount</label>
          <input
            type="number"
            name="paymentAmount"
            value={payment.paymentAmount}
            onChange={handleChange}
            style={styles.input}
            required
          />
        </div>

        <div>
          <label>Payment Method</label>
          <input
            type="text"
            name="paymentMethod"
            placeholder="Cash / UPI / Card"
            value={payment.paymentMethod}
            onChange={handleChange}
            style={styles.input}
            required
          />
        </div>

        <div>
          <label>Reference Number</label>
          <input
            type="text"
            name="referenceNumber"
            placeholder="Optional"
            value={payment.referenceNumber}
            onChange={handleChange}
            style={styles.input}
          />
        </div>

        <button type="submit" style={styles.button}>
          {loading ? "Adding..." : "Add Payment"}
        </button>

      </form>
    </div>
  </div>
);
};

const styles = {
  container: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#f5f7fa"
  },

  card: {
    background: "#fff",
    padding: "30px",
    borderRadius: "12px",
    width: "350px",
    boxShadow: "0 8px 20px rgba(0,0,0,0.1)"
  },

  title: {
    textAlign: "center",
    marginBottom: "20px"
  },

  form: {
    display: "flex",
    flexDirection: "column",
    gap: "15px"
  },

  input: {
    width: "100%",
    padding: "10px",
    borderRadius: "6px",
    border: "1px solid #ccc",
    marginTop: "5px"
  },

  button: {
    marginTop: "10px",
    padding: "10px",
    background: "#28a745",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontWeight: "bold"
  }
};

export default AddPayment;