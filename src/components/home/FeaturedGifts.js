const FeaturedGifts = () => {
  return (
    <section style={styles.section}>
      <h2>Our Featured Gift Boxes</h2>

      <div style={styles.grid}>
        <div style={styles.card}>Birthday Surprise Box</div>
        <div style={styles.card}>Gourmet Delights Box</div>
        <div style={styles.card}>Adventure Essentials</div>
        <div style={styles.card}>Coffee Lover’s Kit</div>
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

export default FeaturedGifts;
