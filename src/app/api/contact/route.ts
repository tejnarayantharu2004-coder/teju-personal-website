import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

const ownerEmail = "tejnarayan1667@gmail.com";

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      fullName?: string;
      email?: string;
      businessName?: string;
      monthlyAdBudget?: string;
      message?: string;
    };

    const fullName = body.fullName?.trim() ?? "";
    const email = body.email?.trim().toLowerCase() ?? "";
    const businessName = body.businessName?.trim() ?? "";
    const monthlyAdBudget = body.monthlyAdBudget?.trim() ?? "";
    const message = body.message?.trim() ?? "";

    if (!fullName || fullName.length < 2) {
      return NextResponse.json({ message: "Please enter your full name." }, { status: 400 });
    }

    if (!email || !isValidEmail(email)) {
      return NextResponse.json({ message: "Please enter a valid email address." }, { status: 400 });
    }

    if (!businessName || businessName.length < 2) {
      return NextResponse.json({ message: "Please enter your business name." }, { status: 400 });
    }

    if (!monthlyAdBudget) {
      return NextResponse.json({ message: "Please enter your monthly ad budget." }, { status: 400 });
    }

    if (!message || message.length < 10) {
      return NextResponse.json(
        { message: "Please share a short message about your business or goal." },
        { status: 400 },
      );
    }

    const host = process.env.SMTP_HOST;
    const port = Number(process.env.SMTP_PORT ?? 587);
    const user = process.env.SMTP_USER;
    const pass = process.env.SMTP_PASS;
    const from = process.env.SMTP_FROM ?? `TPT Meta Ads <${user ?? ownerEmail}>`;

    if (!host || !user || !pass) {
      return NextResponse.json(
        {
          message:
            "Email is not configured yet. Please add SMTP_HOST, SMTP_PORT, SMTP_USER, and SMTP_PASS.",
        },
        { status: 500 },
      );
    }

    const transporter = nodemailer.createTransport({
      host,
      port,
      secure: port === 465,
      auth: { user, pass },
    });

    const safeName = escapeHtml(fullName);
    const safeEmail = escapeHtml(email);
    const safeBusinessName = escapeHtml(businessName);
    const safeMonthlyAdBudget = escapeHtml(monthlyAdBudget);
    const safeMessage = escapeHtml(message).replaceAll("\n", "<br />");

    await transporter.sendMail({
      from,
      to: ownerEmail,
      replyTo: email,
      subject: `New strategy call request from ${fullName}`,
      html: `
        <h2>New Meta Ads strategy call request</h2>
        <p><strong>Full name:</strong> ${safeName}</p>
        <p><strong>Email:</strong> ${safeEmail}</p>
        <p><strong>Business name:</strong> ${safeBusinessName}</p>
        <p><strong>Monthly ad budget:</strong> ${safeMonthlyAdBudget}</p>
        <p><strong>Message:</strong></p>
        <p>${safeMessage}</p>
      `,
      text: `New Meta Ads strategy call request\n\nFull name: ${fullName}\nEmail: ${email}\nBusiness name: ${businessName}\nMonthly ad budget: ${monthlyAdBudget}\n\nMessage:\n${message}`,
    });

    await transporter.sendMail({
      from,
      to: email,
      replyTo: ownerEmail,
      subject: "We received your Meta Ads strategy request",
      html: `
        <h2>Thanks, ${safeName}.</h2>
        <p>Your message has been received by Tejnarayan Prasad Tharu.</p>
        <p>Here is what you submitted:</p>
        <p><strong>Business name:</strong> ${safeBusinessName}</p>
        <p><strong>Monthly ad budget:</strong> ${safeMonthlyAdBudget}</p>
        <p>${safeMessage}</p>
        <p>You will receive a reply soon with the next step.</p>
      `,
      text: `Thanks, ${fullName}.\n\nYour message has been received by Tejnarayan Prasad Tharu.\n\nBusiness name: ${businessName}\nMonthly ad budget: ${monthlyAdBudget}\n\nYour message:\n${message}\n\nYou will receive a reply soon with the next step.`,
    });

    return NextResponse.json({ message: "Your request was sent successfully." });
  } catch (error) {
    console.error("Contact form error:", error);
    return NextResponse.json(
      { message: "Something went wrong while sending your request." },
      { status: 500 },
    );
  }
}
