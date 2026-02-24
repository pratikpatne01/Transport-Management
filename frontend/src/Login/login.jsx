import { useState } from 'react';
import { loginUser } from '../api/auth.api';
import { useNavigate, Link } from 'react-router-dom';

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [passwordVisible, setPasswordVisible] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email || !password) {
      setMessage('All fields are required');
      return;
    }

    try {
      setLoading(true);
      setMessage('');

      const res = await loginUser({ email, password });

      localStorage.setItem('token', res.data.token);
      localStorage.setItem('user', JSON.stringify(res.data.user));
      localStorage.setItem('role', res.data.user.role); 
      setMessage('Login successful! Redirecting...');

      setTimeout(() => {
       navigate('/admin');
      }, 1500);

    } catch (err) {
      setMessage(err.response?.data?.message || 'Login failed. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      {/* Main Content Container */}
      <div style={styles.contentWrapper}>
        
        {/* Left Side - Brand Section */}
        <div style={styles.leftPanel}>
          <div style={styles.brandSection}>
            <div style={styles.logoContainer}>
              <div style={styles.logoIcon}>🚍</div>
              <h1 style={styles.brandName}>TransitFlow</h1>
            </div>

            <div style={styles.welcomeSection}>
              <h2 style={styles.welcomeTitle}>Welcome Back!</h2>
              <p style={styles.welcomeText}>
                Sign in to continue your journey with our transportation platform
              </p>
            </div>

            <div style={styles.featuresContainer}>
              <div style={styles.featureCard}>
                <div style={styles.featureIcon}>📍</div>
                <div style={styles.featureContent}>
                  <h4 style={styles.featureTitle}>Live Tracking</h4>
                  <p style={styles.featureDesc}>Real-time vehicle tracking</p>
                </div>
              </div>

              <div style={styles.featureCard}>
                <div style={styles.featureIcon}>💳</div>
                <div style={styles.featureContent}>
                  <h4 style={styles.featureTitle}>Secure Payments</h4>
                  <p style={styles.featureDesc}>Safe & encrypted payments</p>
                </div>
              </div>
            </div>
          </div>

          <div style={styles.supportNote}>
            <p>Need help? <Link to="/contact" style={styles.supportLink}>Contact Support</Link></p>
          </div>
        </div>

        {/* Right Side - Login Form */}
        <div style={styles.rightPanel}>
          <div style={styles.formContainer}>
            <div style={styles.formHeader}>
              <h2 style={styles.formTitle}>Sign In</h2>
              <p style={styles.formSubtitle}>
                Enter your credentials to access your account
              </p>
            </div>

            <form onSubmit={handleSubmit} style={styles.form}>
              {/* Email Input */}
              <div style={styles.inputGroup}>
                <label style={styles.inputLabel}>
                  <span style={styles.labelIcon}>📧</span>
                  Email Address
                </label>
                <input
                  type="email"
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setMessage('');
                  }}
                  style={styles.inputField}
                  required
                  disabled={loading}
                  autoFocus
                />
              </div>

              {/* Password Input */}
              <div style={styles.inputGroup}>
                <div style={styles.passwordHeader}>
                  <label style={styles.inputLabel}>
                    <span style={styles.labelIcon}>🔒</span>
                    Password
                  </label>
                  <button
                    type="button"
                    onClick={() => setPasswordVisible(!passwordVisible)}
                    style={styles.showPasswordBtn}
                  >
                    {passwordVisible ? '👁️ Hide' : '👁️ Show'}
                  </button>
                </div>
                <input
                  type={passwordVisible ? 'text' : 'password'}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    setMessage('');
                  }}
                  style={styles.inputField}
                  required
                  disabled={loading}
                />
              </div>

              {/* Remember Me & Forgot Password */}
              <div style={styles.rememberForgot}>
                <label style={styles.rememberLabel}>
                  <input 
                    type="checkbox" 
                    style={styles.checkbox}
                  />
                  <span>Remember me</span>
                </label>
                <Link to="/forgot-password" style={styles.forgotLink}>
                  Forgot password?
                </Link>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                style={{
                  ...styles.submitButton,
                  ...(loading && styles.buttonDisabled)
                }}
              >
                {loading ? (
                  <>
                    <div style={styles.spinner}></div>
                    Signing In...
                  </>
                ) : (
                  <>
                    <span style={styles.buttonIcon}>🔑</span>
                    Sign In
                  </>
                )}
              </button>

              {/* Message Display */}
              {message && (
                <div style={{
                  ...styles.messageBox,
                  ...(message.includes('successful') ? styles.successBox : styles.errorBox)
                }}>
                  <span style={styles.messageIcon}>
                    {message.includes('successful') ? '✅' : '⚠️'}
                  </span>
                  {message}
                </div>
              )}

              {/* Divider */}
              <div style={styles.divider}>
                <span style={styles.dividerText}>or continue with</span>
              </div>

              {/* Social Login Buttons */}
              <div style={styles.socialButtons}>
                <button type="button" style={styles.googleButton}>
                  <span style={styles.socialIcon}>G</span>
                  Google
                </button>
                <button type="button" style={styles.facebookButton}>
                  <span style={styles.socialIcon}>f</span>
                  Facebook
                </button>
              </div>

              {/* Register Link */}
              <div style={styles.registerSection}>
                <span style={styles.registerText}>
                  Don't have an account?
                </span>
                <Link to="/register" style={styles.registerLink}>
                  Sign up now
                </Link>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    width: '100vw',
    minHeight: '100vh',
    backgroundColor: '#ffffff',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'auto',
    padding: '20px',
  },
  contentWrapper: {
    width: '100%',
    maxWidth: '1200px',
    minHeight: '100vh',
    display: 'flex',
    backgroundColor: '#ffffff',
    boxShadow: '0 0 40px rgba(0, 0, 0, 0.05)',
    borderRadius: '20px',
    overflow: 'hidden',
  },
  leftPanel: {
    flex: 1,
    backgroundColor: '#f8fafc',
    padding: '60px 50px',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    borderRight: '1px solid #e2e8f0',
    minHeight: '100vh',
    '@media (max-width: 1200px)': {
      padding: '50px 40px',
    },
    '@media (max-width: 1024px)': {
      width: '100%',
      minHeight: 'auto',
      borderRight: 'none',
      borderBottom: '1px solid #e2e8f0',
      padding: '50px 40px',
    },
    '@media (max-width: 768px)': {
      padding: '40px 30px',
    },
    '@media (max-width: 480px)': {
      padding: '30px 20px',
    },
    '@media (max-width: 360px)': {
      padding: '25px 15px',
    },
  },
  brandSection: {},
  logoContainer: {
    display: 'flex',
    alignItems: 'center',
    gap: '15px',
    marginBottom: '50px',
    '@media (max-width: 768px)': {
      justifyContent: 'center',
      textAlign: 'center',
    },
    '@media (max-width: 480px)': {
      marginBottom: '40px',
    },
  },
  logoIcon: {
    fontSize: '48px',
    '@media (max-width: 480px)': {
      fontSize: '40px',
    },
    '@media (max-width: 360px)': {
      fontSize: '36px',
    },
  },
  brandName: {
    fontSize: '32px',
    fontWeight: '700',
    color: '#1e293b',
    margin: 0,
    background: 'linear-gradient(45deg, #4f46e5, #7c3aed)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
    '@media (max-width: 480px)': {
      fontSize: '28px',
    },
    '@media (max-width: 360px)': {
      fontSize: '24px',
    },
  },
  welcomeSection: {
    marginBottom: '50px',
    '@media (max-width: 768px)': {
      textAlign: 'center',
    },
    '@media (max-width: 480px)': {
      marginBottom: '40px',
    },
  },
  welcomeTitle: {
    fontSize: '2.5rem',
    fontWeight: '700',
    color: '#1e293b',
    margin: '0 0 20px 0',
    lineHeight: '1.2',
    '@media (max-width: 1024px)': {
      fontSize: '2.2rem',
    },
    '@media (max-width: 768px)': {
      fontSize: '2rem',
      marginBottom: '15px',
    },
    '@media (max-width: 480px)': {
      fontSize: '1.8rem',
    },
    '@media (max-width: 360px)': {
      fontSize: '1.6rem',
    },
  },
  welcomeText: {
    fontSize: '1.2rem',
    color: '#64748b',
    lineHeight: '1.6',
    margin: 0,
    maxWidth: '400px',
    '@media (max-width: 1024px)': {
      fontSize: '1.1rem',
      maxWidth: '100%',
    },
    '@media (max-width: 768px)': {
      textAlign: 'center',
      margin: '0 auto',
    },
    '@media (max-width: 480px)': {
      fontSize: '1rem',
    },
  },
  featuresContainer: {
    marginBottom: '40px',
    '@media (max-width: 768px)': {
      maxWidth: '500px',
      margin: '0 auto 40px',
    },
  },
  featureCard: {
    display: 'flex',
    alignItems: 'center',
    gap: '20px',
    marginBottom: '25px',
    padding: '25px',
    backgroundColor: '#ffffff',
    borderRadius: '16px',
    border: '1px solid #e2e8f0',
    boxShadow: '0 4px 15px rgba(0, 0, 0, 0.03)',
    transition: 'transform 0.3s ease',
    '@media (max-width: 768px)': {
      flexDirection: 'column',
      textAlign: 'center',
      alignItems: 'center',
      gap: '15px',
    },
    '@media (max-width: 480px)': {
      padding: '20px',
      marginBottom: '20px',
    },
    '@media (max-width: 360px)': {
      padding: '15px',
    },
  },
  featureIcon: {
    fontSize: '32px',
    minWidth: '60px',
    height: '60px',
    backgroundColor: '#f1f5f9',
    borderRadius: '12px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
    '@media (max-width: 480px)': {
      minWidth: '50px',
      height: '50px',
      fontSize: '28px',
    },
  },
  featureContent: {
    flex: 1,
    '@media (max-width: 768px)': {
      textAlign: 'center',
    },
  },
  featureTitle: {
    fontSize: '1.2rem',
    fontWeight: '600',
    color: '#1e293b',
    margin: '0 0 8px 0',
    '@media (max-width: 480px)': {
      fontSize: '1.1rem',
      marginBottom: '5px',
    },
  },
  featureDesc: {
    fontSize: '0.95rem',
    color: '#64748b',
    margin: 0,
    lineHeight: '1.5',
    '@media (max-width: 480px)': {
      fontSize: '0.9rem',
    },
  },
  supportNote: {
    fontSize: '0.95rem',
    color: '#64748b',
    paddingTop: '20px',
    borderTop: '1px solid #e2e8f0',
    '@media (max-width: 768px)': {
      textAlign: 'center',
    },
    '@media (max-width: 480px)': {
      fontSize: '0.9rem',
    },
  },
  supportLink: {
    color: '#4f46e5',
    fontWeight: '600',
    textDecoration: 'none',
  },
  rightPanel: {
    flex: 1,
    padding: '60px 50px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#ffffff',
    overflowY: 'auto',
    '@media (max-width: 1200px)': {
      padding: '50px 40px',
    },
    '@media (max-width: 1024px)': {
      width: '100%',
      minHeight: 'auto',
      padding: '50px 40px',
    },
    '@media (max-width: 768px)': {
      padding: '40px 30px',
    },
    '@media (max-width: 480px)': {
      padding: '30px 20px',
    },
    '@media (max-width: 360px)': {
      padding: '25px 15px',
    },
  },
  formContainer: {
    width: '100%',
    maxWidth: '450px',
    '@media (max-width: 1024px)': {
      maxWidth: '500px',
      margin: '0 auto',
    },
  },
  formHeader: {
    marginBottom: '40px',
    textAlign: 'left',
    '@media (max-width: 768px)': {
      textAlign: 'center',
    },
  },
  formTitle: {
    fontSize: '2.8rem',
    fontWeight: '700',
    color: '#1e293b',
    margin: '0 0 15px 0',
    lineHeight: '1.2',
    '@media (max-width: 1024px)': {
      fontSize: '2.5rem',
    },
    '@media (max-width: 768px)': {
      fontSize: '2.2rem',
    },
    '@media (max-width: 480px)': {
      fontSize: '1.8rem',
      marginBottom: '10px',
    },
  },
  formSubtitle: {
    fontSize: '1.1rem',
    color: '#64748b',
    margin: 0,
    lineHeight: '1.5',
    '@media (max-width: 768px)': {
      textAlign: 'center',
    },
    '@media (max-width: 480px)': {
      fontSize: '1rem',
    },
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '25px',
  },
  inputGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
  },
  passwordHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    '@media (max-width: 480px)': {
      flexDirection: 'column',
      alignItems: 'flex-start',
      gap: '8px',
    },
  },
  inputLabel: {
    fontSize: '1rem',
    fontWeight: '600',
    color: '#475569',
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    '@media (max-width: 480px)': {
      fontSize: '0.95rem',
    },
  },
  labelIcon: {
    fontSize: '20px',
    '@media (max-width: 480px)': {
      fontSize: '18px',
    },
  },
  inputField: {
    padding: '18px 20px',
    fontSize: '1rem',
    backgroundColor: '#ffffff',
    border: '2px solid #e2e8f0',
    borderRadius: '12px',
    color: '#1e293b',
    transition: 'all 0.3s ease',
    width: '100%',
    '@media (max-width: 480px)': {
      padding: '16px',
      fontSize: '16px',
    },
  },
  showPasswordBtn: {
    backgroundColor: 'transparent',
    border: 'none',
    color: '#4f46e5',
    fontSize: '0.9rem',
    fontWeight: '500',
    cursor: 'pointer',
    padding: '5px 10px',
    borderRadius: '6px',
    '@media (max-width: 480px)': {
      fontSize: '0.85rem',
      padding: '4px 8px',
    },
  },
  rememberForgot: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    '@media (max-width: 768px)': {
      flexDirection: 'column',
      alignItems: 'flex-start',
      gap: '15px',
    },
  },
  rememberLabel: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    fontSize: '0.95rem',
    color: '#64748b',
    cursor: 'pointer',
    '@media (max-width: 480px)': {
      fontSize: '0.9rem',
    },
  },
  checkbox: {
    width: '18px',
    height: '18px',
    accentColor: '#4f46e5',
    cursor: 'pointer',
    '@media (max-width: 480px)': {
      width: '16px',
      height: '16px',
    },
  },
  forgotLink: {
    fontSize: '0.95rem',
    color: '#4f46e5',
    fontWeight: '600',
    textDecoration: 'none',
    '@media (max-width: 480px)': {
      fontSize: '0.9rem',
    },
  },
  submitButton: {
    padding: '18px',
    fontSize: '1.1rem',
    fontWeight: '600',
    backgroundColor: '#4f46e5',
    color: '#ffffff',
    border: 'none',
    borderRadius: '12px',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '12px',
    boxShadow: '0 8px 25px rgba(79, 70, 229, 0.3)',
    '@media (max-width: 480px)': {
      padding: '16px',
      fontSize: '1rem',
      gap: '10px',
    },
  },
  buttonDisabled: {
    opacity: 0.7,
    cursor: 'not-allowed',
  },
  buttonIcon: {
    fontSize: '20px',
    '@media (max-width: 480px)': {
      fontSize: '18px',
    },
  },
  spinner: {
    width: '22px',
    height: '22px',
    border: '3px solid rgba(255, 255, 255, 0.3)',
    borderTop: '3px solid #ffffff',
    borderRadius: '50%',
    animation: 'spin 1s linear infinite',
    '@media (max-width: 480px)': {
      width: '20px',
      height: '20px',
    },
  },
  messageBox: {
    padding: '18px 20px',
    borderRadius: '12px',
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    fontSize: '1rem',
    fontWeight: '500',
    '@media (max-width: 480px)': {
      padding: '16px',
      fontSize: '0.95rem',
      gap: '10px',
    },
  },
  successBox: {
    backgroundColor: '#f0fdf4',
    color: '#166534',
    border: '1px solid #bbf7d0',
  },
  errorBox: {
    backgroundColor: '#fef2f2',
    color: '#991b1b',
    border: '1px solid #fecaca',
  },
  messageIcon: {
    fontSize: '20px',
    '@media (max-width: 480px)': {
      fontSize: '18px',
    },
  },
  divider: {
    display: 'flex',
    alignItems: 'center',
    textAlign: 'center',
    margin: '20px 0',
  },
  dividerText: {
    padding: '0 15px',
    color: '#94a3b8',
    fontSize: '0.95rem',
    backgroundColor: '#ffffff',
    '@media (max-width: 480px)': {
      fontSize: '0.9rem',
    },
  },
  socialButtons: {
    display: 'flex',
    gap: '15px',
    '@media (max-width: 768px)': {
      flexDirection: 'column',
      gap: '12px',
    },
  },
  googleButton: {
    flex: 1,
    padding: '16px',
    fontSize: '1rem',
    fontWeight: '500',
    backgroundColor: '#ffffff',
    color: '#374151',
    border: '2px solid #d1d5db',
    borderRadius: '12px',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '10px',
    transition: 'all 0.3s ease',
    '@media (max-width: 768px)': {
      width: '100%',
      padding: '15px',
    },
  },
  facebookButton: {
    flex: 1,
    padding: '16px',
    fontSize: '1rem',
    fontWeight: '500',
    backgroundColor: '#ffffff',
    color: '#374151',
    border: '2px solid #d1d5db',
    borderRadius: '12px',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '10px',
    transition: 'all 0.3s ease',
    '@media (max-width: 768px)': {
      width: '100%',
      padding: '15px',
    },
  },
  socialIcon: {
    fontWeight: '700',
    fontSize: '1.1rem',
    '@media (max-width: 480px)': {
      fontSize: '1rem',
    },
  },
  registerSection: {
    textAlign: 'center',
    marginTop: '20px',
    fontSize: '1rem',
    color: '#64748b',
    '@media (max-width: 480px)': {
      fontSize: '0.95rem',
    },
  },
  registerText: {
    marginRight: '8px',
  },
  registerLink: {
    color: '#4f46e5',
    fontWeight: '600',
    textDecoration: 'none',
  },
};

