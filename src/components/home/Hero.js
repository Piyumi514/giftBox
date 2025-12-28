const Hero = () => {
  return (
    <section style={styles.hero}>
      <h1 style={styles.title}>Unwrap Joy, Delivered</h1>
      <p style={styles.text}>
        Thoughtfully curated gift boxes for every occasion.
      </p>
      <button style={styles.btn}>Shop the Collection</button>
    </section>
  );
};

const styles = {
  hero: {
    textAlign: "center",
    padding: "100px 20px",
    backgroundColor: "#fdf1f6",
  },
  title: {
    fontSize: "42px",
  },
  text: {
    color: "#555",
  },
  btn: {
    marginTop: "20px",
    padding: "12px 24px",
    backgroundColor: "#ff4da6",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
  },
};

export default Hero;
