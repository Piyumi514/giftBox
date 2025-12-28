const Navbar = () => {
  return (
    <nav style={styles.nav}>
      <h2 style={styles.logo}>GiftBox Co.</h2>

      <ul style={styles.menu}>
        <li>Home</li>
        <li>Shop</li>
        <li>About</li>
        <li>Login</li>
        <button style={styles.btn}>Sign Up</button>
      </ul>
    </nav>
  );
};

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "20px 60px",
    backgroundColor: "#fff",
  },
  logo: {
    color: "#ff4da6",
  },
  menu: {
    display: "flex",
    gap: "20px",
    listStyle: "none",
    alignItems: "center",
  },
  btn: {
    backgroundColor: "#ff4da6",
    color: "#fff",
    border: "none",
    padding: "8px 14px",
    borderRadius: "6px",
    cursor: "pointer",
  },
};

export default Navbar;
