import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import './index.css';

const Navbar = () => {
  const location = useLocation();
  return (
    <nav className="navbar">
      <div className="container">
        <h1 className="logo">CradZap</h1>
        <div className="nav-links">
          <Link to="/" className={location.pathname === '/' ? 'active' : ''}>Home</Link>
          <Link to="/about" className={location.pathname === '/about' ? 'active' : ''}>About</Link>
          <Link to="/contact" className={location.pathname === '/contact' ? 'active' : ''}>Contact</Link>
        </div>
      </div>
    </nav>
  );
};

const Home = () => (
  <div>
    {/* Hero Section - CLEAN */}
    <section className="hero">
      <div className="container">
        <h1>CradZap</h1>
        <p>Professional digital business cards starting at just <span style={{color: '#00d4ff'}}>₹99</span><br/>Delivered in 24 hours!</p>
        <Link to="/contact" className="btn">Create My Card →</Link>
      </div>
    </section>
    
    {/* Why Choose Section */}
    <div className="container" style={{padding: '6rem 0'}}>
      <h2 style={{
        fontSize: '2.8rem',
        textAlign: 'center',
        marginBottom: '4rem',
        color: '#ffffff'
      }}>Why Choose CradZap?</h2>
      
      <div className="cards">
        <div className="card">
          <h3>⚡ Lightning Fast</h3>
          <p>Design → Review → Delivered in just <strong>24 hours</strong></p>
        </div>
        <div className="card">
          <h3>📱 WhatsApp Ready</h3>
          <p>Share anywhere, scan everywhere – works on all phones</p>
        </div>
        <div className="card">
          <h3>🎨 Premium Quality</h3>
          <p>Modern designs, gradients – professional look guaranteed</p>
        </div>
        <div className="card">
          <h3>💰 Super Affordable</h3>
          <p>Starting <strong>₹99 only</strong> – no hidden charges</p>
        </div>
      </div>
    </div>

    {/* SERVICES Section */}
    <div className="container" style={{padding: '4rem 0', background: 'rgba(255,255,255,0.05)', borderRadius: '20px', margin: '4rem 0'}}>
      <h2 style={{
        fontSize: '2.8rem',
        textAlign: 'center',
        marginBottom: '3rem',
        color: '#ffffff'
      }}>What We Offer</h2>
      
      <div className="cards">
        <div className="card">
          <h3>🎨 Custom QR Cards</h3>
          <p>Your name, photo, profession with scannable QR code</p>
        </div>
        <div className="card">
          <h3>📱 vCard Format</h3>
          <p>1 scan = auto save to phone contacts (no typing!)</p>
        </div>
        <div className="card">
          <h3>🔗 Social Links</h3>
          <p>WhatsApp, Instagram, LinkedIn, Website - all clickable</p>
        </div>
        <div className="card">
          <h3>💎 Premium Templates</h3>
          <p>Modern gradient designs with professional effects</p>
        </div>
        <div className="card">
          <h3>⚡ Express Delivery</h3>
          <p>Designed & delivered on WhatsApp in 24 hours flat</p>
        </div>
        <div className="card">
          <h3>📲 Mobile Optimized</h3>
          <p>Perfect for WhatsApp sharing & instant mobile scanning</p>
        </div>
      </div>
    </div>

    {/* Pricing */}
    <div className="container" style={{padding: '6rem 0'}}>
      <h2 style={{textAlign: 'center', fontSize: '2.5rem', marginBottom: '3rem', color: '#ffffff'}}>Pricing Plans</h2>
      <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr)', gap: '2rem'}}>
        <div className="card" style={{textAlign: 'center'}}>
          <h3 style={{fontSize: '2.5rem', marginBottom: '1rem', color: '#00d4ff'}}>₹99</h3>
          <p><strong>Basic</strong><br/>Name + QR + Phone</p>
        </div>
        <div className="card" style={{textAlign: 'center', border: '2px solid #00d4ff'}}>
          <h3 style={{fontSize: '2.5rem', marginBottom: '1rem', color: '#00d4ff'}}>₹199</h3>
          <p><strong>Premium</strong><br/>+ Logo + Social Links</p>
        </div>
        <div className="card" style={{textAlign: 'center'}}>
          <h3 style={{fontSize: '2.5rem', marginBottom: '1rem', color: '#00d4ff'}}>₹299</h3>
          <p><strong>Pro</strong><br/>+ Animations + Custom Design</p>
        </div>
      </div>
    </div>

    {/* Stats */}
    <div className="container" style={{padding: '4rem 0', textAlign: 'center'}}>
      <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr)', gap: '3rem'}}>
        <div>
          <div style={{fontSize: '4rem', color: '#00d4ff', marginBottom: '1rem', fontWeight: 'bold'}}>500+</div>
          <p style={{color: '#94a3b8', fontSize: '1.1rem'}}>Happy Clients</p>
        </div>
        <div>
          <div style={{fontSize: '4rem', color: '#00d4ff', marginBottom: '1rem', fontWeight: 'bold'}}>24h</div>
          <p style={{color: '#94a3b8', fontSize: '1.1rem'}}>Delivery Time</p>
        </div>
        <div>
          <div style={{fontSize: '4rem', color: '#00d4ff', marginBottom: '1rem', fontWeight: 'bold'}}>₹99</div>
          <p style={{color: '#94a3b8', fontSize: '1.1rem'}}>Starting Price</p>
        </div>
      </div>
    </div>

    {/* Final CTA */}
    <div className="container" style={{padding: '6rem 0', textAlign: 'center'}}>
      <h3 style={{fontSize: '2rem', marginBottom: '2rem', color: '#94a3b8'}}>Ready to get your digital business card?</h3>
      <Link to="/contact" className="btn" style={{padding: '1.8rem 5rem', fontSize: '1.3rem'}}>Start Your Order → ₹99</Link>
    </div>
  </div>
);

