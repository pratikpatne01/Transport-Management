export const getOTPEmailTemplate = (otp) => {
  return `
    <div style="font-family: Arial; background:#f4f4f4; padding:20px">
      <div style="max-width:500px;margin:auto;background:#fff;padding:20px;border-radius:8px">
        <h2>Email Verification</h2>
        <p>Your OTP is:</p>
        <h1 style="color:#28a745">${otp}</h1>
        <p>Valid for 10 minutes.</p>
        <p>If you didn’t request this, ignore.</p>
      </div>
    </div>
  `;
};
