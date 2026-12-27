import nodemailer from "nodemailer";

export const sendBookingConfirmationEmail = async ({
  toEmail,
  userName,
  tourTitle,
  travelDate,
  numOfTravelers,
  totalPrice,
  paymentStatus,
  paymentMethod,
  bookingId,
}) => {
  if (!toEmail || !process.env.SMTP_USER || !process.env.SMTP_PASS) {
    console.log("SMTP credentials not configured — skipping confirmation email for:", toEmail);
    return;
  }

  const transporter = nodemailer.createTransport({
    service: process.env.SMTP_SERVICE || "gmail",
    host: process.env.SMTP_HOST || "gmail.com",
    port: Number(process.env.SMTP_PORT || 587),
    secure: false,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });

  const formattedDate = new Date(travelDate).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const isPaid = paymentStatus === "paid";

  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 560px; margin: 0 auto; border: 1px solid #e5e7eb; border-radius: 16px; overflow: hidden;">
      <div style="background: linear-gradient(135deg, #0d4041 0%, #0f7674 100%); padding: 24px; color: #ffffff;">
        <h2 style="margin: 0; font-size: 22px;">VoyageAI Travel</h2>
        <p style="margin: 6px 0 0; opacity: 0.85; font-size: 13px;">
          ${isPaid ? "Payment Receipt & Booking Confirmation" : "Tour Reservation Confirmation"}
        </p>
      </div>
      <div style="padding: 24px; color: #111827;">
        <p style="font-size: 15px;">Hi <strong>${userName || "Traveler"}</strong>,</p>
        <p style="font-size: 14px; color: #4b5563; line-height: 1.5;">
          ${
            isPaid
              ? "Thank you! Your payment has been verified and your Indian journey is officially confirmed."
              : "Your seats have been reserved! Please complete payment before your departure date."
          }
        </p>
        <div style="background: #fdfbf6; border: 1px solid #f3e8d2; border-radius: 12px; padding: 16px; margin: 18px 0;">
          <p style="margin: 0 0 8px; font-size: 13px;"><strong>Booking ID:</strong> #${String(bookingId).slice(-8).toUpperCase()}</p>
          <p style="margin: 0 0 8px; font-size: 13px;"><strong>Tour Package:</strong> ${tourTitle}</p>
          <p style="margin: 0 0 8px; font-size: 13px;"><strong>Departure Date:</strong> ${formattedDate}</p>
          <p style="margin: 0 0 8px; font-size: 13px;"><strong>Travelers:</strong> ${numOfTravelers}</p>
          <p style="margin: 0 0 8px; font-size: 13px;"><strong>Payment Status:</strong> ${isPaid ? "PAID" : "PENDING"}</p>
          ${paymentMethod ? `<p style="margin: 0 0 8px; font-size: 13px;"><strong>Method:</strong> ${paymentMethod}</p>` : ""}
          <p style="margin: 10px 0 0; font-size: 16px; color: #0f7674;"><strong>Total Amount: ₹${Number(totalPrice).toLocaleString("en-IN")}</strong></p>
        </div>
        <p style="font-size: 12px; color: #6b7280;">
          You can view or download your voucher anytime in your VoyageAI Dashboard under <strong>My Bookings</strong>.
        </p>
      </div>
    </div>
  `;

  await transporter.sendMail({
    from: `"VoyageAI Travel" <${process.env.SMTP_USER}>`,
    to: toEmail,
    subject: isPaid
      ? `Payment Confirmed: ${tourTitle} (#${String(bookingId).slice(-8).toUpperCase()})`
      : `Booking Reserved: ${tourTitle} (#${String(bookingId).slice(-8).toUpperCase()})`,
    html,
  });
};
