/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from "express";
import path from "path";
import fs from "fs";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import { 
  User, 
  BusinessProfile, 
  RepairProviderProfile, 
  RepairRequest, 
  Quotation, 
  Booking, 
  Message, 
  Review, 
  PaymentInvoice, 
  UserRole 
} from "./src/types";

// Configure port and client directories
const PORT = 3000;
const DB_FILE = path.join(process.cwd(), "db.json");

// Define basic server-side interfaces
interface DatabaseSchema {
  users: User[];
  businesses: BusinessProfile[];
  providers: RepairProviderProfile[];
  requests: RepairRequest[];
  quotations: Quotation[];
  bookings: Booking[];
  messages: Message[];
  reviews: Review[];
  invoices: PaymentInvoice[];
}

// Default initial seed data representing a vibrant network
const INITIAL_DATABASE: DatabaseSchema = {
  users: [
    {
      id: "admin-1",
      email: "admin@senalink.com",
      fullName: "Senalink Administrator",
      role: "admin",
      isVerified: true,
      createdAt: new Date().toISOString()
    },
    {
      id: "owner-1",
      email: "mary@techcentral.com",
      fullName: "Mary Vance",
      role: "owner",
      isVerified: true,
      createdAt: new Date().toISOString()
    },
    {
      id: "owner-2",
      email: "david@quickfix.com",
      fullName: "David Kasonde",
      role: "owner",
      isVerified: true,
      createdAt: new Date().toISOString()
    },
    {
      id: "provider-1",
      email: "john@copperrepair.com",
      fullName: "John Banda",
      role: "provider",
      isVerified: true,
      createdAt: new Date().toISOString()
    },
    {
      id: "provider-2",
      email: "brian@mwanzaplumbing.com",
      fullName: "Brian Mwanza",
      role: "provider",
      isVerified: true,
      createdAt: new Date().toISOString()
    },
    {
      id: "customer-1",
      email: "customer@gmail.com",
      fullName: "Alice Mwamba",
      role: "customer",
      isVerified: true,
      createdAt: new Date().toISOString()
    }
  ],
  businesses: [
    {
      id: "biz-1",
      ownerId: "owner-1",
      name: "TechCentral Solutions",
      logo: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=150&h=150&fit=crop&q=80",
      coverImage: "https://images.unsplash.com/photo-1468436139062-f60a71c5c892?w=1200&h=400&fit=crop&q=80",
      category: "Computer Repair",
      description: "TechCentral is Lusaka's premier enterprise computer and smartphone maintenance firm. We provide structural repairs, motherboard diagnostics, and screen restorations for both consumer laptops and high-performance engineering stations.",
      contactNumber: "+260 971 123 456",
      whatsappNumber: "260971123456",
      email: "office@techcentral.com",
      websiteUrl: "https://techcentral.com",
      physicalLocation: "Plot 42A, Great East Road, Lusaka",
      businessHours: {
        "Monday - Friday": "8:00 AM - 5:30 PM",
        "Saturday": "9:00 AM - 1:00 PM",
        "Sunday": "Closed"
      },
      gallery: [
        "https://images.unsplash.com/photo-1597872200319-382d761d33d2?w=500&fit=crop&q=80",
        "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=500&fit=crop&q=80"
      ],
      ratingScore: 4.8,
      reviewsCount: 3,
      isVerified: true,
      advertisingPlan: "featured"
    },
    {
      id: "biz-2",
      ownerId: "owner-2",
      name: "QuickFix Electricals",
      logo: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=150&h=150&fit=crop&q=80",
      coverImage: "https://images.unsplash.com/photo-1621905252507-b354bc25edac?w=1200&h=400&fit=crop&q=80",
      category: "Electrical Installation",
      description: "QuickFix is a verified local business delivering modern residential and industrial wiring, generator overhauls, solar backups installs, and high-voltage circuit diagnostics safely.",
      contactNumber: "+260 966 987 654",
      whatsappNumber: "260966987654",
      email: "jobs@quickfix.com",
      websiteUrl: "https://quickfix.com",
      physicalLocation: "Shop 12, Cairo Road Mall, Lusaka",
      businessHours: {
        "Monday - Saturday": "7:30 AM - 6:00 PM",
        "Sunday": "Emergency Service Only"
      },
      gallery: [
        "https://images.unsplash.com/photo-1544724569-5f546fd6f2b5?w=500&fit=crop&q=80"
      ],
      ratingScore: 4.5,
      reviewsCount: 1,
      isVerified: true,
      advertisingPlan: "premium"
    }
  ],
  providers: [
    {
      id: "prov-1",
      providerId: "provider-1",
      businessName: "Copper Repair Laboratories",
      serviceCategory: "Mobile Phone Repair",
      experienceLevel: "8+ Years",
      certifications: ["Apple Certified iOS Repair Tech", "Samsung Level 3 Diagnostics"],
      areasServed: ["Lusaka", "Chilanga", "Chongwe"],
      portfolioGallery: [
        "https://images.unsplash.com/photo-1512499617640-c74ae3a79d37?w=500&fit=crop&q=80",
        "https://images.unsplash.com/photo-1546054454-aa26e2b734c7?w=500&fit=crop&q=80"
      ],
      contactInformation: "Main lab opposite Levy Junction Mall, Lusaka",
      whatsappNumber: "260971222333",
      availabilityStatus: "available",
      emergencyService: true,
      ratingScore: 4.9,
      reviewsCount: 2
    },
    {
      id: "prov-2",
      providerId: "provider-2",
      businessName: "Mwanza Professional Plumbing",
      serviceCategory: "Plumbing",
      experienceLevel: "5 Years",
      certifications: ["Registered Engineering Institute of Zambia", "Plumbing Masters Badge"],
      areasServed: ["Lusaka", "Kabwe"],
      portfolioGallery: [
        "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=500&fit=crop&q=80"
      ],
      contactInformation: "Available for residential pipelines, blocked drains, and hot water cylinder diagnostics.",
      whatsappNumber: "260955666777",
      availabilityStatus: "available",
      emergencyService: true,
      ratingScore: 4.6,
      reviewsCount: 1
    }
  ],
  requests: [
    {
      id: "req-1",
      customerId: "customer-1",
      customerName: "Alice Mwamba",
      serviceCategory: "Mobile Phone Repair",
      problemDescription: "My iPhone 14 Pro got dropped on concrete and the screen is completely fractured and bleeding letters. The touch digitizer is unresponsive but it still vibrates for incoming notifications.",
      photos: [
        "https://images.unsplash.com/photo-1512499617640-c74ae3a79d37?w=400&fit=crop&q=80"
      ],
      preferredDate: "2026-06-25",
      preferredTime: "10:30 AM",
      location: "Rhodes Park, Lusaka",
      budgetRange: "$100 - $250",
      status: "quoted",
      createdAt: new Date().toISOString()
    }
  ],
  quotations: [
    {
      id: "quote-1",
      requestId: "req-1",
      providerId: "provider-1",
      providerName: "Copper Repair Laboratories",
      price: 180,
      estimatedDuration: "1.5 Hours",
      notes: "We have original brand-original replacement screens in stock. Price includes full testing, dynamic adhesive gaskets, and a 6-month structural warranty.",
      status: "pending",
      createdAt: new Date().toISOString()
    }
  ],
  bookings: [
    {
      id: "book-1",
      customerId: "customer-1",
      customerName: "Alice Mwamba",
      providerId: "provider-1",
      providerName: "Copper Repair Laboratories",
      serviceName: "iPhone Screen Restoration",
      date: "2026-06-26",
      time: "02:00 PM",
      status: "approved",
      pricing: 180,
      createdAt: new Date().toISOString()
    }
  ],
  messages: [
    {
      id: "msg-1",
      senderId: "customer-1",
      senderName: "Alice Mwamba",
      receiverId: "provider-1",
      receiverName: "Copper Repair Laboratories",
      content: "Hello! I saw your iPhone repair quote. Do you have colors in stock for the space-purple iPhone housing?",
      timestamp: new Date().toISOString(),
      isRead: true
    },
    {
      id: "msg-2",
      senderId: "provider-1",
      senderName: "Copper Repair Laboratories",
      receiverId: "customer-1",
      receiverName: "Alice Mwamba",
      content: "Yes, Alice! We have all official iPhone 14 Pro colours including Space Black, Deep Purple, Silver, and Gold. We look forward to servicing your unit on Friday.",
      timestamp: new Date().toISOString(),
      isRead: false
    }
  ],
  reviews: [
    {
      id: "rev-1",
      targetId: "biz-1",
      targetType: "business",
      authorId: "customer-1",
      authorName: "Alice Mwamba",
      rating: 5,
      content: "Excellent and rapid motherboard diagnosis on my designer PC rig! High fidelity testing and verified static-safe lab workspace. Clean customer lounge and outstanding team.",
      servicePhotos: [],
      replies: [
        {
          authorId: "owner-1",
          authorName: "Mary Vance",
          content: "Thank you Alice! It was a real pleasure servicing your high-fidelity workstation.",
          timestamp: new Date().toISOString()
        }
      ],
      isReported: false,
      timestamp: new Date().toISOString()
    },
    {
      id: "rev-2",
      targetId: "prov-1",
      targetType: "provider",
      authorId: "customer-1",
      authorName: "Alice Mwamba",
      rating: 5,
      content: "Unmatched expertise. John replaced my micro-solder chips on short notice at very fair pricing.",
      servicePhotos: [],
      replies: [],
      isReported: false,
      timestamp: new Date().toISOString()
    }
  ],
  invoices: [
    {
      id: "inv-1",
      userId: "owner-1",
      userName: "Mary Vance",
      amount: 149.99,
      planType: "featured",
      targetId: "biz-1",
      paymentMethod: "Stripe",
      status: "paid",
      timestamp: new Date().toISOString()
    }
  ]
};

