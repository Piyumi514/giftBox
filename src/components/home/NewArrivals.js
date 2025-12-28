const NewArrivals = () => {
  return (
    <section style={{ ...styles.section, backgroundColor: "#fafafa" }}>
      <h2>Fresh Finds: New Arrivals</h2>

      <div style={styles.grid}>
        <div style={styles.card}>Cozy Home Comforts</div>
        <div style={styles.card}>Gardener’s Dream</div>
        <div style={styles.card}>Artisan Chocolate Box</div>
      </div>
    </section>
  );
};

const styles = {
  section: {
    padding: "60px",
    textAlign: "center",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: "20px",
    marginTop: "40px",
  },
  card: {
    padding: "40px",
    backgroundColor: "#fff",
    borderRadius: "10px",
    boxShadow: "0 0 10px rgba(0,0,0,0.05)",
  },
};

export default NewArrivals;
