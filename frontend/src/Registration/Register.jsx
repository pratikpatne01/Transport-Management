import { useState } from 'react';
import { registerUser } from '../api/auth.api';
import { useNavigate, Link } from 'react-router-dom';

export default function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [passwordVisible, setPasswordVisible] = useState({
    password: false,
    confirmPassword: false
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setMessage('');
  };

  const togglePasswordVisibility = (field) => {
    setPasswordVisible(prev => ({
      ...prev,
      [field]: !prev[field]
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validation
    if (!form.name || !form.email || !form.password || !form.confirmPassword) {
      setMessage('All fields are required');
      return;
    }

    if (form.password !== form.confirmPassword) {
      setMessage('Passwords do not match');
      return;
    }

    if (form.password.length < 6) {
      setMessage('Password must be at least 6 characters');
      return;
    }

    try {
      setLoading(true);
      setMessage('');

      const res = await registerUser({
        name: form.name,
        email: form.email,
        password: form.password
      });

      setMessage('Registration successful! Redirecting...');

      // ✅ USER ID + EMAIL PASS KARO
      setTimeout(() => {
        navigate('/verify-otp', {
          state: {
            userId: res.data.userId,
            email: res.data.email,
          },
        });
      }, 1500);

    } catch (err) {
      setMessage(err.response?.data?.message || 'Registration failed');
      console.error(err);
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
              <h2 style={styles.welcomeTitle}>Join Our Journey!</h2>
              <p style={styles.welcomeText}>
                Create your account and experience seamless transportation
              </p>
            </div>

            <div style={styles.featuresContainer}>
              <div style={styles.featureCard}>
                <div style={styles.featureIcon}>🚀</div>
                <div style={styles.featureContent}>
                  <h4 style={styles.featureTitle}>Fast Booking</h4>
                  <p style={styles.featureDesc}>Book rides in seconds</p>
                </div>
              </div>

              <div style={styles.featureCard}>
                <div style={styles.featureIcon}>💳</div>
                <div style={styles.featureContent}>
                  <h4 style={styles.featureTitle}>Secure Payments</h4>
                  <p style={styles.featureDesc}>Safe & encrypted transactions</p>
                </div>
              </div>

              <div style={styles.featureCard}>
                <div style={styles.featureIcon}>⭐</div>
                <div style={styles.featureContent}>
                  <h4 style={styles.featureTitle}>Rewards Program</h4>
                  <p style={styles.featureDesc}>Earn points on every ride</p>
                </div>
              </div>
            </div>
          </div>

          <div style={styles.supportNote}>
            <p>Already have an account? <Link to="/login" style={styles.supportLink}>Sign In</Link></p>
          </div>
        </div>

        {/* Right Side - Registration Form */}
        <div style={styles.rightPanel}>
          <div style={styles.formContainer}>
            <div style={styles.formHeader}>
              <h2 style={styles.formTitle}>Create Account</h2>
              <p style={styles.formSubtitle}>
                Join thousands of satisfied commuters
              </p>
            </div>

            <form onSubmit={handleSubmit} style={styles.form}>
              {/* Name Input */}
              <div style={styles.inputGroup}>
                <label style={styles.inputLabel}>
                  <span style={styles.labelIcon}>👤</span>
                  Full Name
                </label>
                <input
                  type="text"
                  name="name"
                  placeholder="Enter your full name"
                  value={form.name}
                  onChange={handleChange}
                  style={styles.inputField}
                  required
                  disabled={loading}
                />
              </div>

              {/* Email Input */}
              <div style={styles.inputGroup}>
                <label style={styles.inputLabel}>
                  <span style={styles.labelIcon}>📧</span>
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  placeholder="Enter your email address"
                  value={form.email}
                  onChange={handleChange}
                  style={styles.inputField}
                  required
                  disabled={loading}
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
                    onClick={() => togglePasswordVisibility('password')}
                    style={styles.showPasswordBtn}
                  >
                    {passwordVisible.password ? '👁️ Hide' : '👁️ Show'}
                  </button>
                </div>
                <input
                  type={passwordVisible.password ? 'text' : 'password'}
                  name="password"
                  placeholder="Create a strong password"
                  value={form.password}
                  onChange={handleChange}
                  style={styles.inputField}
                  required
                  disabled={loading}
                />
              </div>

              {/* Confirm Password Input */}
              <div style={styles.inputGroup}>
                <div style={styles.passwordHeader}>
                  <label style={styles.inputLabel}>
                    <span style={styles.labelIcon}>🔒</span>
                    Confirm Password
                  </label>
                  <button
                    type="button"
                    onClick={() => togglePasswordVisibility('confirmPassword')}
                    style={styles.showPasswordBtn}
                  >
                    {passwordVisible.confirmPassword ? '👁️ Hide' : '👁️ Show'}
                  </button>
                </div>
                <input
                  type={passwordVisible.confirmPassword ? 'text' : 'password'}
                  name="confirmPassword"
                  placeholder="Confirm your password"
                  value={form.confirmPassword}
                  onChange={handleChange}
                  style={styles.inputField}
                  required
                  disabled={loading}
                />
              </div>

              {/* Terms and Conditions */}
              <div style={styles.termsSection}>
                <label style={styles.termsLabel}>
                  <input 
                    type="checkbox" 
                    style={styles.checkbox}
                    required
                  />
                  <span>
                    I agree to the <Link to="/terms" style={styles.termsLink}>Terms of Service</Link> and <Link to="/privacy" style={styles.termsLink}>Privacy Policy</Link>
                  </span>
                </label>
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
                    Creating Account...
                  </>
                ) : (
                  <>
                    <span style={styles.buttonIcon}>🚀</span>
                    Create Account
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
                <span style={styles.dividerText}>or sign up with</span>
              </div>

              {/* Social Registration */}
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

              {/* Login Link */}
              <div style={styles.loginSection}>
                <span style={styles.loginText}>
                  Already have an account?
                </span>
                <Link to="/login" style={styles.loginLink}>
                  Sign in here
                </Link>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* Inline CSS with Media Queries */}
      <style>{`
        /* Animations */
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes slideIn {
          from { transform: translateX(-20px); opacity: 0; }
          to { transform: translateX(0); opacity: 1; }
        }
        
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        
        /* Global Styles */
        body {
          margin: 0;
          padding: 0;
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
          background: #ffffff;
          overflow-x: hidden;
        }
        
        * {
          box-sizing: border-box;
        }
        
        /* Input Focus State */
        input:focus {
          outline: none;
          border-color: #4f46e5 !important;
          box-shadow: 0 0 0 3px rgba(79, 70, 229, 0.1) !important;
        }
        
        /* Responsive Styles */
        @media (max-width: 1200px) {
          .content-wrapper {
            max-width: 1000px;
          }
          
          .left-panel, .right-panel {
            padding: 50px 40px !important;
          }
        }
        
        @media (max-width: 1024px) {
          .content-wrapper {
            flex-direction: column !important;
            height: auto !important;
            min-height: 100vh !important;
          }
          
          .left-panel, .right-panel {
            width: 100% !important;
            min-height: auto !important;
          }
          
          .left-panel {
            padding: 40px 30px !important;
          }
          
          .right-panel {
            padding: 40px 30px !important;
          }
          
          .form-container {
            max-width: 500px !important;
            margin: 0 auto !important;
          }
        }
        
        @media (max-width: 768px) {
          .brand-section {
            text-align: center !important;
          }
          
          .logo-container {
            justify-content: center !important;
          }
          
          .welcome-title {
            font-size: 2.2rem !important;
          }
          
          .welcome-text {
            font-size: 1.1rem !important;
            max-width: 100% !important;
          }
          
          .feature-card {
            flex-direction: column !important;
            text-align: center !important;
            align-items: center !important;
            gap: 15px !important;
          }
          
          .feature-content {
            text-align: center !important;
          }
          
          .form-title {
            font-size: 2.2rem !important;
          }
          
          .social-buttons {
            flex-direction: column !important;
            gap: 12px !important;
          }
          
          .social-buttons button {
            width: 100% !important;
          }
          
          .password-header {
            flex-direction: column !important;
            align-items: flex-start !important;
            gap: 8px !important;
          }
          
          .terms-label {
            font-size: 0.9rem !important;
            line-height: 1.4 !important;
          }
        }
        
        @media (max-width: 480px) {
          .container {
            padding: 15px !important;
          }
          
          .left-panel, .right-panel {
            padding: 30px 20px !important;
          }
          
          .brand-name {
            font-size: 28px !important;
          }
          
          .welcome-title {
            font-size: 1.8rem !important;
          }
          
          .form-title {
            font-size: 1.8rem !important;
          }
          
          .form-subtitle {
            font-size: 1rem !important;
          }
          
          .input-field {
            padding: 16px !important;
            font-size: 16px !important;
          }
          
          .submit-button {
            padding: 16px !important;
            font-size: 1rem !important;
          }
          
          .logo-icon {
            font-size: 40px !important;
          }
          
          .feature-card {
            padding: 20px !important;
            margin-bottom: 15px !important;
          }
        }
        
        /* Extra Small Devices */
        @media (max-width: 360px) {
          .left-panel, .right-panel {
            padding: 25px 15px !important;
          }
          
          .brand-name {
            font-size: 24px !important;
          }
          
          .welcome-title {
            font-size: 1.6rem !important;
          }
          
          .feature-card {
            padding: 15px !important;
          }
          
          .terms-label {
            font-size: 0.85rem !important;
          }
        }
      `}</style>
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
  },
  brandSection: {},
  logoContainer: {
    display: 'flex',
    alignItems: 'center',
    gap: '15px',
    marginBottom: '50px',
  },
  logoIcon: {
    fontSize: '48px',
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
  },
  welcomeSection: {
    marginBottom: '50px',
  },
  welcomeTitle: {
    fontSize: '2.5rem',
    fontWeight: '700',
    color: '#1e293b',
    margin: '0 0 20px 0',
    lineHeight: '1.2',
  },
  welcomeText: {
    fontSize: '1.2rem',
    color: '#64748b',
    lineHeight: '1.6',
    margin: 0,
    maxWidth: '400px',
  },
  featuresContainer: {
    marginBottom: '40px',
  },
  featureCard: {
    display: 'flex',
    alignItems: 'center',
    gap: '20px',
    marginBottom: '20px',
    padding: '25px',
    backgroundColor: '#ffffff',
    borderRadius: '16px',
    border: '1px solid #e2e8f0',
    boxShadow: '0 4px 15px rgba(0, 0, 0, 0.03)',
    transition: 'transform 0.3s ease',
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
  },
  featureContent: {
    flex: 1,
  },
  featureTitle: {
    fontSize: '1.2rem',
    fontWeight: '600',
    color: '#1e293b',
    margin: '0 0 8px 0',
  },
  featureDesc: {
    fontSize: '0.95rem',
    color: '#64748b',
    margin: 0,
    lineHeight: '1.5',
  },
  supportNote: {
    fontSize: '0.95rem',
    color: '#64748b',
    paddingTop: '20px',
    borderTop: '1px solid #e2e8f0',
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
  },
  formContainer: {
    width: '100%',
    maxWidth: '450px',
  },
  formHeader: {
    marginBottom: '40px',
    textAlign: 'left',
  },
  formTitle: {
    fontSize: '2.8rem',
    fontWeight: '700',
    color: '#1e293b',
    margin: '0 0 15px 0',
    lineHeight: '1.2',
  },
  formSubtitle: {
    fontSize: '1.1rem',
    color: '#64748b',
    margin: 0,
    lineHeight: '1.5',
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
  },
  inputLabel: {
    fontSize: '1rem',
    fontWeight: '600',
    color: '#475569',
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
  },
  labelIcon: {
    fontSize: '20px',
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
  },
  termsSection: {
    marginTop: '10px',
  },
  termsLabel: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '10px',
    fontSize: '0.95rem',
    color: '#64748b',
    lineHeight: '1.5',
    cursor: 'pointer',
  },
  checkbox: {
    width: '18px',
    height: '18px',
    accentColor: '#4f46e5',
    cursor: 'pointer',
    marginTop: '2px',
  },
  termsLink: {
    color: '#4f46e5',
    fontWeight: '600',
    textDecoration: 'none',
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
  },
  buttonDisabled: {
    opacity: 0.7,
    cursor: 'not-allowed',
  },
  buttonIcon: {
    fontSize: '20px',
  },
  spinner: {
    width: '22px',
    height: '22px',
    border: '3px solid rgba(255, 255, 255, 0.3)',
    borderTop: '3px solid #ffffff',
    borderRadius: '50%',
    animation: 'spin 1s linear infinite',
  },
  messageBox: {
    padding: '18px 20px',
    borderRadius: '12px',
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    fontSize: '1rem',
    fontWeight: '500',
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
  },
  socialButtons: {
    display: 'flex',
    gap: '15px',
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
  },
  socialIcon: {
    fontWeight: '700',
    fontSize: '1.1rem',
  },
  loginSection: {
    textAlign: 'center',
    marginTop: '20px',
    fontSize: '1rem',
    color: '#64748b',
  },
  loginText: {
    marginRight: '8px',
  },
  loginLink: {
    color: '#4f46e5',
    fontWeight: '600',
    textDecoration: 'none',
  },
};