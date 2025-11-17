import { Hono } from "npm:hono";
import { cors } from "npm:hono/cors";
import { logger } from "npm:hono/logger";
import * as kv from "./kv_store.tsx";
const app = new Hono();

// Enable logger
app.use('*', logger(console.log));

// Enable CORS for all routes and methods
app.use(
  "/*",
  cors({
    origin: "*",
    allowHeaders: ["Content-Type", "Authorization"],
    allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    exposeHeaders: ["Content-Length"],
    maxAge: 600,
  }),
);

// Health check endpoint
app.get("/make-server-2d208315/health", (c) => {
  return c.json({ status: "ok" });
});

// Contact form submission endpoint
app.post("/make-server-2d208315/contact", async (c) => {
  try {
    const { name, email, message } = await c.req.json();

    // Validate input
    if (!name || !email || !message) {
      return c.json({ 
        success: false, 
        error: "All fields are required" 
      }, 400);
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return c.json({ 
        success: false, 
        error: "Invalid email address" 
      }, 400);
    }

    // Store message in KV store
    const messageId = `contact_${Date.now()}_${Math.random().toString(36).substring(7)}`;
    const messageData = {
      id: messageId,
      name,
      email,
      message,
      timestamp: new Date().toISOString(),
      read: false,
    };

    await kv.set(messageId, messageData);
    console.log(`Contact message stored: ${messageId} from ${email}`);

    // Email notification is handled on the frontend using EmailJS
    // Messages are stored in the database for backup
    console.log('✅ Message saved to database. Email will be sent via frontend EmailJS.');

    return c.json({ 
      success: true,
      message: "Message received successfully! I'll get back to you soon.",
      id: messageId
    });

  } catch (error) {
    console.error('Contact form error:', error);
    return c.json({ 
      success: false, 
      error: "Failed to process message. Please try again." 
    }, 500);
  }
});

// Get all contact messages (for admin use)
app.get("/make-server-2d208315/messages", async (c) => {
  try {
    const messages = await kv.getByPrefix("contact_");
    return c.json({ 
      success: true, 
      messages: messages.sort((a, b) => 
        new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
      )
    });
  } catch (error) {
    console.error('Error fetching messages:', error);
    return c.json({ 
      success: false, 
      error: "Failed to fetch messages" 
    }, 500);
  }
});

Deno.serve(app.fetch);