// CSS Media Queries for Responsive Design
const StyleSheet = {
  create: (styles) => {
    const style = document.createElement('style');
    let css = '';
    
    // Convert styles object to CSS
    for (const [selector, rules] of Object.entries(styles)) {
      css += `${selector} {\n`;
      for (const [property, value] of Object.entries(rules)) {
        if (property.startsWith('@media')) {
          // Handle media queries
          css += `  ${property} {\n`;
          for (const [mqProperty, mqValue] of Object.entries(value)) {
            css += `    ${mqProperty}: ${mqValue};\n`;
          }
          css += `  }\n`;
        } else {
          css += `  ${property}: ${value};\n`;
        }
      }
      css += `}\n`;
    }
    
    style.textContent = css;
    document.head.appendChild(style);
  }
};

// Apply responsive styles
const responsiveStyles = {
  '.content-wrapper': {
    display: 'flex',
    '@media (max-width: 1024px)': {
      flexDirection: 'column',
    },
  },
  'input:focus': {
    outline: 'none',
    borderColor: '#4f46e5',
    boxShadow: '0 0 0 3px rgba(79, 70, 229, 0.1)',
  },
  'body': {
    margin: '0',
    padding: '0',
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    backgroundColor: '#ffffff',
    overflowX: 'hidden',
  },
  '*': {
    boxSizing: 'border-box',
  },
};

StyleSheet.create(responsiveStyles);