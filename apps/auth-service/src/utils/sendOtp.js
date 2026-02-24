export const getOTPEmailTemplate = (otp) => {
    return `
      <div style="font-family: Arial, sans-serif; background: #f4f4f4; padding: 20px; text-align: center;">
        <div style="max-width: 500px; margin: auto; background: #ffffff; padding: 20px; border-radius: 8px; box-shadow: 0px 4px 10px rgba(0, 0, 0, 0.1);">
          <h2 style="color: #333;">🔐 Verify Your Email</h2>
          <p style="font-size: 16px; color: #555;">Use the OTP below to verify your email. It is valid for <strong>10 minutes</strong>.</p>
          
          <div style="font-size: 22px; font-weight: bold; color: #28a745; background: #f3f3f3; padding: 10px; border-radius: 5px; display: inline-block; margin: 10px 0;">
            ${otp}
          </div>
  
          <p style="color: #888; font-size: 14px;">If you did not request this, please ignore this email.</p>
          
          <hr style="border: none; height: 1px; background: #ddd; margin: 20px 0;">
          
          <p style="color: #aaa; font-size: 12px;">© 2024 BSM. All rights reserved.</p>
        </div>
      </div>
    `;
  };
  