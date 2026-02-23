import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

// Initialize Resend only if API key is available
const getResend = () => {
  if (process.env.RESEND_API_KEY) {
    return new Resend(process.env.RESEND_API_KEY);
  }
  return null;
};

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, organization, phone, country, interest, message } =
      body;

    // Validate required fields
    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    // If Resend API key is configured, send email
    const resend = getResend();
    if (resend && process.env.CONTACT_EMAIL) {
      try {
        await resend.emails.send({
          from: "SpatioAgri Contact <noreply@spatioagri.com>",
          to: process.env.CONTACT_EMAIL,
          subject: `Contact Form: ${interest} - ${name}`,
          html: `
            <h2>New Contact Form Submission</h2>
            <p><strong>Name:</strong> ${name}</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Organization:</strong> ${organization || "N/A"}</p>
            <p><strong>Phone:</strong> ${phone || "N/A"}</p>
            <p><strong>Country:</strong> ${country || "N/A"}</p>
            <p><strong>Interest:</strong> ${interest}</p>
            <p><strong>Message:</strong></p>
            <p>${message.replace(/\n/g, "<br>")}</p>
          `,
        });
      } catch (emailError) {
        console.error("Email sending error:", emailError);
        // Continue even if email fails - log it
      }
    } else {
      // Log to console if email not configured (development)
      console.log("Contact form submission (email not configured):", {
        name,
        email,
        organization,
        phone,
        country,
        interest,
        message,
      });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Contact form error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
