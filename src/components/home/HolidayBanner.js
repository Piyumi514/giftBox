const HolidayBanner = () => {
  return (
    <section style={styles.banner}>
      <h2>Celebrate with Our Holiday Collection</h2>
      <p>Limited edition gift boxes for special moments</p>
      <button style={styles.btn}>Explore Holiday Gifts</button>
    </section>
  );
};

const styles = {
  banner: {
    backgroundColor: "#fbe7ef",
    padding: "60px",
    textAlign: "center",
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

export default HolidayBanner;
