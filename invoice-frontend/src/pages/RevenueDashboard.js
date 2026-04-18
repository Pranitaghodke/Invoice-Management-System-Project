import { useEffect, useState } from "react";
import api from "../services/api";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid
} from "recharts";

const RevenueDashboard = () => {
  const [summary, setSummary] = useState({
    total: 0,
    paid: 0,
    outstanding: 0
  });

  useEffect(() => {
    api.get("/invoices")
      .then(res => calculate(res.data))
      .catch(err => console.log(err));
  }, []);

  const calculate = (invoices) => {
    let total = 0;
    let outstanding = 0;

    invoices.forEach(inv => {
      total += inv.grandTotal;
      outstanding += inv.outstandingBalance;
    });

    setSummary({
      total,
      outstanding,
      paid: total - outstanding
    });
  };
  const chartData = [
  { name: "Total", value: summary.total },
  { name: "Paid", value: summary.paid },
  { name: "Outstanding", value: summary.outstanding }
];
const styles = {
 container: {
  maxWidth: "900px",
  margin: "40px auto",
  padding: "20px",
  background: "#f5f7fa",
  borderRadius: "10px"
},

  title: {
    textAlign: "center",
    marginBottom: "20px"
  },

  cards: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: "15px",
    marginBottom: "30px"
  },

  card: {
    background: "#fff",
    padding: "20px",
    borderRadius: "10px",
    textAlign: "center",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)"
  },

  chart: {
    display: "flex",
    justifyContent: "center"
  }
};

  return (
  <div style={styles.container}>
    <h2 style={styles.title}>Revenue Dashboard</h2>

    {/* Cards */}
    <div style={styles.cards}>
      <div style={styles.card}>
        <h3>Total</h3>
        <p>₹ {summary.total}</p>
      </div>

      <div style={styles.card}>
        <h3>Paid</h3>
        <p style={{ color: "green" }}>₹ {summary.paid}</p>
      </div>

      <div style={styles.card}>
        <h3>Outstanding</h3>
        <p style={{ color: "red" }}>₹ {summary.outstanding}</p>
      </div>
    </div>

    {/* Chart */}
    <div style={styles.chart}>
      <BarChart width={500} height={300} data={chartData}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="name" />
        <YAxis />
        <Tooltip />
        <Bar dataKey="value" />
      </BarChart>
    </div>
  </div>
);

  
};

export default RevenueDashboard;