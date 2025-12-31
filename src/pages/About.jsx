const About = () => (
  <div style={{padding: '100px 0'}}>
    <div className="container">
      <section className="hero" style={{padding: '0 0 60px'}}>
        <h1 style={{fontSize: '3.5rem'}}>Our Services</h1>
        <p style={{fontSize: '1.2rem'}}>Professional digital business cards made just for you</p>
      </section>
      
      <div className="cards">
        <div className="card">
          <h3>🎨 Custom Design</h3>
          <p>Your name, logo, colors, profession – exactly as you want</p>
        </div>
        <div className="card">
          <h3>📱 QR Code</h3>
          <p>1 scan = instant contact save (WhatsApp, phone, email)</p>
        </div>
        <div className="card">
          <h3>⚡ Fast Delivery</h3>
          <p>Ready in 24 hours → WhatsApp pe direct delivery</p>
        </div>
        <div className="card">
          <h3>💎 Premium Templates</h3>
          <p>5+ cyberpunk, gradient, modern designs included</p>
        </div>
        <div className="card">
          <h3>🔗 Social Links</h3>
          <p>Instagram, LinkedIn, website – all clickable links</p>
        </div>
        <div className="card">
          <h3>📱 Mobile Optimized</h3>
          <p>Perfect WhatsApp sharing + mobile scanning</p>
        </div>
      </div>
      
      <div style={{textAlign: 'center', margin: '6rem 0'}}>
        <div style={{fontSize: '1.5rem', color: '#94a3b8', marginBottom: '2rem'}}>
          Starting at just <span style={{color: '#00f5ff', fontSize: '2rem', fontWeight: 'bold'}}>₹99</span>
        </div>
        <a href="/contact" className="btn" style={{padding: '1.5rem 4rem', fontSize: '1.2rem'}}>
          Order Your Card Now
        </a>
      </div>
    </div>
  </div>
);

export default About;