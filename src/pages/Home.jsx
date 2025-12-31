const Home = () => (
  <div>
    <section className="hero">
      <h1>CradZap</h1>
      <p>Professional digital business cards starting at just ₹99. Delivered in 24 hours!</p>
      <a href="/contact" className="btn">Get Started →</a>
    </section>
    
    <div className="container">
      <div className="cards">
        <div className="card">
          <h3>⚡ Fast Delivery</h3>
          <p>Ready within 24 hours after payment confirmation</p>
        </div>
        <div className="card">
          <h3>📱 Mobile Ready</h3>
          <p>Perfect for WhatsApp sharing & mobile scanning</p>
        </div>
        <div className="card">
          <h3>🎨 Premium Design</h3>
          <p>5+ modern templates with QR codes included</p>
        </div>
      </div>
    </div>
  </div>
);

export default Home;