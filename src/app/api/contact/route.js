import nodemailer from "nodemailer";

export async function POST(req) {
  try {
    const { name, email, subject, service, message } = await req.json();

    // =========================================
    // ✅ SAVE TO GOOGLE SHEET
    // =========================================
    try {
      await fetch(process.env.GOOGLE_SHEET, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          subject,
          service,
          message,
        }),
      });
    } catch (err) {
      console.error("Google Sheet Error:", err);
      // Continue even if sheet fails
    }

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    const footerHtml = `
      <!-- Footer -->
      <div style="background: #0f172a url('https://subbiahportfolio.vercel.app/images/footerbg.png') no-repeat center center; background-size: cover; padding: 40px 20px; text-align: center; color: #ffffff; border-radius: 0 0 10px 10px;">
        
        <div style="margin-bottom: 25px;">
          <p style="margin: 0 0 15px 0; font-size: 16px; font-weight: bold; font-family: Arial, sans-serif; letter-spacing: 1px;">FIND ME ON</p>
          <div style="display: inline-block;">
            <a href="https://www.linkedin.com/in/subbiah-muthu-m/" style="text-decoration: none; margin: 0 12px; display: inline-block;">
              <img src="https://img.icons8.com/ios-filled/32/ffffff/linkedin.png" width="30" height="30" alt="LinkedIn" style="border:0; outline:none;">
            </a>
            <a href="https://github.com/subbiah-157" style="text-decoration: none; margin: 0 12px; display: inline-block;">
              <img src="https://img.icons8.com/ios-filled/32/ffffff/github.png" width="30" height="30" alt="GitHub" style="border:0; outline:none;">
            </a>
            <a href="https://www.instagram.com/mr_vaathi_7?igsh=Z3B4OXljamk3a2Qx" style="text-decoration: none; margin: 0 12px; display: inline-block;">
              <img src="https://img.icons8.com/ios-filled/32/ffffff/instagram-new.png" width="30" height="30" alt="Instagram" style="border:0; outline:none;">
            </a>
            <a href="https://www.facebook.com/mersal.subbiah?mibextid=ZbWKwL" style="text-decoration: none; margin: 0 12px; display: inline-block;">
              <img src="https://img.icons8.com/ios-filled/32/ffffff/facebook-new.png" width="30" height="30" alt="Facebook" style="border:0; outline:none;">
            </a>
          </div>
        </div>

        <div style="font-family: Arial, sans-serif; font-size: 14px; opacity: 0.9; margin-bottom: 20px; font-style: italic;">
          "Building the future, one line of code at a time."
        </div>

        <div style="border-top: 1px solid rgba(255,255,255,0.15); padding-top: 20px; font-family: Arial, sans-serif; font-size: 11px; opacity: 0.7; color: #cbd5e1;">
          <p style="margin: 0;">© 2024 All Rights Reserved</p>
          <p style="margin: 5px 0 0 0;">This email was sent from the portfolio contact form.</p>
        </div>

      </div>
    `;

    // =========================================
    // ✅ EMAIL TO ADMIN
    // =========================================
    await transporter.sendMail({
      from: `"Portfolio Contact" <${process.env.EMAIL_USER}>`,
      to: process.env.EMAIL_USER,
      subject: `New Contact Submission: ${subject}`,
      html: `
      <div style="margin:0;padding:10px;background:#f8fafc;">
        <div style="max-width:600px;width:100%;margin:20px auto;background:#ffffff;border-radius:10px;overflow:hidden;border:1px solid #e2e8f0;box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);">
          
          <!-- Header Banner -->
          <div style="width:100%; background:#0f172a;">
            <img src="https://subbiahportfolio.vercel.app/images/mailheader.png" 
                 alt="Email Header" 
                 style="width:100%; height:auto; display:block;" />
          </div>

          <!-- Body -->
          <div style="padding:40px 30px;font-family: Arial, sans-serif;color:#1e293b;">
            
            <h3 style="margin: 0 0 20px 0; color: #0f172a; font-size: 18px; border-bottom: 2px solid #3b82f6; display: inline-block; padding-bottom: 5px;">Contact Details</h3>

            <table style="width:100%;border-collapse:collapse;font-size:14px;margin-bottom: 30px;">
              <tr>
                <td style="padding:12px 0;font-weight:bold;color:#64748b;width:100px;">Name</td>
                <td style="padding:12px 10px;color:#0f172a;background:#f8fafc;border-radius:4px;">${name}</td>
              </tr>
              <tr>
                <td style="padding:12px 0;font-weight:bold;color:#64748b;">Email</td>
                <td style="padding:12px 10px;color:#0f172a;">${email}</td>
              </tr>
              <tr>
                <td style="padding:12px 0;font-weight:bold;color:#64748b;">Subject</td>
                <td style="padding:12px 10px;color:#0f172a;background:#f8fafc;border-radius:4px;">${subject}</td>
              </tr>
              <tr>
                <td style="padding:12px 0;font-weight:bold;color:#64748b;">Service</td>
                <td style="padding:12px 10px;color:#0f172a;">${service}</td>
              </tr>
            </table>

            <div style="margin-top:25px;">
              <p style="font-weight:bold;color:#64748b;margin-bottom:10px;font-size: 14px;">MESSAGE CONTENT:</p>
              <div style="background:#f1f5f9;padding:20px;border-radius:8px;color:#334155;line-height:1.6;border-left:4px solid #3b82f6;">
                ${message}
              </div>
            </div>

          </div>

          ${footerHtml}

        </div>
      </div>
      `,
    });

    // =========================================
    // ✅ AUTO REPLY TO USER
    // =========================================
    await transporter.sendMail({
      from: `"Portfolio" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: "Message Received - Subbiah Portfolio",
      html: `
      <div style="margin:0;padding:10px;background:#f8fafc;">
        <div style="max-width:600px;width:100%;margin:20px auto;background:#ffffff;border-radius:10px;overflow:hidden;border:1px solid #e2e8f0;box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);">
          
          <!-- Header Banner -->
          <div style="width:100%; background:#0f172a;">
            <img src="https://subbiahportfolio.vercel.app/images/mailheader.png" 
                 alt="Email Header" 
                 style="width:100%; height:auto; display:block;" />
          </div>

          <!-- Body -->
          <div style="padding:40px 30px;font-family:Arial,sans-serif;color:#1e293b;font-size:15px;line-height:1.7;">
            
            <p style="margin-top: 0;">Dear <strong>${name}</strong>,</p>

            <p>
              Thank you for reaching out! I have received your inquiry regarding <strong>${service}</strong>.
            </p>


            <p>
              I will review your message and get back to you within 24 hours. In the meantime, feel free to explore my latest projects on GitHub or connect with me on LinkedIn.
            </p>

            <p>
              If you have any urgent updates, you can simply reply to this email.
            </p>

            <div style="margin-top: 35px; border-top: 1px solid #f1f5f9; padding-top: 20px;">
              <p style="margin: 0; color: #64748b; font-size: 14px;">Regards,</p>
              <p style="margin: 5px 0 0 0; color: #0f172a; font-weight: bold; font-size: 16px;">Subbiah Muthu Murugan</p>
              <p style="margin: 0; color: #3b82f6; font-size: 13px; font-weight: 500;">Full Stack Developer</p>
              <p style="margin: 5px 0 0 0; color: #64748b; font-size: 13px;">📞 <a href="tel:+919500483108" style="color: #64748b; text-decoration: none;">+91 9500483108</a></p>
              <p style="margin: 2px 0 0 0; color: #3b82f6; font-size: 13px;"><a href="https://subbiahportfolio.vercel.app/" style="color: #3b82f6; text-decoration: none;">🌐 subbiahportfolio.vercel.app</a></p>
            </div>

          </div>

          ${footerHtml}

        </div>
      </div>
      `,
    });

    return Response.json({ success: true });

  } catch (error) {
    console.error(error);
    return Response.json({ success: false });
  }
}