const About = () => (
  <div style={{padding: '100px 0'}}>
    <div className="container">
      {/* Hero Section */}
      <section className="hero" style={{padding: '0 0 60px', textAlign: 'left'}}>
        <h1 style={{fontSize: '3.5rem', textAlign: 'center'}}>About CradZap</h1>
        <p style={{fontSize: '1.2rem', textAlign: 'center', maxWidth: '700px', margin: '0 auto'}}>
          Modern digital business cards for professionals who want to stand out
        </p>
      </section>

      {/* Company Info */}
      <div style={{background: 'rgba(255,255,255,0.05)', padding: '4rem 0', borderRadius: '25px', margin: '4rem 0'}}>
        <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center'}}>
          <div>
            <h2 style={{fontSize: '2.5rem', color: '#00d4ff', marginBottom: '2rem'}}>Why Digital Cards?</h2>
            <ul style={{listStyle: 'none', padding: 0}}>
              <li style={{marginBottom: '1.5rem', fontSize: '1.1rem'}}>
                <span style={{color: '#00d4ff', fontWeight: 'bold', fontSize: '1.2rem', marginRight: '1rem'}}>✅</span>
                No more paper waste – 100% digital
              </li>
              <li style={{marginBottom: '1.5rem', fontSize: '1.1rem'}}>
                <span style={{color: '#00d4ff', fontWeight: 'bold', fontSize: '1.2rem', marginRight: '1rem'}}>✅</span>
                1 scan = instant contact save (no typing!)
              </li>
              <li style={{marginBottom: '1.5rem', fontSize: '1.1rem'}}>
                <span style={{color: '#00d4ff', fontWeight: 'bold', fontSize: '1.2rem', marginRight: '1rem'}}>✅</span>
                Share via WhatsApp, email, SMS instantly
              </li>
              <li style={{marginBottom: '1.5rem', fontSize: '1.1rem'}}>
                <span style={{color: '#00d4ff', fontWeight: 'bold', fontSize: '1.2rem', marginRight: '1rem'}}>✅</span>
                Update anytime – never outdated
              </li>
            </ul>
          </div>
          <div style={{textAlign: 'center'}}>
            <div style={{
              width: '300px', 
              height: '400px', 
              background: 'linear-gradient(135deg, rgba(0,212,255,0.1), rgba(0,212,255,0.05))',
              borderRadius: '25px',
              border: '2px solid rgba(0,212,255,0.3)',
              margin: '0 auto',
              padding: '2rem',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <div style={{fontSize: '4rem', marginBottom: '1rem'}}>📱</div>
              <h3 style={{color: '#00d4ff', fontSize: '1.5rem', marginBottom: '1rem'}}>Your Digital Card</h3>
              <div style={{
                width: '120px', 
                height: '120px', 
                background: 'white', 
                borderRadius: '20px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#333',
                fontWeight: 'bold',
                fontSize: '0.9rem',
                marginBottom: '1rem'
              }}>QR CODE</div>
              <p style={{color: '#94a3b8', fontSize: '0.9rem'}}>Scan Me!</p>
            </div>
          </div>
        </div>
      </div>

      {/* Our Process */}
      <div style={{margin: '6rem 0'}}>
        <h2 style={{fontSize: '2.5rem', textAlign: 'center', color: '#ffffff', marginBottom: '4rem'}}>How It Works</h2>
        <div className="cards">
          <div className="card">
            <h3 style={{fontSize: '1.5rem'}}>1. Fill Form</h3>
            <p>Tell us your name, business, design preferences in 2 minutes</p>
          </div>
          <div className="card">
            <h3 style={{fontSize: '1.5rem'}}>2. We Design</h3>
            <p>Our team creates your custom digital card (24hr delivery)</p>
          </div>
          <div className="card">
            <h3 style={{fontSize: '1.5rem'}}>3. You Get It</h3>
            <p>Receive via WhatsApp - ready to share & scan instantly!</p>
          </div>
        </div>
      </div>

      {/* Who We Serve */}
      <div style={{margin: '6rem 0'}}>
        <h2 style={{fontSize: '2.5rem', textAlign: 'center', color: '#ffffff', marginBottom: '4rem'}}>Perfect For</h2>
        <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr)', gap: '2rem'}}>
          <div className="card" style={{textAlign: 'center'}}>
            <div style={{fontSize: '3rem', marginBottom: '1rem'}}>💼</div>
            <h3>Business Owners</h3>
            <p>Impress clients with modern digital cards</p>
          </div>
          <div className="card" style={{textAlign: 'center'}}>
            <div style={{fontSize: '3rem', marginBottom: '1rem'}}>💻</div>
            <h3>Freelancers</h3>
            <p>Share portfolio & services instantly</p>
          </div>
          <div className="card" style={{textAlign: 'center'}}>
            <div style={{fontSize: '3rem', marginBottom: '1rem'}}>👨‍🏫</div>
            <h3>Professionals</h3>
            <p>Doctors, lawyers, consultants - all welcome</p>
          </div>
          <div className="card" style={{textAlign: 'center'}}>
            <div style={{fontSize: '3rem', marginBottom: '1rem'}}>🎤</div>
            <h3>Influencers</h3>
            <p>Social media links + contact in one scan</p>
          </div>
        </div>
      </div>

      {/* CTA */}
      <div style={{textAlign: 'center', margin: '6rem 0'}}>
        <h3 style={{fontSize: '2rem', marginBottom: '2rem', color: '#94a3b8'}}>Join 500+ professionals who upgraded their business cards</h3>
        <Link to="/contact" className="btn" style={{padding: '1.8rem 5rem', fontSize: '1.3rem'}}>
          Get Your Card → ₹99
        </Link>
      </div>
    </div>
  </div>
);


const Contact = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData);
    // APNA WHATSAPP NUMBER YAHAN DAALO
    const whatsappUrl = `https://wa.me/919876543210?text=Hi!%20New%20Order:%20${data.name}%20|%20${data.phone}%20|%20${data.details.substring(0,50)}...`;
    window.open(whatsappUrl, '_blank');
    alert('✅ Message sent to WhatsApp! Reply in 1 hour.');
    e.target.reset();
  };

  return (
    <div style={{padding: '100px 0'}}>
      <div className="container">
        <section className="hero" style={{padding: '0 0 60px', textAlign: 'left'}}>
          <h1 style={{fontSize: '3.5rem', textAlign: 'center'}}>Order Form</h1>
          <p style={{fontSize: '1.2rem', textAlign: 'center'}}>Fill details → Get custom card in 24hrs</p>
        </section>
        
        <div className="form-container">
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Full Name *</label>
              <input name="name" placeholder="Your full name" required />
            </div>
            <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginBottom: '2rem'}}>
              <div className="form-group">
                <label>WhatsApp Number *</label>
                <input name="phone" type="tel" placeholder="9876543210" required />
              </div>
              <div className="form-group">
                <label>Email</label>
                <input name="email" type="email" placeholder="your@email.com" />
              </div>
            </div>
            <div className="form-group">
              <label>Business Details *</label>
              <textarea name="details" rows="5" placeholder="What business? Design ideas? Logo? Colors?" required />
            </div>
            <button type="submit" className="btn">Place Order → ₹99</button>
          </form>
        </div>
      </div>
    </div>
  );
};

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </Router>
  );
}

export default App;