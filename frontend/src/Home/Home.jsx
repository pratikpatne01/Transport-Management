import { useNavigate } from 'react-router-dom';
import { useState } from 'react';

export default function Home() {
  const navigate = useNavigate();
  const [hovered, setHovered] = useState(null);

  return (
    <div style={styles.container}>
      {/* Background Elements */}
      <div style={styles.gradientBackground}></div>
      <div style={styles.floatingElements}>
        <div style={styles.floatingCircle1}></div>
        <div style={styles.floatingCircle2}></div>
        <div style={styles.floatingCircle3}></div>
      </div>

      {/* Main Content */}
      <div style={styles.content}>
        {/* Header/Navigation */}
        <header style={styles.header}>
          <div style={styles.logo}>
            <div style={styles.logoIcon}>🚍</div>
            <span style={styles.logoText}>TransitFlow</span>
          </div>
          
          <nav style={styles.nav}>
            <button
              onClick={() => navigate('/login')}
              style={{
                ...styles.navBtn,
                background: hovered === 'login' ? '#4f46e5' : 'transparent'
              }}
              onMouseEnter={() => setHovered('login')}
              onMouseLeave={() => setHovered(null)}
            >
              👤 Login
            </button>
            <button
              onClick={() => navigate('/register')}
              style={{
                ...styles.navBtn,
                ...styles.primaryBtn,
                transform: hovered === 'register' ? 'scale(1.05)' : 'scale(1)'
              }}
              onMouseEnter={() => setHovered('register')}
              onMouseLeave={() => setHovered(null)}
            >
              🚀 Get Started
            </button>
          </nav>
        </header>

        {/* Hero Section */}
        <main style={styles.main}>
          <div style={styles.heroLeft}>
            {/* Main Platform Title */}
            <div style={styles.platformContainer}>
              <h1 style={styles.platformTitle}>
                <span style={styles.platformText}>Platform</span>
              </h1>
            </div>
            
            {/* Description */}
            <p style={styles.description}>
              Book, Manage & Track your travel seamlessly 
              <br />
              with our modern platform
            </p>

            {/* Features List */}
            <div style={styles.featuresGrid}>
              <div style={styles.featureCard}>
                <div style={styles.featureCheckbox}>
                  <div style={styles.checkboxIcon}>✓</div>
                </div>
                <div style={styles.featureContent}>
                  <h3 style={styles.featureTitle}>Live Tracking</h3>
                  <p style={styles.featureDesc}>Real-time vehicle location</p>
                </div>
              </div>

              <div style={styles.featureCard}>
                <div style={styles.featureCheckbox}>
                  <div style={styles.checkboxIcon}>✓</div>
                </div>
                <div style={styles.featureContent}>
                  <h3 style={styles.featureTitle}>Easy Payments</h3>
                  <p style={styles.featureDesc}>Multiple payment options</p>
                </div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div style={styles.ctaButtons}>
              <button
                onClick={() => navigate('/login')}
                style={{
                  ...styles.loginCtaBtn,
                  transform: hovered === 'loginCta' ? 'scale(1.05)' : 'scale(1)'
                }}
                onMouseEnter={() => setHovered('loginCta')}
                onMouseLeave={() => setHovered(null)}
              >
                👤 Login
              </button>
              
              <button
                onClick={() => navigate('/register')}
                style={{
                  ...styles.registerCtaBtn,
                  transform: hovered === 'registerCta' ? 'scale(1.05)' : 'scale(1)'
                }}
                onMouseEnter={() => setHovered('registerCta')}
                onMouseLeave={() => setHovered(null)}
              >
                🚀 Get Started
              </button>
            </div>
          </div>

          {/* Visual Side */}
          <div style={styles.heroRight}>
            <div style={styles.visualCard}>
              <div style={styles.mapContainer}>
                <div style={styles.mapGrid}>
                  <div style={styles.mapLine}></div>
                  <div style={styles.mapLine2}></div>
                  <div style={styles.busIcon}>
                    <div style={styles.busEmoji}>🚍</div>
                    <div style={styles.pulseEffect}></div>
                  </div>
                  <div style={styles.locationMarker}>📍</div>
                  <div style={styles.routeDot1}></div>
                  <div style={styles.routeDot2}></div>
                  <div style={styles.routeDot3}></div>
                </div>
              </div>
              
              <div style={styles.paymentVisual}>
                <div style={styles.paymentCard}></div>
                <div style={styles.paymentPhone}>📱</div>
                <div style={styles.paymentWallet}>💳</div>
              </div>
            </div>
          </div>
        </main>

        {/* Footer */}
        <footer style={styles.footer}>
          <p style={styles.footerText}>
            Join thousands of satisfied commuters today
          </p>
        </footer>
      </div>

      {/* Inline CSS */}
      <style>{`
        /* Hide scrollbar */
        ::-webkit-scrollbar {
          display: none;
        }
        
        * {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        
        /* Animations */
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(5deg); }
        }
        
        @keyframes pulse {
          0%, 100% { transform: scale(1); opacity: 0.8; }
          50% { transform: scale(1.2); opacity: 1; }
        }
        
        @keyframes slideIn {
          from { transform: translateX(100px); opacity: 0; }
          to { transform: translateX(0); opacity: 1; }
        }
        
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes moveBus {
          0% { transform: translateX(0) translateY(0); }
          25% { transform: translateX(20px) translateY(-10px); }
          50% { transform: translateX(40px) translateY(0); }
          75% { transform: translateX(60px) translateY(-10px); }
          100% { transform: translateX(80px) translateY(0); }
        }
        
        body {
          margin: 0;
          padding: 0;
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif;
          overflow: hidden;
        }
        
        @media (max-width: 1024px) {
          .main {
            flex-direction: column !important;
            gap: 50px !important;
          }
          
          .hero-left, .hero-right {
            width: 100% !important;
          }
          
          .platform-title {
            font-size: 5rem !important;
          }
          
          .visual-card {
            max-width: 600px !important;
            margin: 0 auto !important;
          }
        }
        
        @media (max-width: 768px) {
          .header {
            padding: 20px !important;
            flex-direction: column !important;
            gap: 20px !important;
          }
          
          .nav {
            width: 100% !important;
            justify-content: center !important;
          }
          
          .platform-title {
            font-size: 4rem !important;
          }
          
          .description {
            font-size: 1.3rem !important;
          }
          
          .cta-buttons {
            flex-direction: column !important;
            align-items: center !important;
          }
          
          .cta-buttons button {
            width: 100% !important;
            max-width: 300px !important;
          }
        }
        
        @media (max-width: 480px) {
          .content {
            padding: 15px !important;
          }
          
          .platform-title {
            font-size: 3rem !important;
          }
          
          .description {
            font-size: 1.1rem !important;
          }
          
          .feature-card {
            flex-direction: column !important;
            text-align: center !important;
            align-items: center !important;
          }
          
          .visual-card {
            transform: scale(0.9) !important;
          }
        }
      `}</style>
    </div>
  );
}

