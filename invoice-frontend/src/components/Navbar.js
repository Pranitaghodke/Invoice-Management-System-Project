import { useNavigate, useLocation } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  const isActive = (path) => location.pathname === path;

  return (
    <div style={styles.navbar}>
      <h3 style={styles.logo}>Invoice System</h3>

      <div style={styles.links}>
        <button
          style={isActive("/invoices") ? styles.activeBtn : styles.btn}
          onClick={() => navigate("/invoices")}
        >
          Invoices
        </button>

        <button
          style={isActive("/aging") ? styles.activeBtn : styles.btn}
          onClick={() => navigate("/aging")}
        >
          Aging
        </button>

        <button
          style={isActive("/revenue") ? styles.activeBtn : styles.btn}
          onClick={() => navigate("/revenue")}
        >
          Revenue
        </button>

        <button style={styles.logout} onClick={logout}>
          Logout
        </button>
      </div>
    </div>
  );
};

const styles = {
  navbar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "15px 30px",
    background: "#1e293b",
    color: "#fff",
    boxShadow: "0 2px 8px rgba(0,0,0,0.2)"
  },

  logo: {
    margin: 0,
    fontSize: "20px",
    fontWeight: "bold"
  },

  links: {
    display: "flex",
    gap: "10px"
  },

  btn: {
    background: "transparent",
    border: "none",
    color: "#cbd5f5",
    padding: "8px 12px",
    cursor: "pointer",
    borderRadius: "6px"
  },

  activeBtn: {
    background: "#3b82f6",
    color: "#fff",
    padding: "8px 12px",
    borderRadius: "6px",
    border: "none",
    cursor: "pointer"
  },

  logout: {
    background: "#ef4444",
    color: "#fff",
    border: "none",
    padding: "8px 12px",
    borderRadius: "6px",
    cursor: "pointer"
  }
};

export default Navbar;