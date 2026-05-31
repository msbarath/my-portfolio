import { NextResponse } from "next/server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: Request) {
  try {
    const { name, email, subject, message } = await req.json();

    if (!name || !email || !subject || !message) {
      return NextResponse.json({ error: "All fields are required" }, { status: 400 });
    }

    await resend.emails.send({
      from: "Portfolio Contact <onboarding@resend.dev>",
      to: "barathms0007@gmail.com",
      replyTo: email,
      subject: `[Portfolio] ${subject}`,
      html: `
        <div style="font-family:sans-serif;max-width:600px;margin:0 auto;background:#030712;color:#fff;padding:32px;border-radius:12px;border:1px solid rgba(0,229,255,0.2)">
          <h2 style="color:#00E5FF;margin-bottom:8px">New Message from Portfolio</h2>
          <p style="color:#94A3B8;margin-bottom:24px;font-size:14px">Someone reached out via your portfolio contact form.</p>
          <table style="width:100%;border-collapse:collapse">
            <tr><td style="padding:10px 0;color:#94A3B8;font-size:13px;width:100px">Name</td><td style="padding:10px 0;color:#fff;font-size:14px">${name}</td></tr>
            <tr><td style="padding:10px 0;color:#94A3B8;font-size:13px">Email</td><td style="padding:10px 0;color:#00E5FF;font-size:14px"><a href="mailto:${email}" style="color:#00E5FF">${email}</a></td></tr>
            <tr><td style="padding:10px 0;color:#94A3B8;font-size:13px">Subject</td><td style="padding:10px 0;color:#fff;font-size:14px">${subject}</td></tr>
          </table>
          <div style="margin-top:20px;padding:16px;background:rgba(255,255,255,0.05);border-radius:8px;border-left:3px solid #00E5FF">
            <p style="color:#94A3B8;font-size:12px;margin-bottom:8px">MESSAGE</p>
            <p style="color:#fff;font-size:14px;line-height:1.6;white-space:pre-wrap">${message}</p>
          </div>
          <p style="margin-top:24px;color:#94A3B8;font-size:12px">Reply directly to this email to respond to ${name}.</p>
        </div>
      `,
    });

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Failed to send message" }, { status: 500 });
  }
}
