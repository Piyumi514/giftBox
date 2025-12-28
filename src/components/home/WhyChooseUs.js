const WhyChooseUs = () => {
  return (
    <section style={styles.section}>
      <h2>Why Choose GiftBox Co?</h2>

      <div style={styles.grid}>
        <div style={styles.card}>Thoughtfully Curated</div>
        <div style={styles.card}>Premium Quality</div>
        <div style={styles.card}>Joyful Gifting</div>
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
    padding: "30px",
    backgroundColor: "#fff",
    borderRadius: "10px",
    boxShadow: "0 0 10px rgba(0,0,0,0.05)",
  },
};

export default WhyChooseUs;