const styles = {
  container: {
    width: '100vw',
    height: '100vh',
    background: '#ffffff',
    overflow: 'hidden',
    position: 'relative',
  },
  gradientBackground: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: 'linear-gradient(135deg, #f8fafc 0%, #f1f5f9 50%, #ffffff 100%)',
  },
  floatingElements: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    overflow: 'hidden',
  },
  floatingCircle1: {
    position: 'absolute',
    width: '300px',
    height: '300px',
    borderRadius: '50%',
    background: 'linear-gradient(45deg, rgba(79, 70, 229, 0.1), rgba(124, 58, 237, 0.05))',
    top: '10%',
    left: '5%',
    animation: 'float 15s ease-in-out infinite',
  },
  floatingCircle2: {
    position: 'absolute',
    width: '200px',
    height: '200px',
    borderRadius: '50%',
    background: 'linear-gradient(45deg, rgba(249, 115, 22, 0.05), rgba(251, 146, 60, 0.1))',
    bottom: '15%',
    right: '10%',
    animation: 'float 20s ease-in-out infinite 2s',
  },
  floatingCircle3: {
    position: 'absolute',
    width: '150px',
    height: '150px',
    borderRadius: '50%',
    background: 'linear-gradient(45deg, rgba(16, 185, 129, 0.1), rgba(5, 150, 105, 0.05))',
    top: '60%',
    left: '80%',
    animation: 'float 18s ease-in-out infinite 1s',
  },
  content: {
    position: 'relative',
    zIndex: 2,
    maxWidth: '1400px',
    margin: '0 auto',
    padding: '30px',
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '20px 0',
    animation: 'fadeIn 0.8s ease-out',
  },
  logo: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
  },
  logoIcon: {
    fontSize: '36px',
  },
  logoText: {
    fontSize: '28px',
    fontWeight: '700',
    background: 'linear-gradient(45deg, #4f46e5, #7c3aed)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
  },
  nav: {
    display: 'flex',
    gap: '15px',
    alignItems: 'center',
  },
  navBtn: {
    padding: '10px 25px',
    fontSize: '0.95rem',
    fontWeight: '600',
    color: '#4f46e5',
    border: '2px solid #4f46e5',
    borderRadius: '8px',
    background: 'transparent',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
  },
  primaryBtn: {
    background: 'linear-gradient(45deg, #4f46e5, #7c3aed)',
    color: 'white',
    border: 'none',
    boxShadow: '0 4px 15px rgba(79, 70, 229, 0.3)',
  },
  main: {
    flex: 1,
    display: 'flex',
    alignItems: 'center',
    gap: '80px',
    padding: '40px 0',
  },
  heroLeft: {
    flex: 1,
    animation: 'fadeIn 1s ease-out 0.2s both',
  },
  platformContainer: {
    marginBottom: '30px',
  },
  platformTitle: {
    fontSize: '6rem',
    fontWeight: '900',
    margin: 0,
    lineHeight: '1',
    letterSpacing: '-3px',
    color: '#1e293b',
  },
  platformText: {
    background: 'linear-gradient(45deg, #1e293b, #4f46e5)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
  },
  description: {
    fontSize: '1.5rem',
    lineHeight: '1.6',
    color: '#64748b',
    margin: '0 0 50px 0',
    fontWeight: '400',
    maxWidth: '600px',
  },
  featuresGrid: {
    display: 'flex',
    flexDirection: 'column',
    gap: '25px',
    marginBottom: '50px',
  },
  featureCard: {
    display: 'flex',
    alignItems: 'center',
    gap: '20px',
    padding: '25px',
    background: 'rgba(255, 255, 255, 0.8)',
    backdropFilter: 'blur(10px)',
    borderRadius: '20px',
    border: '1px solid rgba(226, 232, 240, 0.8)',
    boxShadow: '0 10px 40px rgba(0, 0, 0, 0.05)',
    transition: 'all 0.3s ease',
    cursor: 'pointer',
    maxWidth: '500px',
  },
  featureCheckbox: {
    width: '60px',
    height: '60px',
    background: 'linear-gradient(45deg, #4f46e5, #7c3aed)',
    borderRadius: '12px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  checkboxIcon: {
    fontSize: '28px',
    color: 'white',
    fontWeight: 'bold',
  },
  featureContent: {
    flex: 1,
  },
  featureTitle: {
    fontSize: '1.5rem',
    fontWeight: '600',
    color: '#1e293b',
    margin: '0 0 8px 0',
  },
  featureDesc: {
    fontSize: '1rem',
    color: '#64748b',
    margin: 0,
    lineHeight: '1.5',
  },
  ctaButtons: {
    display: 'flex',
    gap: '20px',
    flexWrap: 'wrap',
  },
  loginCtaBtn: {
    padding: '18px 45px',
    fontSize: '1.1rem',
    fontWeight: '600',
    background: 'white',
    color: '#4f46e5',
    border: '2px solid #4f46e5',
    borderRadius: '12px',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    boxShadow: '0 8px 25px rgba(79, 70, 229, 0.15)',
    minWidth: '160px',
  },
  registerCtaBtn: {
    padding: '18px 45px',
    fontSize: '1.1rem',
    fontWeight: '600',
    background: 'linear-gradient(45deg, #4f46e5, #7c3aed)',
    color: 'white',
    border: 'none',
    borderRadius: '12px',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    boxShadow: '0 8px 25px rgba(79, 70, 229, 0.3)',
    minWidth: '160px',
  },
  heroRight: {
    flex: 1,
    animation: 'slideIn 1s ease-out 0.4s both',
  },
  visualCard: {
    background: 'white',
    borderRadius: '30px',
    padding: '40px',
    boxShadow: '0 30px 80px rgba(0, 0, 0, 0.1)',
    border: '1px solid rgba(226, 232, 240, 0.8)',
  },
  mapContainer: {
    height: '250px',
    background: '#f8fafc',
    borderRadius: '20px',
    position: 'relative',
    overflow: 'hidden',
    marginBottom: '40px',
  },
  mapGrid: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundImage: `
      linear-gradient(to right, rgba(30, 41, 59, 0.1) 1px, transparent 1px),
      linear-gradient(to bottom, rgba(30, 41, 59, 0.1) 1px, transparent 1px)
    `,
    backgroundSize: '40px 40px',
  },
  mapLine: {
    position: 'absolute',
    top: '50%',
    left: '10%',
    width: '80%',
    height: '3px',
    background: 'linear-gradient(90deg, transparent, #4f46e5, transparent)',
  },
  mapLine2: {
    position: 'absolute',
    top: '30%',
    left: '20%',
    width: '60%',
    height: '3px',
    background: 'linear-gradient(90deg, transparent, #7c3aed, transparent)',
  },
  busIcon: {
    position: 'absolute',
    top: '45%',
    left: '15%',
    zIndex: 2,
  },
  busEmoji: {
    fontSize: '40px',
    animation: 'moveBus 4s ease-in-out infinite',
  },
  pulseEffect: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: '80px',
    height: '80px',
    borderRadius: '50%',
    background: 'rgba(79, 70, 229, 0.1)',
    animation: 'pulse 2s ease-in-out infinite',
  },
  locationMarker: {
    position: 'absolute',
    top: '25%',
    right: '25%',
    fontSize: '28px',
    animation: 'float 3s ease-in-out infinite 0.5s',
  },
  routeDot1: {
    position: 'absolute',
    width: '12px',
    height: '12px',
    borderRadius: '50%',
    background: '#4f46e5',
    top: '50%',
    left: '10%',
  },
  routeDot2: {
    position: 'absolute',
    width: '12px',
    height: '12px',
    borderRadius: '50%',
    background: '#7c3aed',
    top: '30%',
    left: '20%',
  },
  routeDot3: {
    position: 'absolute',
    width: '12px',
    height: '12px',
    borderRadius: '50%',
    background: '#10b981',
    top: '50%',
    right: '10%',
  },
  paymentVisual: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    gap: '30px',
  },
  paymentCard: {
    width: '100px',
    height: '60px',
    background: 'linear-gradient(45deg, #4f46e5, #7c3aed)',
    borderRadius: '12px',
    boxShadow: '0 10px 30px rgba(79, 70, 229, 0.3)',
  },
  paymentPhone: {
    fontSize: '40px',
    animation: 'float 3s ease-in-out infinite 1s',
  },
  paymentWallet: {
    fontSize: '40px',
    animation: 'float 3s ease-in-out infinite 1.5s',
  },
  footer: {
    padding: '30px 0',
    textAlign: 'center',
    borderTop: '1px solid rgba(226, 232, 240, 0.8)',
    animation: 'fadeIn 1s ease-out 0.6s both',
  },
  footerText: {
    fontSize: '1rem',
    color: '#94a3b8',
    margin: 0,
    fontWeight: '500',
  },
};