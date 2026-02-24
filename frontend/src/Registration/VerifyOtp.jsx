import { useState, useEffect, useRef } from 'react';
import { verifyOtp } from '../api/auth.api';
import { useLocation, useNavigate, Link } from 'react-router-dom';

export default function VerifyOtp() {
  const location = useLocation();
  const navigate = useNavigate();
  
  const [userId, setUserId] = useState('');
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [timer, setTimer] = useState(60);
  const [resendDisabled, setResendDisabled] = useState(true);
  
  const inputRefs = useRef([]);

  // ✅ route se data uthao
  useEffect(() => {
    if (location.state?.userId) {
      setUserId(location.state.userId);
      setEmail(location.state.email);
    } else {
      setMessage('Invalid access. Please register again.');
    }
  }, [location.state]);

  // ✅ Timer for resend OTP
  useEffect(() => {
    let interval;
    if (resendDisabled && timer > 0) {
      interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
    } else if (timer === 0) {
      setResendDisabled(false);
    }
    return () => clearInterval(interval);
  }, [resendDisabled, timer]);

  const handleChange = (index, value) => {
    if (value.length > 1) {
      value = value.charAt(0); // Take only first character
    }
    
    if (value.match(/^[0-9]$/)) {
      const newOtp = [...otp];
      newOtp[index] = value;
      setOtp(newOtp);
      
      // Auto-focus next input
      if (index < 5 && value !== '') {
        inputRefs.current[index + 1].focus();
      }
      
      // If last digit entered, verify automatically
      if (index === 5 && value !== '') {
        setTimeout(() => {
          handleVerify();
        }, 500);
      }
    } else if (value === '') {
      const newOtp = [...otp];
      newOtp[index] = '';
      setOtp(newOtp);
    }
  };

  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace' && otp[index] === '' && index > 0) {
      // Move focus to previous input on backspace
      inputRefs.current[index - 1].focus();
    } else if (e.key === 'ArrowLeft' && index > 0) {
      inputRefs.current[index - 1].focus();
    } else if (e.key === 'ArrowRight' && index < 5) {
      inputRefs.current[index + 1].focus();
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData('text');
    const numbers = pastedData.replace(/\D/g, '').slice(0, 6); // Take only first 6 digits
    
    if (numbers.length === 6) {
      const newOtp = [...otp];
      for (let i = 0; i < 6; i++) {
        newOtp[i] = numbers.charAt(i);
      }
      setOtp(newOtp);
      inputRefs.current[5].focus(); // Focus last input
      
      // Auto verify after paste
      setTimeout(() => {
        handleVerify();
      }, 500);
    }
  };

  const handleResendOtp = () => {
    setTimer(60);
    setResendDisabled(true);
    setMessage('New OTP sent to your email!');
    // Add API call to resend OTP here
  };

  const handleVerify = async () => {
    const otpString = otp.join('');
    
    if (otpString.length !== 6) {
      setMessage('Please enter 6 digit OTP');
      return;
    }

    try {
      setLoading(true);
      setMessage('');

      const res = await verifyOtp(userId, { otp: otpString });
      setMessage(res.data.message);

      // ✅ success → login
      setTimeout(() => navigate('/login'), 1500);

    } catch (err) {
      setMessage(err.response?.data?.message || 'OTP Verification Failed');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await handleVerify();
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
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
              <h2 style={styles.welcomeTitle}>Verify Your Account</h2>
              <p style={styles.welcomeText}>
                Secure access to your transportation platform
              </p>
            </div>

            <div style={styles.featuresContainer}>
              <div style={styles.featureCard}>
                <div style={styles.featureIcon}>🔒</div>
                <div style={styles.featureContent}>
                  <h4 style={styles.featureTitle}>Secure Verification</h4>
                  <p style={styles.featureDesc}>Two-factor authentication</p>
                </div>
              </div>

              <div style={styles.featureCard}>
                <div style={styles.featureIcon}>⚡</div>
                <div style={styles.featureContent}>
                  <h4 style={styles.featureTitle}>Instant Access</h4>
                  <p style={styles.featureDesc}>Get started immediately</p>
                </div>
              </div>

              <div style={styles.featureCard}>
                <div style={styles.featureIcon}>🛡️</div>
                <div style={styles.featureContent}>
                  <h4 style={styles.featureTitle}>Account Protection</h4>
                  <p style={styles.featureDesc}>Your security is our priority</p>
                </div>
              </div>
            </div>
          </div>

          <div style={styles.supportNote}>
            <p>Having trouble? <Link to="/support" style={styles.supportLink}>Get Help</Link></p>
          </div>
        </div>

        {/* Right Side - OTP Verification Form */}
        <div style={styles.rightPanel}>
          <div style={styles.formContainer}>
            <div style={styles.formHeader}>
              <div style={styles.verificationIcon}>🔐</div>
              <h2 style={styles.formTitle}>Enter Verification Code</h2>
              <p style={styles.formSubtitle}>
                We've sent a 6-digit code to
              </p>
              <div style={styles.emailDisplay}>
                <span style={styles.emailIcon}>📧</span>
                <span style={styles.emailText}>{email || 'your email'}</span>
              </div>
            </div>

            <form onSubmit={handleSubmit} style={styles.form}>
              {/* OTP Input Fields */}
              <div style={styles.otpContainer}>
                <p style={styles.otpLabel}>Enter the code below:</p>
                <div style={styles.otpInputs}>
                  {otp.map((digit, index) => (
                    <input
                      key={index}
                      ref={(el) => (inputRefs.current[index] = el)}
                      type="text"
                      inputMode="numeric"
                      pattern="[0-9]*"
                      maxLength="1"
                      value={digit}
                      onChange={(e) => handleChange(index, e.target.value)}
                      onKeyDown={(e) => handleKeyDown(index, e)}
                      onPaste={index === 0 ? handlePaste : null}
                      style={{
                        ...styles.otpInput,
                        ...(digit && styles.otpInputFilled)
                      }}
                      required
                      disabled={loading}
                    />
                  ))}
                </div>
              </div>

              {/* Timer & Resend */}
              <div style={styles.resendSection}>
                {resendDisabled ? (
                  <p style={styles.timerText}>
                    Resend code in <span style={styles.timerCount}>{formatTime(timer)}</span>
                  </p>
                ) : (
                  <button
                    type="button"
                    onClick={handleResendOtp}
                    style={styles.resendButton}
                    disabled={loading}
                  >
                    <span style={styles.resendIcon}>↻</span>
                    Resend OTP
                  </button>
                )}
                <p style={styles.codeHint}>Check your spam folder if you don't see the email</p>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading || otp.join('').length !== 6}
                style={{
                  ...styles.verifyButton,
                  ...((loading || otp.join('').length !== 6) && styles.buttonDisabled)
                }}
              >
                {loading ? (
                  <>
                    <div style={styles.spinner}></div>
                    Verifying...
                  </>
                ) : (
                  <>
                    <span style={styles.buttonIcon}>✅</span>
                    Verify & Continue
                  </>
                )}
              </button>

              {/* Message Display */}
              {message && (
                <div style={{
                  ...styles.messageBox,
                  ...(message.includes('successful') || message.includes('sent') 
                    ? styles.successBox 
                    : styles.errorBox)
                }}>
                  <span style={styles.messageIcon}>
                    {message.includes('successful') || message.includes('sent') ? '✅' : '⚠️'}
                  </span>
                  {message}
                </div>
              )}

              {/* Divider */}
              <div style={styles.divider}>
                <span style={styles.dividerText}>or</span>
              </div>

              {/* Alternative Options */}
              <div style={styles.alternativeOptions}>
                <button type="button" style={styles.phoneButton}>
                  <span style={styles.phoneIcon}>📱</span>
                  Verify via SMS
                </button>
                <button type="button" style={styles.emailButton}>
                  <span style={styles.emailButtonIcon}>📧</span>
                  Use different email
                </button>
              </div>

              {/* Back to Register Link */}
              <div style={styles.backSection}>
                <Link to="/register" style={styles.backLink}>
                  <span style={styles.backIcon}>←</span>
                  Back to registration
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
        
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-5px); }
          75% { transform: translateX(5px); }
        }
        
        @keyframes pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.05); }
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
            border-right: none !important;
            border-bottom: 1px solid #e2e8f0 !important;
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
          
          .otp-inputs {
            gap: 10px !important;
          }
          
          .otp-input {
            width: 50px !important;
            height: 60px !important;
            font-size: 24px !important;
          }
          
          .alternative-options {
            flex-direction: column !important;
            gap: 12px !important;
          }
          
          .alternative-options button {
            width: 100% !important;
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
          
          .otp-input {
            width: 45px !important;
            height: 55px !important;
            font-size: 22px !important;
          }
          
          .verify-button {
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
          
          .otp-input {
            width: 40px !important;
            height: 50px !important;
            font-size: 20px !important;
          }
          
          .verification-icon {
            font-size: 48px !important;
          }
        }
        
        /* Shake animation for invalid OTP */
        .shake {
          animation: shake 0.5s ease-in-out;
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
    textAlign: 'center',
  },
  verificationIcon: {
    fontSize: '64px',
    marginBottom: '20px',
    animation: 'pulse 2s infinite',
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
    margin: '0 0 10px 0',
    lineHeight: '1.5',
  },
  emailDisplay: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '10px',
    padding: '15px 20px',
    backgroundColor: '#f1f5f9',
    borderRadius: '12px',
    border: '1px solid #e2e8f0',
    marginTop: '10px',
  },
  emailIcon: {
    fontSize: '20px',
  },
  emailText: {
    fontSize: '1rem',
    fontWeight: '600',
    color: '#4f46e5',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '25px',
  },
  otpContainer: {
    textAlign: 'center',
  },
  otpLabel: {
    fontSize: '1rem',
    color: '#64748b',
    marginBottom: '20px',
  },
  otpInputs: {
    display: 'flex',
    justifyContent: 'center',
    gap: '15px',
    marginBottom: '10px',
  },
  otpInput: {
    width: '60px',
    height: '70px',
    fontSize: '28px',
    textAlign: 'center',
    backgroundColor: '#ffffff',
    border: '2px solid #e2e8f0',
    borderRadius: '12px',
    color: '#1e293b',
    transition: 'all 0.3s ease',
    fontWeight: '600',
  },
  otpInputFilled: {
    borderColor: '#4f46e5',
    boxShadow: '0 4px 12px rgba(79, 70, 229, 0.2)',
    backgroundColor: '#f8fafc',
  },
  resendSection: {
    textAlign: 'center',
    marginTop: '10px',
  },
  timerText: {
    fontSize: '0.95rem',
    color: '#64748b',
    margin: '0 0 10px 0',
  },
  timerCount: {
    fontSize: '1rem',
    fontWeight: '700',
    color: '#4f46e5',
  },
  resendButton: {
    backgroundColor: 'transparent',
    border: 'none',
    color: '#4f46e5',
    fontSize: '1rem',
    fontWeight: '600',
    cursor: 'pointer',
    padding: '10px 15px',
    borderRadius: '8px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    margin: '0 auto 10px',
    transition: 'all 0.3s ease',
  },
  resendIcon: {
    fontSize: '18px',
  },
  codeHint: {
    fontSize: '0.85rem',
    color: '#94a3b8',
    margin: 0,
    fontStyle: 'italic',
  },
  verifyButton: {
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
    backgroundColor: '#9ca3af',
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
    textAlign: 'center',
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
  alternativeOptions: {
    display: 'flex',
    gap: '15px',
  },
  phoneButton: {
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
  emailButton: {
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
  phoneIcon: {
    fontSize: '20px',
  },
  emailButtonIcon: {
    fontSize: '20px',
  },
  backSection: {
    textAlign: 'center',
    marginTop: '20px',
  },
  backLink: {
    color: '#4f46e5',
    fontWeight: '600',
    textDecoration: 'none',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
  },
  backIcon: {
    fontSize: '20px',
  },
};