// Initialize file-based DB helper
function loadDB(): DatabaseSchema {
  try {
    if (!fs.existsSync(DB_FILE)) {
      fs.writeFileSync(DB_FILE, JSON.stringify(INITIAL_DATABASE, null, 2));
      return INITIAL_DATABASE;
    }
    const data = fs.readFileSync(DB_FILE, "utf-8");
    const parsed = JSON.parse(data);
    
    // Self-healing database pattern: Ensure it matches real Senalink schema
    if (
      !parsed || 
      typeof parsed !== "object" || 
      !parsed.businesses || 
      !Array.isArray(parsed.businesses) || 
      !parsed.providers || 
      !Array.isArray(parsed.providers)
    ) {
      console.warn("[Senalink DB] Missing businesses or providers. Overwriting db.json with solid seed...");
      fs.writeFileSync(DB_FILE, JSON.stringify(INITIAL_DATABASE, null, 2));
      return INITIAL_DATABASE;
    }

    // Ensure all critical properties are at least empty arrays if missing, to prevent iterability exceptions
    const robustDB: DatabaseSchema = {
      users: Array.isArray(parsed.users) ? parsed.users : INITIAL_DATABASE.users,
      businesses: Array.isArray(parsed.businesses) ? parsed.businesses : INITIAL_DATABASE.businesses,
      providers: Array.isArray(parsed.providers) ? parsed.providers : INITIAL_DATABASE.providers,
      requests: Array.isArray(parsed.requests) ? parsed.requests : INITIAL_DATABASE.requests,
      quotations: Array.isArray(parsed.quotations) ? parsed.quotations : INITIAL_DATABASE.quotations,
      bookings: Array.isArray(parsed.bookings) ? parsed.bookings : INITIAL_DATABASE.bookings,
      messages: Array.isArray(parsed.messages) ? parsed.messages : INITIAL_DATABASE.messages,
      reviews: Array.isArray(parsed.reviews) ? parsed.reviews : INITIAL_DATABASE.reviews,
      invoices: Array.isArray(parsed.invoices) ? parsed.invoices : INITIAL_DATABASE.invoices,
    };
    return robustDB;
  } catch (err) {
    console.error("Database reading error, using local temporary state:", err);
    return INITIAL_DATABASE;
  }
}

