import nodemailer from "nodemailer";
import path from "path";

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

    // =========================================
    // ✅ EMAIL TO ADMIN
    // =========================================
    await transporter.sendMail({
      from: `"Portfolio Contact" <${process.env.EMAIL_USER}>`,
      to: process.env.EMAIL_USER,
      subject: `New Contact Submission: ${subject}`,
      html: `
      <div style="margin:0;padding:10px;background:#f3f4f6;">
        <div style="max-width:600px;width:100%;margin:auto;background:#ffffff;border-radius:10px;overflow:hidden;border:1px solid #e5e7eb;">
          
          <!-- Header Banner -->
          <div style="width:100%; background:#0f172a;">
            <img src="cid:mailheader" alt="Email Header" style="width:100%; height:auto; display:block;" />
          </div>

          <!-- Body -->
          <div style="padding:15px;font-family:Arial,sans-serif;color:#374151;">
            
            <table style="width:100%;border-collapse:collapse;font-size:14px;">
              <tr>
                <td style="padding:8px;font-weight:bold;">Name</td>
                <td style="padding:8px;">${name}</td>
              </tr>
              <tr style="background:#f9fafb;">
                <td style="padding:8px;font-weight:bold;">Email</td>
                <td style="padding:8px;">${email}</td>
              </tr>
              <tr>
                <td style="padding:8px;font-weight:bold;">Subject</td>
                <td style="padding:8px;">${subject}</td>
              </tr>
              <tr style="background:#f9fafb;">
                <td style="padding:8px;font-weight:bold;">Service</td>
                <td style="padding:8px;">${service}</td>
              </tr>
            </table>

            <div style="margin-top:15px;">
              <p style="font-weight:bold;margin-bottom:5px;">Message:</p>
              <div style="background:#f3f4f6;padding:10px;border-radius:6px;">
                ${message}
              </div>
            </div>

          </div>

          <!-- Footer -->
          <div style="background:#f3f4f6;text-align:center;padding:10px;font-size:12px;color:#6b7280;">
            Sent from portfolio contact form
          </div>

        </div>
      </div>
      `,
      attachments: [{
        path: path.join(process.cwd(), 'public', 'images', 'mailheader.png'),
        cid: 'mailheader',
      }],
    });

    // =========================================
    // ✅ AUTO REPLY TO USER
    // =========================================
    await transporter.sendMail({
      from: `"Portfolio" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: "We have received your message",
      html: `
      <div style="margin:0;padding:10px;background:#f3f4f6;">
        <div style="max-width:600px;width:100%;margin:auto;background:#ffffff;border-radius:10px;overflow:hidden;border:1px solid #e5e7eb;">
          
          <!-- Header Banner -->
          <div style="width:100%; background:#0f172a;">
            <img src="cid:mailheader" alt="Email Header" style="width:100%; height:auto; display:block;" />
          </div>

          <!-- Body -->
          <div style="padding:16px;font-family:Arial,sans-serif;color:#374151;font-size:14px;line-height:1.6;">
            
            <p>Dear ${name},</p>

            <p>
              Thank you for reaching out. We have successfully received your message.
            </p>

            <!-- Table -->
            <table style="width:100%;border-collapse:collapse;margin:15px 0;font-size:14px;">
              <tr style="background:#f9fafb;">
                <td style="padding:10px;font-weight:bold;width:120px;">Subject</td>
                <td style="padding:10px;">${subject}</td>
              </tr>
              <tr>
                <td style="padding:10px;font-weight:bold;">Service</td>
                <td style="padding:10px;">${service}</td>
              </tr>
            </table>

            <p>
              Our team will review your request and respond within 24 hours.
            </p>

            <p>
              If you have additional information, you may reply to this email.
            </p>

            <br/>

            <p>Regards,</p>
            <p><strong>Subbiah Muthu Murugan</strong></p>

          </div>

          <!-- Footer -->
          <div style="background:#f3f4f6;text-align:center;padding:10px;font-size:12px;color:#6b7280;">
            This is an automated response.
          </div>

        </div>
      </div>
      `,
      attachments: [{
        path: path.join(process.cwd(), 'public', 'images', 'mailheader.png'),
        cid: 'mailheader',
      }],
    });

    return Response.json({ success: true });

  } catch (error) {
    console.error(error);
    return Response.json({ success: false });
  }
}