import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function isValidEmail(email: string): boolean {
  if (email.length > 254 || /\s/.test(email)) return false;
  const atIndex = email.indexOf("@");
  if (atIndex <= 0 || atIndex !== email.lastIndexOf("@")) return false;
  const domain = email.slice(atIndex + 1);
  const dotIndex = domain.indexOf(".");
  return dotIndex > 0 && dotIndex < domain.length - 1;
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const {
      name,
      email,
      phone,
      role,
      location,
      experience,
      address,
      district,
      pincode,
      state,
      message,
    } = body;

    // Basic validation
    if (
      typeof name !== "string" ||
      typeof email !== "string" ||
      typeof phone !== "string" ||
      !name.trim() ||
      !email.trim() ||
      !phone.trim()
    ) {
      return NextResponse.json(
        { success: false, message: "Name, email, and phone are required fields." },
        { status: 400 }
      );
    }

    const trimmedName = name.trim().replace(/[\r\n"]/g, "");
    const trimmedEmail = email.trim().replace(/[\r\n]/g, "");
    const trimmedPhone = phone.trim();
    const trimmedRole = typeof role === "string" ? role.trim().replace(/[\r\n]/g, "") : "";
    const trimmedLocation = typeof location === "string" ? location.trim() : "";
    const trimmedExperience = typeof experience === "string" ? experience.trim() : "";
    const trimmedAddress = typeof address === "string" ? address.trim() : "";
    const trimmedDistrict = typeof district === "string" ? district.trim() : "";
    const trimmedPincode = typeof pincode === "string" ? pincode.trim() : "";
    const trimmedState = typeof state === "string" ? state.trim() : "";
    const trimmedMessage = typeof message === "string" ? message.trim() : "";

    if (!isValidEmail(trimmedEmail)) {
      return NextResponse.json(
        { success: false, message: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    const cleanName = escapeHtml(trimmedName);
    const cleanEmail = escapeHtml(trimmedEmail);
    const cleanPhone = escapeHtml(trimmedPhone);
    const cleanRole = escapeHtml(trimmedRole || "Not specified");
    const cleanLocation = escapeHtml(trimmedLocation || "Any");
    const cleanExperience = escapeHtml(trimmedExperience || "Not specified");
    const cleanAddress = escapeHtml(trimmedAddress || "Not provided");
    const cleanDistrict = escapeHtml(trimmedDistrict || "Not provided");
    const cleanPincode = escapeHtml(trimmedPincode || "Not provided");
    const cleanState = escapeHtml(trimmedState || "Not provided");
    const cleanMessage = trimmedMessage
      ? escapeHtml(trimmedMessage).replace(/\r?\n/g, "<br>")
      : "No additional message provided.";

    // Configure Nodemailer transporter if environment variables are set
    if (process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS) {
      try {
        const transporter = nodemailer.createTransport({
          host: process.env.SMTP_HOST,
          port: Number(process.env.SMTP_PORT) || 587,
          secure: Number(process.env.SMTP_PORT) === 465,
          auth: {
            user: process.env.SMTP_USER,
            pass: process.env.SMTP_PASS,
          },
        });

        const mailOptions = {
          from: `"YES Careers Portal" <${process.env.SMTP_USER}>`,
          to: process.env.CONTACT_EMAIL || process.env.SMTP_USER,
          replyTo: `"${trimmedName}" <${trimmedEmail}>`,
          subject: `New Career Application: ${trimmedName} (${trimmedRole || "General"})`,
          html: `
            <h2>New Career Application Received</h2>
            <p><strong>Full Name:</strong> ${cleanName}</p>
            <p><strong>Email Address:</strong> ${cleanEmail}</p>
            <p><strong>Phone Number:</strong> ${cleanPhone}</p>
            <p><strong>Area of Interest / Role:</strong> ${cleanRole}</p>
            <p><strong>Preferred State / Region:</strong> ${cleanLocation}</p>
            <p><strong>Experience Level:</strong> ${cleanExperience}</p>
            <p><strong>Address:</strong> ${cleanAddress}</p>
            <p><strong>District:</strong> ${cleanDistrict}</p>
            <p><strong>Pincode:</strong> ${cleanPincode}</p>
            <p><strong>State:</strong> ${cleanState}</p>
            <p><strong>Portfolio / Profile / Message:</strong><br>${cleanMessage}</p>
          `,
        };

        await transporter.sendMail(mailOptions);
      } catch (mailError) {
        console.error("Nodemailer Error (Careers):", mailError);
        // Continue and return success to the applicant
      }
    } else {
      console.log("Career Application Received (No SMTP configured):", {
        name: trimmedName,
        email: trimmedEmail,
        phone: trimmedPhone,
        role: trimmedRole,
        location: trimmedLocation,
        experience: trimmedExperience,
        address: trimmedAddress,
        district: trimmedDistrict,
        pincode: trimmedPincode,
        state: trimmedState,
      });
    }

    return NextResponse.json(
      {
        success: true,
        message: "Your application has been received successfully! Our HR team will review your profile.",
      },
      { status: 200 }
    );
  } catch (error: unknown) {
    let message = "Unknown error occurred";
    if (error instanceof Error) {
      message = error.message;
    }

    console.error("Careers API Error:", message);
    return NextResponse.json(
      { success: false, message: "Failed to submit application. Please try again later." },
      { status: 500 }
    );
  }
}
