import { useEffect, useState } from "react";
import api from "../services/api";
import {
  PieChart, Pie, Cell, Tooltip
} from "recharts";

const AgingDashboard = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    api.get("/invoices") // temporary
      .then(res => calculateAging(res.data))
      .catch(err => console.log(err));
  }, []);

  const calculateAging = (invoices) => {
    const today = new Date();

    let aging = {
      "0-30": 0,
      "31-60": 0,
      "61-90": 0,
      "90+": 0
    };

    invoices.forEach(inv => {
      const due = new Date(inv.dueDate);
      const diff = (today - due) / (1000 * 60 * 60 * 24);

      if (diff <= 30) aging["0-30"] += inv.outstandingBalance;
      else if (diff <= 60) aging["31-60"] += inv.outstandingBalance;
      else if (diff <= 90) aging["61-90"] += inv.outstandingBalance;
      else aging["90+"] += inv.outstandingBalance;
    });

    setData(aging);
  };

  const chartData = Object.entries(data).map(([key, value]) => ({
  name: key,
  value
}));

const COLORS = ["#3b82f6", "#10b981", "#f59e0b", "#ef4444"];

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
    gridTemplateColumns: "repeat(4, 1fr)",
    gap: "15px",
    marginBottom: "30px"
  },

  card: {
    background: "#fff",
    padding: "15px",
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
    <h2 style={styles.title}>Aging Dashboard</h2>

    {/* Cards */}
    <div style={styles.cards}>
      {Object.entries(data).map(([key, value]) => (
        <div key={key} style={styles.card}>
          <h3>{key} Days</h3>
          <p>₹ {value}</p>
        </div>
      ))}
    </div>

    {/* Chart */}
    <div style={styles.chart}>
      <PieChart width={400} height={300}>
        <Pie
          data={chartData}
          dataKey="value"
          nameKey="name"
          outerRadius={100}
          label
        >
          {chartData.map((entry, index) => (
            <Cell key={index} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>
        <Tooltip />
      </PieChart>
    </div>
  </div>
);

};

export default AgingDashboard;