function saveDB(data: DatabaseSchema): void {
  try {
    fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));
  } catch (err) {
    console.error("Database saving error:", err);
  }
}

// Instantiate Gemini SDK (if GEMINI_API_KEY is supplied)
const ai = process.env.GEMINI_API_KEY
  ? new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build"
        }
      }
    })
  : null;

async function startServer() {
  const app = express();
  app.use(express.json());

  // Setup static folder block for user-requested file uploads (mock asset simulator)
  const uploadsDir = path.join(process.cwd(), "public", "uploads");
  if (!fs.existsSync(uploadsDir)) {
    fs.mkdirSync(uploadsDir, { recursive: true });
  }

  // Pre-seed or ensure database exists on boot
  loadDB();

  // --- API ROUTING CHANNELS ---

  // Auth: Register
  app.post("/api/auth/register", (req, res) => {
    const { email, password, fullName, role } = req.body;
    if (!email || !password || !fullName || !role) {
      return res.status(400).json({ error: "All account fields are required." });
    }

    const db = loadDB();
    const existing = db.users.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (existing) {
      return res.status(400).json({ error: "Email already registered on Senalink." });
    }

    const newUser: User = {
      id: "u-" + Date.now(),
      email: email.toLowerCase(),
      fullName,
      role: role as UserRole,
      isVerified: true,
      createdAt: new Date().toISOString()
    };

    db.users.push(newUser);

    // Auto-create matching empty profiles based on role to ease configuration
    if (role === "owner") {
      db.businesses.push({
        id: "biz-" + Date.now(),
        ownerId: newUser.id,
        name: `${fullName}'s Enterprise`,
        logo: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=150&h=150&fit=crop&q=80",
        coverImage: "https://images.unsplash.com/photo-1621905252507-b354bc25edac?w=1200&h=400&fit=crop&q=80",
        category: "Other Business Services",
        description: "Please specify your physical location, business schedules, and contact coordinates inside your dashboard.",
        contactNumber: "+260 970 000 000",
        whatsappNumber: "260970000000",
        email: email,
        websiteUrl: "",
        physicalLocation: " Lusaka CBD, Zambia",
        businessHours: { "Monday - Friday": "8:30 AM - 5:00 PM" },
        gallery: [],
        ratingScore: 5.0,
        reviewsCount: 0,
        isVerified: false,
        advertisingPlan: "basic"
      });
    } else if (role === "provider") {
      db.providers.push({
        id: "prov-" + Date.now(),
        providerId: newUser.id,
        businessName: `${fullName} Tech Labs`,
        serviceCategory: "Computer Repair",
        experienceLevel: "2 Years",
        certifications: ["Certified Electrical Inspector"],
        areasServed: ["Lusaka"],
        portfolioGallery: [],
        contactInformation: "Specify physical diagnostics address or emergency dispatch radius.",
        whatsappNumber: "260970000000",
        availabilityStatus: "available",
        emergencyService: false,
        ratingScore: 5.0,
        reviewsCount: 0
      });
    }

    saveDB(db);
    res.json({ success: true, user: newUser });
  });

  // Auth: Login
  app.post("/api/auth/login", (req, res) => {
    const { email, password } = req.body;
    const db = loadDB();
    const user = db.users.find(u => u.email.toLowerCase() === email.toLowerCase());
    
    if (!user) {
      return res.status(401).json({ error: "Invalid credentials." });
    }
    
    // Simple verification check simulating active session
    res.json({
      success: true,
      token: "jwt-token-simulator-" + user.id,
      user
    });
  });

  // Auth: Reset Password & Dual Factor simulators
  app.post("/api/auth/reset-password", (req, res) => {
    const { email } = req.body;
    res.json({ success: true, message: `Password recovery mail dispatched to ${email}` });
  });

  app.post("/api/auth/2fa", (req, res) => {
    res.json({ success: true, message: "Two-factor authentication code validated successfully." });
  });


  // BUSINESS DIRECTORY CHANNELS
  app.get("/api/businesses", (req, res) => {
    const { search, category, location } = req.query;
    const db = loadDB();
    let result = [...db.businesses];

    if (search) {
      const s = String(search).toLowerCase();
      result = result.filter(b => b.name.toLowerCase().includes(s) || b.description.toLowerCase().includes(s));
    }
    if (category && category !== "all") {
      result = result.filter(b => b.category === category);
    }
    if (location) {
      result = result.filter(b => b.physicalLocation.toLowerCase().includes(String(location).toLowerCase()));
    }

    // Sort by plan visibility ranking
    result.sort((a, b) => {
      const plans = { sponsored: 4, featured: 3, premium: 2, basic: 1 };
      const valA = plans[a.advertisingPlan] || 1;
      const valB = plans[b.advertisingPlan] || 1;
      return valB - valA;
    });

    res.json(result);
  });

  app.get("/api/businesses/:id", (req, res) => {
    const db = loadDB();
    const biz = db.businesses.find(b => b.id === req.params.id);
    if (!biz) return res.status(404).json({ error: "Business dashboard profile not found." });
    res.json(biz);
  });

  app.post("/api/businesses", (req, res) => {
    const profileData = req.body;
    const db = loadDB();
    const index = db.businesses.findIndex(b => b.ownerId === profileData.ownerId);

    if (index >= 0) {
      db.businesses[index] = { ...db.businesses[index], ...profileData };
      res.json(db.businesses[index]);
    } else {
      const newBiz: BusinessProfile = {
        id: "biz-" + Date.now(),
        ...profileData,
        ratingScore: 5.0,
        reviewsCount: 0,
        isVerified: false,
        advertisingPlan: profileData.advertisingPlan || "basic"
      };
      db.businesses.push(newBiz);
      res.json(newBiz);
    }
    saveDB(db);
  });


  // REPAIR PROVIDERS CHANNELS
  app.get("/api/providers", (req, res) => {
    const { search, category } = req.query;
    const db = loadDB();
    let result = [...db.providers];

    if (search) {
      const s = String(search).toLowerCase();
      result = result.filter(p => p.businessName.toLowerCase().includes(s) || p.contactInformation.toLowerCase().includes(s));
    }
    if (category && category !== "all") {
      result = result.filter(p => p.serviceCategory === category);
    }

    res.json(result);
  });

  app.get("/api/providers/:id", (req, res) => {
    const db = loadDB();
    const prov = db.providers.find(p => p.id === req.params.id || p.providerId === req.params.id);
    if (!prov) return res.status(404).json({ error: "Repair laboratory profile not found." });
    res.json(prov);
  });

  app.post("/api/providers", (req, res) => {
    const providerData = req.body;
    const db = loadDB();
    const index = db.providers.findIndex(p => p.providerId === providerData.providerId);

    if (index >= 0) {
      db.providers[index] = { ...db.providers[index], ...providerData };
      res.json(db.providers[index]);
    } else {
      const newProv: RepairProviderProfile = {
        id: "prov-" + Date.now(),
        ...providerData,
        ratingScore: 5.0,
        reviewsCount: 0
      };
      db.providers.push(newProv);
      res.json(newProv);
    }
    saveDB(db);
  });


  // REPAIR REQUESTS & QUOTES SYSTEM
  app.post("/api/repair-requests", (req, res) => {
    const { customerId, customerName, serviceCategory, problemDescription, photos, preferredDate, preferredTime, location, budgetRange } = req.body;
    const db = loadDB();

    const newRequest: RepairRequest = {
      id: "req-" + Date.now(),
      customerId,
      customerName,
      serviceCategory,
      problemDescription,
      photos: photos || [],
      preferredDate,
      preferredTime,
      location,
      budgetRange,
      status: "pending",
      createdAt: new Date().toISOString()
    };

    db.requests.push(newRequest);
    saveDB(db);

    // AUTOMATION: Auto AI-generated matching repair quotes from related pros
    setTimeout(() => {
      const autoQuotesDB = loadDB();
      const matchProvider = autoQuotesDB.providers.find(p => p.serviceCategory === serviceCategory);
      const provId = matchProvider ? matchProvider.providerId : "provider-1";
      const provName = matchProvider ? matchProvider.businessName : "Copper Repair Laboratories";

      const priceEst = budgetRange.includes("-") 
        ? Math.floor((parseInt(budgetRange.replace(/[^0-9]/g, "")) + 100) / 2) 
        : 85;

      const autoQuote: Quotation = {
        id: "quote-" + Date.now(),
        requestId: newRequest.id,
        providerId: provId,
        providerName: provName,
        price: priceEst || 120,
        estimatedDuration: "Same-Day Priority",
        notes: `Hi ${customerName}, I received your description. We specialize in diagnostic overhauls for ${serviceCategory}. We use verified testing benches and provide structural guarantees. Can execute at your target schedule.`,
        status: "pending",
        createdAt: new Date().toISOString()
      };

      autoQuotesDB.quotations.push(autoQuote);
      // Promote the request visibility
      const reqIdx = autoQuotesDB.requests.findIndex(r => r.id === newRequest.id);
      if (reqIdx >= 0) {
        autoQuotesDB.requests[reqIdx].status = "quoted";
      }

      saveDB(autoQuotesDB);
    }, 5000);

    res.json(newRequest);
  });

  app.get("/api/repair-requests", (req, res) => {
    const { userId, role } = req.query;
    const db = loadDB();
    let resList = [...db.requests];

    if (role === "customer" && userId) {
      resList = resList.filter(r => r.customerId === userId);
    } else if (role === "provider" && userId) {
      // Providers see requests relevant to their configured trade category
      const provider = db.providers.find(p => p.providerId === userId);
      if (provider) {
        resList = resList.filter(r => r.serviceCategory === provider.serviceCategory);
      }
    }

    res.json(resList);
  });

  app.post("/api/repair-requests/:id/quotations", (req, res) => {
    const { providerId, providerName, price, estimatedDuration, notes } = req.body;
    const db = loadDB();
    
    const newQuote: Quotation = {
      id: "quote-" + Date.now(),
      requestId: req.params.id,
      providerId,
      providerName,
      price: parseFloat(price),
      estimatedDuration,
      notes,
      status: "pending",
      createdAt: new Date().toISOString()
    };

    db.quotations.push(newQuote);

    // Update parent request status
    const reqIndex = db.requests.findIndex(r => r.id === req.params.id);
    if (reqIndex >= 0) {
      db.requests[reqIndex].status = "quoted";
    }

    saveDB(db);
    res.json(newQuote);
  });

  app.get("/api/repair-requests/:id/quotations", (req, res) => {
    const db = loadDB();
    const quotes = db.quotations.filter(q => q.requestId === req.params.id);
    res.json(quotes);
  });

  app.post("/api/repair-requests/:id/accept", (req, res) => {
    const { quotationId } = req.body;
    const db = loadDB();
    const reqIndex = db.requests.findIndex(r => r.id === req.params.id);
    const quoteIndex = db.quotations.findIndex(q => q.id === quotationId);

    if (reqIndex >= 0 && quoteIndex >= 0) {
      db.requests[reqIndex].status = "accepted";
      db.quotations[quoteIndex].status = "accepted";

      // Reject all other quotations for safety
      db.quotations.forEach(q => {
        if (q.requestId === req.params.id && q.id !== quotationId) {
          q.status = "rejected";
        }
      });

      // Automatically populate a Booking event
      const targetReq = db.requests[reqIndex];
      const targetQuote = db.quotations[quoteIndex];
      db.bookings.push({
        id: "book-" + Date.now(),
        customerId: targetReq.customerId,
        customerName: targetReq.customerName,
        providerId: targetQuote.providerId,
        providerName: targetQuote.providerName,
        serviceName: `${targetReq.serviceCategory} repair`,
        date: targetReq.preferredDate,
        time: targetReq.preferredTime,
        status: "approved",
        pricing: targetQuote.price,
        createdAt: new Date().toISOString()
      });

      saveDB(db);
      return res.json({ success: true, request: db.requests[reqIndex] });
    }

    res.status(404).json({ error: "Job request or quotation matching parameters not found." });
  });


  // BOOKINGS COMPANION API
  app.post("/api/bookings", (req, res) => {
    const { customerId, customerName, providerId, providerName, serviceName, date, time, pricing } = req.body;
    const db = loadDB();

    const newBooking: Booking = {
      id: "book-" + Date.now(),
      customerId,
      customerName,
      providerId,
      providerName,
      serviceName,
      date,
      time,
      status: "pending",
      pricing: parseFloat(pricing) || 50,
      createdAt: new Date().toISOString()
    };

    db.bookings.push(newBooking);
    saveDB(db);
    res.json(newBooking);
  });

  app.get("/api/bookings", (req, res) => {
    const { userId, role } = req.query;
    const db = loadDB();
    let result = [...db.bookings];

    if (userId) {
      if (role === "customer") {
        result = result.filter(b => b.customerId === userId);
      } else if (role === "provider") {
        result = result.filter(b => b.providerId === userId);
      }
    }

    res.json(result);
  });

  app.post("/api/bookings/:id/status", (req, res) => {
    const { status, rescheduleDate, rescheduleTime } = req.body;
    const db = loadDB();
    const index = db.bookings.findIndex(b => b.id === req.params.id);

    if (index >= 0) {
      db.bookings[index].status = status;
      if (status === "rescheduled" && rescheduleDate && rescheduleTime) {
        db.bookings[index].rescheduleDate = rescheduleDate;
        db.bookings[index].rescheduleTime = rescheduleTime;
      }
      saveDB(db);
      return res.json(db.bookings[index]);
    }
    res.status(404).json({ error: "Booking session not found." });
  });


  // MESSAGING ENGINE
  app.get("/api/messages", (req, res) => {
    const { userId } = req.query;
    const db = loadDB();
    if (!userId) return res.json([]);

    // Extract latest messages consolidated by active target user contacts
    const filtered = db.messages.filter(m => m.senderId === userId || m.receiverId === userId);
    res.json(filtered);
  });

  app.get("/api/messages/thread", (req, res) => {
    const { userId, contactId } = req.query;
    const db = loadDB();
    if (!userId || !contactId) return res.json([]);

    const thread = db.messages.filter(m => 
      (m.senderId === userId && m.receiverId === contactId) ||
      (m.senderId === contactId && m.receiverId === userId)
    );

    // Simulating message reading on thread access
    thread.forEach(m => {
      if (m.receiverId === userId) m.isRead = true;
    });
    
    saveDB(db);
    res.json(thread);
  });

  app.post("/api/messages", (req, res) => {
    const { senderId, senderName, receiverId, receiverName, content, fileUrl, fileType } = req.body;
    const db = loadDB();

    const newMsg: Message = {
      id: "msg-" + Date.now(),
      senderId,
      senderName,
      receiverId,
      receiverName,
      content,
      fileUrl,
      fileType,
      timestamp: new Date().toISOString(),
      isRead: false
    };

    db.messages.push(newMsg);
    saveDB(db);

    // Auto-respond robot simulator for better playground feedback
    setTimeout(() => {
      const currDb = loadDB();
      const autoMsg: Message = {
        id: "msg-auto-" + Date.now(),
        senderId: receiverId,
        senderName: receiverName,
        receiverId: senderId,
        receiverName: senderName,
        content: `Thanks for messaging us! Senalink has sent your notification. This is a real-time responsive chat simulation. We will coordinate details with you.`,
        timestamp: new Date().toISOString(),
        isRead: false
      };
      currDb.messages.push(autoMsg);
      saveDB(currDb);
    }, 4000);

    res.json(newMsg);
  });


  // REVIEW AND MODERATION APIS
  app.get("/api/reviews", (req, res) => {
    const { targetId } = req.query;
    const db = loadDB();
    let list = [...db.reviews];
    if (targetId) {
      list = list.filter(r => r.targetId === targetId);
    }
    res.json(list);
  });

  app.post("/api/businesses/:id/reviews", (req, res) => {
    const { authorId, authorName, rating, content, servicePhotos } = req.body;
    const db = loadDB();

    const newReview: Review = {
      id: "rev-" + Date.now(),
      targetId: req.params.id,
      targetType: "business",
      authorId,
      authorName,
      rating: parseInt(rating),
      content,
      servicePhotos: servicePhotos || [],
      replies: [],
      isReported: false,
      timestamp: new Date().toISOString()
    };

    db.reviews.push(newReview);

    // Recalculate general rating averages
    const related = db.reviews.filter(r => r.targetId === req.params.id);
    const avg = related.reduce((acc, obj) => acc + obj.rating, 0) / related.length;
    
    const bizIdx = db.businesses.findIndex(b => b.id === req.params.id);
    if (bizIdx >= 0) {
      db.businesses[bizIdx].ratingScore = parseFloat(avg.toFixed(1));
      db.businesses[bizIdx].reviewsCount = related.length;
    }

    saveDB(db);
    res.json(newReview);
  });

  app.post("/api/providers/:id/reviews", (req, res) => {
    const { authorId, authorName, rating, content, servicePhotos } = req.body;
    const db = loadDB();

    const newReview: Review = {
      id: "rev-" + Date.now(),
      targetId: req.params.id,
      targetType: "provider",
      authorId,
      authorName,
      rating: parseInt(rating),
      content,
      servicePhotos: servicePhotos || [],
      replies: [],
      isReported: false,
      timestamp: new Date().toISOString()
    };

    db.reviews.push(newReview);

    // Recalculate provider scores
    const related = db.reviews.filter(r => r.targetId === req.params.id);
    const avg = related.reduce((acc, obj) => acc + obj.rating, 0) / related.length;

    const provIdx = db.providers.findIndex(p => p.providerId === req.params.id || p.id === req.params.id);
    if (provIdx >= 0) {
      db.providers[provIdx].ratingScore = parseFloat(avg.toFixed(1));
      db.providers[provIdx].reviewsCount = related.length;
    }

    saveDB(db);
    res.json(newReview);
  });

  app.post("/api/reviews/:reviewId/reply", (req, res) => {
    const { authorId, authorName, content } = req.body;
    const db = loadDB();
    const index = db.reviews.findIndex(r => r.id === req.params.reviewId);

    if (index >= 0) {
      db.reviews[index].replies.push({
        authorId,
        authorName,
        content,
        timestamp: new Date().toISOString()
      });
      saveDB(db);
      return res.json(db.reviews[index]);
    }
    res.status(404).json({ error: "Review not found to reply." });
  });

  app.post("/api/reviews/:reviewId/report", (req, res) => {
    const { reason } = req.body;
    const db = loadDB();
    const index = db.reviews.findIndex(r => r.id === req.params.reviewId);

    if (index >= 0) {
      db.reviews[index].isReported = true;
      db.reviews[index].reportReason = reason || "Spam/Fake content";
      saveDB(db);
      return res.json(db.reviews[index]);
    }
    res.status(404).json({ error: "Review target not found." });
  });


  // ADMIN REVIEW INTERVENTION MODERATION
  app.get("/api/admin/flagged-reviews", (req, res) => {
    const db = loadDB();
    res.json(db.reviews.filter(r => r.isReported));
  });

  app.post("/api/admin/reviews/:reviewId/resolve", (req, res) => {
    const { action } = req.body; // "approve" or "delete"
    const db = loadDB();

    if (action === "delete") {
      const filtered = db.reviews.filter(r => r.id !== req.params.reviewId);
      db.reviews = filtered;
    } else {
      const idx = db.reviews.findIndex(r => r.id === req.params.reviewId);
      if (idx >= 0) db.reviews[idx].isReported = false;
    }

    saveDB(db);
    res.json({ success: true });
  });

  app.post("/api/admin/businesses/:id/verify", (req, res) => {
    const { isVerified } = req.body;
    const db = loadDB();
    const index = db.businesses.findIndex(b => b.id === req.params.id);

    if (index >= 0) {
      db.businesses[index].isVerified = isVerified;
      saveDB(db);
      return res.json(db.businesses[index]);
    }
    res.status(404).json({ error: "Business not discovered." });
  });


  // GENERAL ADVERTISING CAMPAIGNS & INVOICING PAYMENTS
  app.post("/api/advertising/purchase", (req, res) => {
    const { userId, userName, bizId, planType, paymentMethod } = req.body;
    const db = loadDB();

    const planPrices = {
      premium: 49.99,
      featured: 149.99,
      sponsored: 299.99
    };

    const cost = planPrices[planType as "premium" | "featured" | "sponsored"] || 49.99;

    // Create Payment Invoice
    const newInvoice: PaymentInvoice = {
      id: "inv-" + Date.now(),
      userId,
      userName,
      amount: cost,
      planType: planType as "premium" | "featured" | "sponsored",
      targetId: bizId,
      paymentMethod,
      status: "paid",
      timestamp: new Date().toISOString()
    };

    db.invoices.push(newInvoice);

    // Apply the plan to business profile
    const index = db.businesses.findIndex(b => b.id === bizId);
    if (index >= 0) {
      db.businesses[index].advertisingPlan = planType;
      if (planType === "premium" || planType === "featured" || planType === "sponsored") {
        db.businesses[index].isVerified = true;
      }
    }

    saveDB(db);
    res.json({ success: true, invoice: newInvoice });
  });

  app.get("/api/invoices", (req, res) => {
    const { userId } = req.query;
    const db = loadDB();
    let list = [...db.invoices];
    if (userId) {
      list = list.filter(i => i.userId === userId);
    }
    res.json(list);
  });


  // OWNER/ADMIN VISUAL ANALYTICS CHANNEL
  app.get("/api/analytics/business/:id", (req, res) => {
    const db = loadDB();
    const biz = db.businesses.find(b => b.id === req.params.id);
    if (!biz) return res.status(404).json({ error: "Business not discovered." });

    const totalLeads = db.bookings.filter(b => b.providerId === biz.ownerId).length;
    const incomingMessages = db.messages.filter(m => m.receiverId === biz.ownerId).length;

    // Output high premium performance mocks
    const baseViews = biz.advertisingPlan === "sponsored" ? 1240 : biz.advertisingPlan === "featured" ? 850 : biz.advertisingPlan === "premium" ? 420 : 130;
    const baseClicks = Math.floor(baseViews * 0.18);

    res.json({
      profileViews: baseViews,
      clicks: baseClicks,
      leads: totalLeads + 2,
      messages: incomingMessages,
      adPerformance: {
        ctr: "18.2%",
        impressions: baseViews * 4,
        roas: biz.advertisingPlan === "basic" ? "1.0x" : "4.8x"
      }
    });
  });

  app.get("/api/analytics/admin", (req, res) => {
    const db = loadDB();
    const billingTotal = db.invoices.reduce((acc, item) => acc + item.amount, 0);

    const categoriesBreakdown: { [key: string]: number } = {};
    db.businesses.forEach(b => {
      categoriesBreakdown[b.category] = (categoriesBreakdown[b.category] || 0) + 1;
    });

    res.json({
      totalUsers: db.users.length,
      totalBusinesses: db.businesses.length,
      totalProviders: db.providers.length,
      totalBookings: db.bookings.length,
      totalRevenue: parseFloat(billingTotal.toFixed(2)),
      activeAds: db.businesses.filter(b => b.advertisingPlan !== "basic").length,
      categoriesBreakdown
    });
  });


  // --- INTELLIGENT AI COPILOT ENDPOINTS ---

  // Gemini / rule-engine Repair Diagnoses
  app.post("/api/ai/diagnose", async (req, res) => {
    const { problemDescription } = req.body;
    if (!problemDescription) {
      return res.status(400).json({ error: "Please enter a repair problem description." });
    }

    // Attempt calling Gemini API if fully supplied, fallback instantly to a heuristic engine
    if (ai) {
      try {
        const prompt = `You are the Senalink AI Repair Diagnostic assistant. The customer is describing a local home hardware/repair problem: "${problemDescription}".
        Analyze this problem and respond with a structured JSON response matching the following keys:
        - diagnosis: A professional, easy-to-understand conceptual diagnosis.
        - recommendedCategory: Pick from: Mobile Phone Repair, Computer Repair, Laptop Repair, TV Repair, Plumbing, Electrical Installation, Appliance Repair, Generator Repair, Air Conditioner Repair, Car Mechanic Services, Welding, Carpentry, Furniture Repair.
        - estimatedUrgency: Pick from: High, Medium, Low.
        - emergencyWarning: True if electrical shock threat, structural flood risk, or critical structural appliance malfunction. Otherwise false.
        - diagnosticSteps: Array of 3 short, helpful safety/diagnostic steps the user can perform right now.`;

        const response = await ai.models.generateContent({
          model: "gemini-3.5-flash",
          contents: prompt,
          config: {
            responseMimeType: "application/json"
          }
        });

        const textOutput = response.text || "{}";
        const parsed = JSON.parse(textOutput.trim());
        return res.json(parsed);
      } catch (gemError) {
        console.error("Gemini failed, switching to local diagnostic rules:", gemError);
      }
    }

    // Heuristics local backup engine
    const desc = problemDescription.toLowerCase();
    let category = "Appliance Repair";
    let urgency = "Medium";
    let emergency = false;
    let diagnosis = "General mechanical or electronic system fault diagnosed by Senalink.";
    let steps = [
      "Switch off or unplug the affected unit immediately.",
      "Check for local signs of burning smell or fluid leakages.",
      "Book a verified Senalink service provider for a visual testing run."
    ];

    if (desc.includes("water") || desc.includes("pipe") || desc.includes("leak") || desc.includes("drain") || desc.includes("flood") || desc.includes("tap")) {
      category = "Plumbing";
      diagnosis = "Pipe blockage or mechanical seal blowout causing steady water leakage.";
      urgency = "High";
      emergency = true;
      steps = [
        "Locate the mains control stop-cock valve and shut off the main water line.",
        "Clear all electronic power plugs in nearby proximity of standing water.",
        "Dry the surrounding floor and restrict usage of related drainage points."
      ];
    } else if (desc.includes("wire") || desc.includes("shock") || desc.includes("fuse") || desc.includes("breaker") || desc.includes("spark") || desc.includes("electrical") || desc.includes("power")) {
      category = "Electrical Installation";
      diagnosis = "Overloaded circuit breaker or structural wiring fault presenting spark hazards.";
      urgency = "High";
      emergency = true;
      steps = [
        "Go immediately to the distribution breaker box and slide off the main breaker.",
        "Do NOT attempt to touch bare wires or sparking outlets under any circumstance.",
        "Separate appliances that can load circuits until a certified technician checks the lines."
      ];
    } else if (desc.includes("phone") || desc.includes("iphone") || desc.includes("android") || desc.includes("screen") || desc.includes("galaxy") || desc.includes("charging")) {
      category = "Mobile Phone Repair";
      diagnosis = "Broken touch structural digitizer layer or physical USB charging bus issues.";
      urgency = "Medium";
      steps = [
        "Back up your user state via cloud synchronization if the screens are readable.",
        "Do not apply excessive pressure on screen glass fractures to avoid piercing LCD layer.",
        "Avoid using non-branded fast chargers that can amplify battery bloating risk."
      ];
    } else if (desc.includes("laptop") || desc.includes("computer") || desc.includes("ram") || desc.includes("windows") || desc.includes("boot") || desc.includes("pc")) {
      category = "Laptop Repair";
      diagnosis = "Thermal throttling paste issue or corrupted boot files hindering startup routines.";
      urgency = "Medium";
      steps = [
        "Force shut down computer and let it rest 15 minutes to clear heat buildup.",
        "Check bios state or unplug external hubs/peripherals that might crash input cycles.",
        "Ensure ventilation tracks are clean of accumulated workspace dust."
      ];
    }

    res.json({
      diagnosis,
      recommendedCategory: category,
      estimatedUrgency: urgency,
      emergencyWarning: emergency,
      diagnosticSteps: steps
    });
  });

  // AI-Powered Description Copy Drafting helper
  app.post("/api/ai/draft-description", async (req, res) => {
    const { name, category, keywords } = req.body;
    
    if (ai) {
      try {
        const prompt = `You are a high-converting copywriting expert. Draft a compelling description for a local business named "${name}".
        Category: ${category}. Core keywords and specials: ${keywords || "High quality service, friendly staff"}.
        Produce a short, elegant marketing paragraph of exactly 3 sentences suitable for professional advertising.`;

        const response = await ai.models.generateContent({
          model: "gemini-3.5-flash",
          contents: prompt
        });

        return res.json({ draft: response.text?.trim() });
      } catch (gemError) {
        console.error("Gemini failed in drafting copy:", gemError);
      }
    }

    const backupCopy = `Welcome to elite services at ${name || "our firm"}. We deliver premier, certified structural work on ${category || "various trade requests"}. Contact our responsive crew today to schedule priority service!`;
    res.json({ draft: backupCopy });
  });

  // AI Review auto-moderator content checker
  app.post("/api/ai/moderate-review", async (req, res) => {
    const { content } = req.body;
    if (ai) {
      try {
        const prompt = `Evaluate the following review written by a user for content violations (offensive language, vulgarity, absolute gibberish).
        Review Content: "${content}"
        Return JSON with:
        "flagged": true/false,
        "reason": "Clear justification if flagged, empty string if safe to publish."`;

        const response = await ai.models.generateContent({
          model: "gemini-3.5-flash",
          contents: prompt,
          config: { responseMimeType: "application/json" }
        });
        return res.json(JSON.parse(response.text || "{}"));
      } catch (err) {
        console.error("AI Moderation fallback:", err);
      }
    }

    // Default basic word filter fallback
    const terms = ["spam", "abusive", "hate", "scam"];
    const textSafe = content?.toLowerCase() || "";
    const isViolator = terms.some(t => textSafe.includes(t));

    res.json({
      flagged: isViolator,
      reason: isViolator ? "Content triggers core spam/abuse term filters." : ""
    });
  });


  // --- VITE DEVELOPMENT MIDDLEWARE / PRODUCTION ROUTING ---

  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa"
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  // Engage server binding
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[Senalink Backend Server] running successfully on http://localhost:${PORT}`);
  });
}

// Ignition
startServer().catch((err) => {
  console.error("Critical ignition error starting Senalink server:", err);
});
