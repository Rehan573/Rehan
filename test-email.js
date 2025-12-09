// Create this file in your project root: test-email.js
// Run with: node test-email.js

require("dotenv").config();
const nodemailer = require("nodemailer");

console.log("\n========== EMAIL CONFIGURATION TEST ==========");
console.log("EMAIL_USER:", process.env.EMAIL_USER);
console.log("EMAIL_PASS exists:", !!process.env.EMAIL_PASS);
console.log("EMAIL_PASS length:", process.env.EMAIL_PASS?.length);
console.log("EMAIL_PASS (masked):", process.env.EMAIL_PASS ? "****" + process.env.EMAIL_PASS.slice(-4) : "NOT FOUND");

async function testEmail() {
  try {
    console.log("\n========== CREATING TRANSPORTER ==========");
    
    const transporter = nodemailer.createTransport({
      service: "gmail",
      host: "smtp.gmail.com",
      port: 587,
      secure: false,
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
      debug: true, // Enable debug output
      logger: true  // Log information in console
    });

    console.log("\n========== VERIFYING TRANSPORTER ==========");
    await transporter.verify();
    console.log("✅ Transporter verified successfully!");

    console.log("\n========== SENDING TEST EMAIL ==========");
    const info = await transporter.sendMail({
      from: `"FixKar Test" <${process.env.EMAIL_USER}>`,
      to: process.env.EMAIL_USER, // Send to yourself for testing
      subject: "Test Email from FixKar",
      html: "<h1>Test Email</h1><p>If you see this, your email is working!</p>",
    });

    console.log("\n========== EMAIL SENT SUCCESSFULLY ==========");
    console.log("Message ID:", info.messageId);
    console.log("Response:", info.response);
    console.log("✅ CHECK YOUR INBOX!");
    
  } catch (error) {
    console.error("\n========== EMAIL TEST FAILED ==========");
    console.error("Error Type:", error.constructor.name);
    console.error("Error Message:", error.message);
    console.error("Error Code:", error.code);
    console.error("Error Command:", error.command);
    
    if (error.code === "EAUTH") {
      console.error("\n🔴 AUTHENTICATION FAILED!");
      console.error("Solutions:");
      console.error("1. Make sure you're using an App Password, not your regular Gmail password");
      console.error("2. Go to: https://myaccount.google.com/apppasswords");
      console.error("3. Generate a new App Password");
      console.error("4. Update your .env file");
      console.error("5. Make sure 2-Step Verification is enabled on your Google account");
    } else if (error.code === "ECONNECTION" || error.code === "ETIMEDOUT") {
      console.error("\n🔴 CONNECTION FAILED!");
      console.error("Check your internet connection or firewall settings");
    }
    
    console.error("\nFull error object:", error);
  }
}

testEmail();