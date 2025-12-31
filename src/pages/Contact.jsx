const Contact = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert('✅ Order sent to WhatsApp! We will reply in 1 hour.');
    e.target.reset();
  };

  return (
    <div style={{padding: '100px 0'}}>
      <div className="container">
        <h1 style={{fontSize: '3.5rem', textAlign: 'center', marginBottom: '1rem'}}>Order Form</h1>
        <p style={{textAlign: 'center', fontSize: '1.2rem', marginBottom: '3rem'}}>Fill details → Get card in 24hrs</p>
        
        <div className="form-container">
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Full Name *</label>
              <input name="name" placeholder="Your name" required />
            </div>
            <div className="form-group">
              <label>WhatsApp *</label>
              <input name="phone" type="tel" placeholder="eg: 9876543210" required />
            </div>
            <div className="form-group">
              <label>Business Details *</label>
              <textarea name="details" rows="4" placeholder="What you do? Design ideas?" required />
            </div>
            <button type="submit" className="btn">Place Order → ₹99</button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;