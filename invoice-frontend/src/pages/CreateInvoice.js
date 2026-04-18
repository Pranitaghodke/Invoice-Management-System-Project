import { useState } from "react";
import api from "../services/api";
import { useNavigate } from "react-router-dom";

const CreateInvoice = () => {
  const navigate = useNavigate();

  const [invoice, setInvoice] = useState({
    customerId: "",
    quoteId: "",
    invoiceDate: "",
    dueDate: "",
    discount: 0,
    tax: 0,
    lineItems: [
      { description: "", quantity: 1, unitPrice: 0 }
    ]
  });

  const [loading, setLoading] = useState(false);

  // ✅ Handle main fields (with number fix)
  const handleChange = (e) => {
    const { name, value } = e.target;

    setInvoice({
      ...invoice,
      [name]:
        name === "customerId" ||
        name === "quoteId" ||
        name === "discount" ||
        name === "tax"
          ? Number(value)
          : value,
    });
  };

  // ✅ Handle line items (with number fix)
  const handleLineChange = (index, e) => {
    const { name, value } = e.target;

    const updatedItems = [...invoice.lineItems];

    updatedItems[index][name] =
      name === "quantity" || name === "unitPrice"
        ? Number(value)
        : value;

    setInvoice({ ...invoice, lineItems: updatedItems });
  };

  // ➕ Add row
  const addLineItem = () => {
    setInvoice({
      ...invoice,
      lineItems: [
        ...invoice.lineItems,
        { description: "", quantity: 1, unitPrice: 0 }
      ]
    });
  };

  // ❌ Remove row
  const removeLineItem = (index) => {
    const updatedItems = invoice.lineItems.filter((_, i) => i !== index);
    setInvoice({ ...invoice, lineItems: updatedItems });
  };

  // 💰 Calculate total
  const calculateTotal = () => {
    let total = invoice.lineItems.reduce(
      (sum, item) => sum + item.quantity * item.unitPrice,
      0
    );

    total = total - invoice.discount + invoice.tax;
    return total;
  };

  // 🚀 Submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (invoice.lineItems.length === 0) {
      alert("Add at least one line item");
      return;
    }

    setLoading(true);

    try {
      await api.post("/invoices", invoice);
      alert("Invoice Created Successfully!");
      navigate("/invoices", { state: { refresh: true } });
    } catch (err) {
      alert("Error creating invoice");
    } finally {
      setLoading(false);
    }
  };

  return (
  <div style={styles.container}>
    <h2 style={styles.heading}>Create Invoice</h2>

    <form onSubmit={handleSubmit} style={styles.form}>

      {/* Invoice Info */}
      <div style={styles.grid}>
        <div>
          <label>Customer ID</label>
          <input
            type="number"
            name="customerId"
            value={invoice.customerId}
            onChange={handleChange}
            style={styles.input}
            required
          />
        </div>

        <div>
          <label>Quote ID</label>
          <input
            type="number"
            name="quoteId"
            value={invoice.quoteId}
            onChange={handleChange}
            style={styles.input}
          />
        </div>

        <div>
          <label>Invoice Date</label>
          <input
            type="date"
            name="invoiceDate"
            value={invoice.invoiceDate}
            onChange={handleChange}
            style={styles.input}
            required
          />
        </div>

        <div>
          <label>Due Date</label>
          <input
            type="date"
            name="dueDate"
            value={invoice.dueDate}
            onChange={handleChange}
            style={styles.input}
            required
          />
        </div>

        <div>
          <label>Discount</label>
          <input
            type="number"
            name="discount"
            value={invoice.discount}
            onChange={handleChange}
            style={styles.input}
          />
        </div>

        <div>
          <label>Tax</label>
          <input
            type="number"
            name="tax"
            value={invoice.tax}
            onChange={handleChange}
            style={styles.input}
          />
        </div>
      </div>

      {/* Line Items */}
      <h3 style={styles.subHeading}>Line Items</h3>

     <div style={styles.tableHeader}>
  <span>Description</span>
  <span>Qty</span>
  <span>Unit Price</span>
  <span>Total</span>
  <span></span>
</div>
      {invoice.lineItems.map((item, index) => (
        <div key={index} style={styles.row}>
          <input
            type="text"
            name="description"
            placeholder="Item"
            value={item.description}
            onChange={(e) => handleLineChange(index, e)}
            style={styles.input}
          />


<input
  type="number"
  name="quantity"
  placeholder="Qty"
  value={item.quantity}
  onChange={(e) => handleLineChange(index, e)}
  style={styles.input}
/>

<input
  type="number"
  name="unitPrice"
  placeholder="Unit Price"
  value={item.unitPrice}
  onChange={(e) => handleLineChange(index, e)}
  style={styles.input}
/>

<span>₹ {item.quantity * item.unitPrice}</span>

          <button
            type="button"
            onClick={() => removeLineItem(index)}
            style={styles.deleteBtn}
          >
            ❌
          </button>
        </div>
      ))}

     <button
  type="button"
  onClick={addLineItem}
  style={{ ...styles.button, ...styles.addBtn }}
>
  ➕ Add Item
</button>

      {/* Total */}
      <h3 style={styles.grandTotal}>
        Grand Total: ₹ {calculateTotal()}
      </h3>
      <h3 style={styles.total}>
  Total: ₹ {calculateTotal()}
</h3>

      <button
  type="submit"
  style={{ ...styles.button, ...styles.submitBtn }}
>
  Create Invoice
</button>
    </form>
  </div>
);
};

const styles = {
  container: {
    maxWidth: "800px", // increased width
    margin: "40px auto",
    padding: "25px",
    background: "#fff",
    borderRadius: "12px",
    boxShadow: "0 5px 15px rgba(0,0,0,0.1)"
  },

  row: {
    display: "flex",
    gap: "10px",
    marginBottom: "10px",
    alignItems: "center"
  },

  input: {
    flex: 1,
    padding: "8px",
    borderRadius: "6px",
    border: "1px solid #ccc"
  },

  label: {
    fontWeight: "bold",
    marginBottom: "5px"
  },

  section: {
    marginBottom: "20px"
  },

  button: {
    padding: "10px",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer"
  },

  addBtn: {
    backgroundColor: "#28a745",
    color: "#fff"
  },

  deleteBtn: {
    backgroundColor: "red",
    color: "#fff"
  },

  submitBtn: {
    backgroundColor: "#007bff",
    color: "#fff",
    marginTop: "10px"
  },

  total: {
    textAlign: "right",
    fontWeight: "bold",
    marginTop: "10px"
  },

  tableHeader: {
  display: "grid",
  gridTemplateColumns: "2fr 1fr 1fr 1fr 50px",
  fontWeight: "bold",
  marginBottom: "10px"
},

row: {
  display: "grid",
  gridTemplateColumns: "2fr 1fr 1fr 1fr 50px",
  gap: "10px",
  alignItems: "center"
}

  
};

export default CreateInvoice;