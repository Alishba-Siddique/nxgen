import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email } = body;

    // Validate email
    if (!email || !email.includes('@')) {
      return NextResponse.json(
        { error: 'Valid email is required' },
        { status: 400 }
      );
    }

    // Configure email transporter
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || 'smtp.gmail.com',
      port: parseInt(process.env.SMTP_PORT || '587'),
      secure: false,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASSWORD,
      },
    });

    // Email to admin about new newsletter subscription
    const adminMailOptions = {
      from: process.env.SMTP_FROM || process.env.SMTP_USER,
      to: process.env.CONTACT_EMAIL || process.env.SMTP_USER,
      subject: 'New Newsletter Subscription',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #4444DC;">New Newsletter Subscription</h2>
          <div style="background-color: #f5f5f5; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Subscribed at:</strong> ${new Date().toLocaleString()}</p>
          </div>
          <p style="color: #666; font-size: 12px;">This email was sent from the NXGEN website newsletter signup form.</p>
        </div>
      `,
      text: `
        New Newsletter Subscription
        
        Email: ${email}
        Subscribed at: ${new Date().toLocaleString()}
      `,
    };

    // Send email to admin
    await transporter.sendMail(adminMailOptions);

    // Send confirmation email to subscriber
    const confirmationMailOptions = {
      from: process.env.SMTP_FROM || process.env.SMTP_USER,
      to: email,
      subject: 'Welcome to NXGEN Newsletter!',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #4444DC;">Thank you for subscribing!</h2>
          <p>Dear Subscriber,</p>
          <p>Thank you for subscribing to the NXGEN newsletter. You'll now receive the latest news about our company and updates delivered straight to your inbox.</p>
          <p>Stay ahead, stay secure, and stay informed.</p>
          <p>Best regards,<br>The NXGEN Team</p>
        </div>
      `,
      text: `
        Thank you for subscribing!
        
        Dear Subscriber,
        
        Thank you for subscribing to the NXGEN newsletter. You'll now receive the latest news about our company and updates delivered straight to your inbox.
        
        Stay ahead, stay secure, and stay informed.
        
        Best regards,
        The NXGEN Team
      `,
    };

    await transporter.sendMail(confirmationMailOptions);

    return NextResponse.json(
      { message: 'Successfully subscribed to newsletter' },
      { status: 200 }
    );
  } catch (error) {
    console.error('Error processing newsletter subscription:', error);
    return NextResponse.json(
      { error: 'Failed to process subscription' },
      { status: 500 }
    );
  }
}

