# Email Setup Guide

This project uses nodemailer to send emails from contact forms and newsletter signups.

## Environment Variables

Create a `.env.local` file in the root directory with the following variables:

```env
# SMTP Host (e.g., smtp.gmail.com, smtp.outlook.com, or your custom SMTP server)
SMTP_HOST=smtp.gmail.com

# SMTP Port (587 for TLS, 465 for SSL)
SMTP_PORT=587

# SMTP User (your email address)
SMTP_USER=your-email@gmail.com

# SMTP Password (for Gmail, use an App Password: https://support.google.com/accounts/answer/185833)
SMTP_PASSWORD=your-app-password

# From Email Address (usually same as SMTP_USER)
SMTP_FROM=your-email@gmail.com

# Contact Email (where contact form submissions will be sent)
CONTACT_EMAIL=contact@nxgen.com
```

## Gmail Setup

If you're using Gmail:

1. Enable 2-Factor Authentication on your Google account
2. Go to [Google App Passwords](https://support.google.com/accounts/answer/185833)
3. Generate an App Password for "Mail"
4. Use this App Password as your `SMTP_PASSWORD` (not your regular Gmail password)

## Other Email Providers

### Outlook/Hotmail
```env
SMTP_HOST=smtp-mail.outlook.com
SMTP_PORT=587
```

### Yahoo
```env
SMTP_HOST=smtp.mail.yahoo.com
SMTP_PORT=587
```

### Custom SMTP Server
Use your email provider's SMTP settings.

## API Routes

- `/api/contact` - Handles contact form submissions from Connect and Support pages
- `/api/newsletter` - Handles newsletter signups from Footer and ConnectAndFooter components

## Forms

All forms are now functional:
- **Connect.tsx** - Contact form with email sending
- **Support.tsx** - Support form with email sending
- **Footer.tsx** - Newsletter signup form
- **ConnectAndFooter.tsx** - Newsletter signup form

Each form includes:
- Form validation
- Loading states
- Success/error messages
- Email notifications to both admin and user

