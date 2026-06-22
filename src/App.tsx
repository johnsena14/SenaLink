/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { 
  Building2, 
  Wrench, 
  Search, 
  ShieldCheck, 
  MessageSquare, 
  Calendar, 
  DollarSign, 
  User as UserIcon, 
  Sparkles, 
  Clock, 
  Plus, 
  CheckCircle2, 
  FileText, 
  LogOut, 
  Send, 
  Star, 
  AlertTriangle, 
  MapPin, 
  Check, 
  TrendingUp, 
  Briefcase, 
  Image, 
  FileCheck, 
  BadgeAlert, 
  BookOpen, 
  Filter, 
  HelpCircle,
  Menu,
  ChevronRight,
  ThumbsUp,
  CreditCard,
  Grid,
  Download
} from "lucide-react";
import { 
  User, 
  BusinessProfile, 
  RepairProviderProfile, 
  RepairRequest, 
  Quotation, 
  Booking, 
  Message, 
  Review, 
  PaymentInvoice 
} from "./types";

export default function App() {
  // Current session parameters
  const [user, setUser] = useState<User | null>({
    id: "customer-1",
    email: "customer@gmail.com",
    fullName: "Alice Mwamba",
    role: "customer",
    isVerified: true,
    createdAt: new Date().toISOString()
  });

  // Switch role utilities for platform demonstration
  const [demoRole, setDemoRole] = useState<"guest" | "customer" | "owner" | "provider" | "admin">("customer");

  // Authentication/Sign-Up States
  const [authEmail, setAuthEmail] = useState("");
  const [authPassword, setAuthPassword] = useState("");
  const [authFullName, setAuthFullName] = useState("");
  const [authRole, setAuthRole] = useState<"customer" | "owner" | "provider" | "admin">("customer");
  const [authMode, setAuthMode] = useState<"login" | "register" | "forgot">("login");
  const [authError, setAuthError] = useState("");
  const [authSuccess, setAuthSuccess] = useState("");

  // Search & Filter state for global exploration
  const [searchQuery, setSearchQuery] = useState("");
  const [searchCategory, setSearchCategory] = useState("all");
  const [searchLocation, setSearchLocation] = useState("");

  // Master Data state retrieved from Express endpoints
  const [businesses, setBusinesses] = useState<BusinessProfile[]>([]);
  const [providers, setProviders] = useState<RepairProviderProfile[]>([]);
  const [repairRequests, setRepairRequests] = useState<RepairRequest[]>([]);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [messages, setMessages] = useState<Message[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [invoices, setInvoices] = useState<PaymentInvoice[]>([]);
  const [adminAnalytics, setAdminAnalytics] = useState<any>(null);
  const [ownerAnalytics, setOwnerAnalytics] = useState<any>(null);
  const [isMainDataLoading, setIsMainDataLoading] = useState(false);

  // Active View Tab State
  const [activeTab, setActiveTab] = useState<"marketplace" | "directory" | "customer-requests" | "owner-panel" | "provider-panel" | "admin-panel">("marketplace");

  // Modals & Dynamic UI state
  const [selectedBusiness, setSelectedBusiness] = useState<BusinessProfile | null>(null);
  const [selectedProvider, setSelectedProvider] = useState<RepairProviderProfile | null>(null);
  const [selectedRequest, setSelectedRequest] = useState<RepairRequest | null>(null);
  const [activeQuoteRequest, setActiveQuoteRequest] = useState<RepairRequest | null>(null);
  
  // Create review state
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewContent, setReviewContent] = useState("");
  const [reviewPhoto, setReviewPhoto] = useState("");

  // Create repair request state
  const [reqCategory, setReqCategory] = useState("Mobile Phone Repair");
  const [reqDescription, setReqDescription] = useState("");
  const [reqPhoto, setReqPhoto] = useState("");
  const [reqDate, setReqDate] = useState("");
  const [reqTime, setReqTime] = useState("");
  const [reqLocation, setReqLocation] = useState("");
  const [reqBudgetRange, setReqBudgetRange] = useState("$100 - $250");
  const [reqSuccessMsg, setReqSuccessMsg] = useState("");

  // Submit Quotation (as Provider) state
  const [quotePrice, setQuotePrice] = useState("");
  const [quoteDuration, setQuoteDuration] = useState("1 Day");
  const [quoteNotes, setQuoteNotes] = useState("");
  const [quoteSuccessMsg, setQuoteSuccessMsg] = useState("");

  // Active chat target state
  const [activeChatContactId, setActiveChatContactId] = useState<string | null>(null);
  const [activeChatContactName, setActiveChatContactName] = useState<string>("");
  const [typedMessage, setTypedMessage] = useState("");
  const [messagesThread, setMessagesThread] = useState<Message[]>([]);

  // AI Assistant Diagnose desk parameters
  const [aiSymptom, setAiSymptom] = useState("");
  const [aiDiagnosticResult, setAiDiagnosticResult] = useState<any>(null);
  const [aiLoading, setAiLoading] = useState(false);

  // AI Business Copy generator parameters
  const [aiKeywords, setAiKeywords] = useState("");
  const [aiKeywordsLoading, setAiKeywordsLoading] = useState(false);

  // Collapsible Developer Review Console state
  const [isDemoConsoleOpen, setIsDemoConsoleOpen] = useState(false);

  // Advertising purchase state
  const [adPurchaseTargetBizId, setAdPurchaseTargetBizId] = useState("");
  const [adSelectedPlan, setAdSelectedPlan] = useState<"premium" | "featured" | "sponsored">("premium");
  const [adPaymentMethod, setAdPaymentMethod] = useState<any>("Visa");
  const [adPurchaseSuccess, setAdPurchaseSuccess] = useState(false);

  // Review reply state
  const [replyReviewId, setReplyReviewId] = useState<string | null>(null);
  const [replyText, setReplyText] = useState("");

  // Initial trigger & data pulling
  useEffect(() => {
    fetchMainData();
  }, [user]);

  // Synchronize Demo角色 switches cleanly
  useEffect(() => {
    if (demoRole === "guest") {
      setUser(null);
      setActiveTab("marketplace");
    } else {
      const dbUsersMap = {
        customer: { id: "customer-1", email: "customer@gmail.com", fullName: "Alice Mwamba", role: "customer" as const, isVerified: true },
        owner: { id: "owner-1", email: "mary@techcentral.com", fullName: "Mary Vance", role: "owner" as const, isVerified: true },
        provider: { id: "provider-1", email: "john@copperrepair.com", fullName: "John Banda", role: "provider" as const, isVerified: true },
        admin: { id: "admin-1", email: "admin@senalink.com", fullName: "Platform Admin", role: "admin" as const, isVerified: true }
      };
      const found = dbUsersMap[demoRole];
      if (found) {
        setUser({ ...found, createdAt: new Date().toISOString() });
        // Auto-focus respective dashboard tabs to save space and guide the user
        if (demoRole === "customer") setActiveTab("customer-requests");
        if (demoRole === "owner") setActiveTab("owner-panel");
        if (demoRole === "provider") setActiveTab("provider-panel");
        if (demoRole === "admin") setActiveTab("admin-panel");
      }
    }
  }, [demoRole]);

  // Poll Chat thread if open for real-time sandbox feedback
  useEffect(() => {
    if (user && activeChatContactId) {
      const interval = setInterval(() => {
        fetchChatThread(activeChatContactId, activeChatContactName);
      }, 3500);
      return () => clearInterval(interval);
    }
  }, [user, activeChatContactId]);

  const fetchMainData = async () => {
    setIsMainDataLoading(true);
    try {
      // Businesses get
      const bizRes = await fetch(`/api/businesses?search=${searchQuery}&category=${searchCategory}&location=${searchLocation}`);
      if (bizRes.ok) {
        const data = await bizRes.json();
        setBusinesses(data);
      }

      // Providers get
      const provRes = await fetch(`/api/providers?search=${searchQuery}&category=${searchCategory}`);
      if (provRes.ok) {
        setProviders(await provRes.json());
      }

      // Reviews get
      const revRes = await fetch(`/api/reviews`);
      if (revRes.ok) {
        setReviews(await revRes.json());
      }

      if (user) {
        // Bookings get
        const bookRes = await fetch(`/api/bookings?userId=${user.id}&role=${user.role}`);
        if (bookRes.ok) {
          setBookings(await bookRes.json());
        }

        // Requests get
        const reqRes = await fetch(`/api/repair-requests?userId=${user.id}&role=${user.role}`);
        if (reqRes.ok) {
          setRepairRequests(await reqRes.json());
        }

        // Messages get
        const msgRes = await fetch(`/api/messages?userId=${user.id}`);
        if (msgRes.ok) {
          setMessages(await msgRes.json());
        }

        // Invoices get
        const invRes = await fetch(`/api/invoices?userId=${user.id}`);
        if (invRes.ok) {
          setInvoices(await invRes.json());
        }

        // Analytics fetching for owner/admin
        if (user.role === "admin") {
          const adminAnalyticRes = await fetch(`/api/analytics/admin`);
          if (adminAnalyticRes.ok) {
            setAdminAnalytics(await adminAnalyticRes.json());
          }
        }

        if (user.role === "owner") {
          // Identify their business ID first to fetch statistics
          const ownerBiz = businesses.find(b => b.ownerId === user.id) || businesses[0];
          if (ownerBiz) {
            const ownerAnalyticRes = await fetch(`/api/analytics/business/${ownerBiz.id}`);
            if (ownerAnalyticRes.ok) {
              setOwnerAnalytics(await ownerAnalyticRes.json());
            }
          }
        }
      }
    } catch (e) {
      console.warn("Endpoints loading error: Make sure live dev server is booted.", e);
    } finally {
      setIsMainDataLoading(false);
    }
  };

  const executeSearch = () => {
    fetchMainData();
  };

  // Auth operations
  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError("");
    setAuthSuccess("");

    if (authMode === "login") {
      try {
        const res = await fetch("/api/auth/login", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email: authEmail, password: authPassword })
        });
        const rdata = await res.json();
        if (!res.ok) {
          setAuthError(rdata.error || "Authentication failure.");
        } else {
          setUser(rdata.user);
          setDemoRole(rdata.user.role);
          setAuthEmail("");
          setAuthPassword("");
          setAuthSuccess("Successfully authorized!");
        }
      } catch (err) {
        setAuthError("Network failure connecting to Express container.");
      }
    } else if (authMode === "register") {
      try {
        const res = await fetch("/api/auth/register", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            email: authEmail,
            password: authPassword,
            fullName: authFullName,
            role: authRole
          })
        });
        const rdata = await res.json();
        if (!res.ok) {
          setAuthError(rdata.error || "Registration failure.");
        } else {
          setUser(rdata.user);
          setDemoRole(rdata.user.role);
          setAuthEmail("");
          setAuthPassword("");
          setAuthFullName("");
          setAuthSuccess("Registration completed. Automated dashboard initialized.");
        }
      } catch (err) {
        setAuthError("Could not submit user profile directory.");
      }
    } else {
      // Forgot password trigger
      try {
        await fetch("/api/auth/reset-password", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email: authEmail })
        });
        setAuthSuccess(`Sent secure restoration link to ${authEmail}`);
      } catch (e) {
        setAuthError("Error running password reset.");
      }
    }
  };

  // Diagnostic Assistant triggers
  const handleAiDiagnose = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!aiSymptom) return;
    setAiLoading(true);
    setAiDiagnosticResult(null);

    try {
      const res = await fetch("/api/ai/diagnose", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ problemDescription: aiSymptom })
      });
      if (res.ok) {
        const diagnosisData = await res.json();
        setAiDiagnosticResult(diagnosisData);
        // Prepopulate standard category for easy follow up booking requests
        if (diagnosisData.recommendedCategory) {
          setReqCategory(diagnosisData.recommendedCategory);
          setReqDescription(`[AI Assisted Diagnostic: ${diagnosisData.diagnosis}] User stated: "${aiSymptom}"`);
        }
      }
    } catch (e) {
      console.error(e);
    } finally {
      setAiLoading(false);
    }
  };

  // Generate marketing description via Gemini API
  const handleAiDraftCopy = async (targetBiz: BusinessProfile) => {
    setAiKeywordsLoading(true);
    try {
      const res = await fetch("/api/ai/draft-description", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: targetBiz.name,
          category: targetBiz.category,
          keywords: aiKeywords || "certified, professional, copperbelt standard diagnostics, prompt service"
        })
      });
      if (res.ok) {
        const body = await res.json();
        // Update state business and notify
        const revised = businesses.map(b => {
          if (b.id === targetBiz.id) {
            return { ...b, description: body.draft };
          }
          return b;
        });
        setBusinesses(revised);
        
        // Persist to server db
        await fetch("/api/businesses", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...targetBiz, description: body.draft })
        });

        alert("Business description drafted successfully via Gemini API and updated in directory!");
      }
    } catch (e) {
      console.error(e);
    } finally {
      setAiKeywordsLoading(false);
    }
  };

  // Submit repair request
  const submitRepairRequest = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      alert("Please login first to submit a repair request.");
      return;
    }
    setReqSuccessMsg("");

    try {
      const res = await fetch("/api/repair-requests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerId: user.id,
          customerName: user.fullName,
          serviceCategory: reqCategory,
          problemDescription: reqDescription,
          photos: reqPhoto ? [reqPhoto] : [],
          preferredDate: reqDate || new Date().toISOString().substring(0, 10),
          preferredTime: reqTime || "12:00 PM",
          location: reqLocation || "Lusaka, Zambia",
          budgetRange: reqBudgetRange
        })
      });

      if (res.ok) {
        setReqSuccessMsg("Repair request dispatched successfully! Local technicians have been notified. Check your Customer Dashboard for incoming bids and auto-quotes in 5 seconds!");
        setReqDescription("");
        setReqPhoto("");
        fetchMainData();
      }
    } catch (e) {
      console.error(e);
    }
  };

  // Submit Quote (as Provider)
  const submitProviderQuote = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !activeQuoteRequest) return;
    setQuoteSuccessMsg("");

    try {
      const res = await fetch(`/api/repair-requests/${activeQuoteRequest.id}/quotations`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          providerId: user.id,
          providerName: `${user.fullName} Pro Lab`,
          price: parseFloat(quotePrice),
          estimatedDuration: quoteDuration,
          notes: quoteNotes
        })
      });

      if (res.ok) {
        setQuoteSuccessMsg("Your service quote has been dispatched directly to the customer! Waiting for approval.");
        setQuotePrice("");
        setQuoteNotes("");
        fetchMainData();
      }
    } catch (e) {
      console.error(e);
    }
  };

  // Accept a quotation as customer
  const acceptProviderQuote = async (requestId: string, quotationId: string) => {
    try {
      const res = await fetch(`/api/repair-requests/${requestId}/accept`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ quotationId })
      });
      if (res.ok) {
        alert("Quotation accepted of the service provider! appointment booking is auto-scheduled and confirmed.");
        fetchMainData();
      }
    } catch (e) {
      console.error(e);
    }
  };

  // Message functions
  const fetchChatThread = async (contactId: string, contactName: string) => {
    if (!user) return;
    try {
      const res = await fetch(`/api/messages/thread?userId=${user.id}&contactId=${contactId}`);
      if (res.ok) {
        setMessagesThread(await res.json());
        setActiveChatContactId(contactId);
        setActiveChatContactName(contactName);
      }
    } catch (e) {
      console.error(e);
    }
  };

  const sendChatMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !activeChatContactId || !typedMessage.trim()) return;

    try {
      const res = await fetch("/api/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          senderId: user.id,
          senderName: user.fullName,
          receiverId: activeChatContactId,
          receiverName: activeChatContactName,
          content: typedMessage
        })
      });

      if (res.ok) {
        const newlyCreated = await res.json();
        setMessagesThread([...messagesThread, newlyCreated]);
        setTypedMessage("");
        
        // Refresh contacts inbox
        fetchMainData();
      }
    } catch (e) {
      console.error(e);
    }
  };

  // Submit brand review
  const submitReview = async (e: React.FormEvent, targetId: string, targetType: "business" | "provider") => {
    e.preventDefault();
    if (!user) {
      alert("Please login first to submit reviews.");
      return;
    }
    try {
      const endpoint = targetType === "business" 
        ? `/api/businesses/${targetId}/reviews`
        : `/api/providers/${targetId}/reviews`;

      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          authorId: user.id,
          authorName: user.fullName,
          rating: reviewRating,
          content: reviewContent,
          servicePhotos: reviewPhoto ? [reviewPhoto] : []
        })
      });

      if (res.ok) {
        alert("Review verified and published!");
        setReviewContent("");
        setReviewPhoto("");
        fetchMainData();
      }
    } catch (e) {
      console.error(e);
    }
  };

  // Submit reply to review (Business Owner or Admin)
  const submitReviewReply = async (reviewId: string) => {
    if (!user || !replyText.trim()) return;
    try {
      const res = await fetch(`/api/reviews/${reviewId}/reply`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          authorId: user.id,
          authorName: user.fullName,
          content: replyText
        })
      });
      if (res.ok) {
        setReplyText("");
        setReplyReviewId(null);
        alert("Reply posted successfully!");
        fetchMainData();
      }
    } catch (e) {
      console.error(e);
    }
  };

  // Report fake reviews
  const reportFakeReview = async (reviewId: string) => {
    const reason = prompt("Enter reason for reporting this content (e.g. offensive, spam, unrelated photo):");
    if (!reason) return;

    try {
      const res = await fetch(`/api/reviews/${reviewId}/report`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ reason })
      });
      if (res.ok) {
        alert("Review reported successfully. Our administration team is analyzing this item.");
        fetchMainData();
      }
    } catch (e) {
      console.error(e);
    }
  };

  // Export Analytics and Payment reports to Excel / CSV format
  const exportExcelReport = () => {
    const selectedBiz = businesses.find(b => b.id === adPurchaseTargetBizId) || businesses.find(b => b.ownerId === user?.id || b.ownerId === "owner-1") || businesses[0];
    const bizName = selectedBiz ? selectedBiz.name : "Senalink General Business Group";
    
    const rows: string[][] = [
      ["SENALINK BUSINESS EXECUTIVES REPORT", ""],
      ["", ""],
      ["REPORT DETAILS", ""],
      ["Document Type", "Analytics Metrics & Payment History Ledger"],
      ["Date Generated", new Date().toLocaleString()],
      ["Target Business Listing", bizName],
      ["Category Sector", selectedBiz ? selectedBiz.category : "Cairo Multi-Sector"],
      ["Physical Location", selectedBiz ? selectedBiz.physicalLocation : "Cairo Road, Lusaka, Zambia"],
      ["", ""],
      ["SECTION A: ANALYTICS PERFORMANCE KEY INDICATORS", ""],
      ["Performance Metric Item", "Measured Values / Counts", "Reference Context / Threshold"],
      ["Total Views (Listing Impressions)", ownerAnalytics ? String(ownerAnalytics.profileViews) : "1350", "Calculated unique impressions across user search queries"],
      ["Call-to-Action Clicks (WhatsApp & Leads)", ownerAnalytics ? String(ownerAnalytics.clicks) : "380", "Clicks to WhatsApp and details requests"],
      ["Customer Inquiries Registered", ownerAnalytics ? String(ownerAnalytics.leads) : "54", "Total repair quotation tenders automatically funneled"],
      ["Direct Campaign ROAS Ratio (Return on Ad)", ownerAnalytics?.adPerformance?.roas ? String(ownerAnalytics.adPerformance.roas) : "4.8x", "Ad campaign multiplier"],
      ["Click-Through CTR Percentage", ownerAnalytics?.adPerformance?.ctr ? String(ownerAnalytics.adPerformance.ctr) : "0.45%", "Conversion response rate of banner upgrades"],
      ["", ""],
      ["SECTION B: HISTORICAL PAYMENT AND SPONSORSHIP TRANSACTION INVOICES", ""],
      ["Invoice Reference ID", "Fulfillment Date Stamp", "Sponsorship Plan Selected", "Amount Paid (USD)", "Gateway Payment channel", "Status Tracker"]
    ];

    const ownerInvoices = invoices;
    if (ownerInvoices && ownerInvoices.length > 0) {
      ownerInvoices.forEach(inv => {
        rows.push([
          inv.id,
          new Date(inv.timestamp).toLocaleDateString() + " " + new Date(inv.timestamp).toLocaleTimeString(),
          inv.planType.toUpperCase() + " Plan Upgrade",
          `$${inv.amount}`,
          inv.paymentMethod,
          "PAID SECURE"
        ]);
      });
    } else {
      rows.push(["No transaction ledger invoice records logged in this active session.", "--", "--", "--", "--", "--"]);
    }

    rows.push(["", ""]);
    rows.push(["END OF EXCEL-COMPATIBLE LEDGER RECORDS", "Cairo Road Node Network Service", "", "", "", ""]);
    
    // Construct the CSV content with double-quoting for high compatibility with special characters and commas in business names
    const csvContent = "\uFEFF" + rows.map(row => 
      row.map(cell => {
        const escaped = String(cell ?? "").replace(/"/g, '""');
        return `"${escaped}"`;
      }).join(",")
    ).join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", `Senalink_Business_Report_${bizName.replace(/[^a-zA-Z0-9]/g, '_')}_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Purchase Ads package
  const buyAdvertisingPlan = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    if (!adPurchaseTargetBizId) {
      alert("Please configure a registered business to apply this upgrade.");
      return;
    }

    try {
      const res = await fetch("/api/advertising/purchase", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: user.id,
          userName: user.fullName,
          bizId: adPurchaseTargetBizId,
          planType: adSelectedPlan,
          paymentMethod: adPaymentMethod
        })
      });

      if (res.ok) {
        setAdPurchaseSuccess(true);
        fetchMainData();
      }
    } catch (e) {
      console.error(e);
    }
  };

  // Admin moderation decisions
  const handleAdminReviewResolution = async (reviewId: string, action: "approve" | "delete") => {
    try {
      const res = await fetch(`/api/admin/reviews/${reviewId}/resolve`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action })
      });
      if (res.ok) {
        alert(`Admin action: ${action} executed successfully on flagged review id: ${reviewId}`);
        fetchMainData();
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleAdminToggleVerification = async (bizId: string, currentStatus: boolean) => {
    try {
      const res = await fetch(`/api/admin/businesses/${bizId}/verify`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isVerified: !currentStatus })
      });
      if (res.ok) {
        alert("Security: Business physical badge verification toggled!");
        fetchMainData();
      }
    } catch (e) {
      console.error(e);
    }
  };

  const testChangeBookingStatus = async (bookingId: string, status: "approved" | "completed") => {
    try {
      const res = await fetch(`/api/bookings/${bookingId}/status`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status })
      });
      if (res.ok) {
        alert(`Appointment booking updated to ${status}.`);
        fetchMainData();
      }
    } catch (e) {
      console.error(e);
    }
  };


  // Quick categories & lists helpers
  const categoriesList = [
    { name: "Mobile Phone Repair", icon: "📱" },
    { name: "Computer Repair", icon: "💻" },
    { name: "Laptop Repair", icon: "🔌" },
    { name: "TV Repair", icon: "📺" },
    { name: "Plumbing", icon: "🚰" },
    { name: "Electrical Installation", icon: "⚡" },
    { name: "Appliance Repair", icon: "⚙️" },
    { name: "Generator Repair", icon: "🔋" },
    { name: "Air Conditioner Repair", icon: "❄️" },
    { name: "Car Mechanic Services", icon: "🚗" },
    { name: "Welding", icon: "⚒️" },
    { name: "Carpentry", icon: "🪵" },
    { name: "Furniture Repair", icon: "🪑" }
  ];

  return (
    <div className="min-h-screen bg-[#f8fafc] text-[#0f172a] font-sans flex flex-col antialiased">

      {/* CORE NAVBAR */}
      <nav id="navbar" className="navbar sticky top-0 h-16 bg-white border-b border-[#e2e8f0] flex items-center justify-between px-6 z-40 shadow-sm">
        <div className="flex items-center gap-8">
          <div 
            onClick={() => setActiveTab("marketplace")} 
            className="logo text-2xl font-extrabold text-[#4f46e5] cursor-pointer tracking-tight"
          >
            Sena<span className="text-[#0f172a]">Link</span>
          </div>
          
          {/* SEARCH DESK BAR */}
          <div className="hidden md:flex items-center bg-[#f1f5f9] rounded-lg border border-[#e2e8f0] px-3 py-1.5 w-[380px] hover:border-indigo-400 transition">
            <Search className="w-4 h-4 text-[#64748b] mr-2" />
            <input 
              type="text" 
              placeholder="Search services, businesses, locations..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && executeSearch()}
              className="bg-transparent border-none outline-none text-xs w-full text-[#0f172a]"
            />
            {searchQuery && (
              <button onClick={() => { setSearchQuery(""); fetchMainData(); }} className="text-gray-400 font-bold hover:text-gray-600 text-xs px-1">×</button>
            )}
          </div>
        </div>

        {/* NAVIGATION MENUS / USER STATUS */}
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setActiveTab("marketplace")} 
            className={`text-xs font-semibold px-2 py-1 transition ${activeTab === "marketplace" ? "text-[#4f46e5]" : "text-[#64748b] hover:text-[#0f172a]"}`}
          >
            Marketplace
          </button>
          <button 
            onClick={() => setActiveTab("directory")} 
            className={`text-xs font-semibold px-2 py-1 transition ${activeTab === "directory" ? "text-[#4f46e5]" : "text-[#64748b] hover:text-[#0f172a]"}`}
          >
            Directory
          </button>

          {user ? (
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-ping"></span>
              <div className="text-right hidden sm:block">
                <p className="text-xs font-bold leading-none">{user.fullName}</p>
                <span className="text-[9px] uppercase tracking-wider text-indigo-600 font-bold">{user.role} Account</span>
              </div>
              
              {/* Dynamic Dashboard Quick Navigate Button */}
              {user.role === "customer" && (
                <button 
                  onClick={() => setActiveTab("customer-requests")}
                  className="bg-indigo-50 text-indigo-600 border border-indigo-200 hover:bg-indigo-100 font-bold text-xs py-1.5 px-3 rounded-lg flex items-center gap-1.5"
                >
                  <Wrench className="w-3.5 h-3.5" /> Customer Hub
                </button>
              )}
              {user.role === "owner" && (
                <button 
                  onClick={() => setActiveTab("owner-panel")}
                  className="bg-purple-50 text-purple-600 border border-purple-200 hover:bg-purple-100 font-bold text-xs py-1.5 px-3 rounded-lg flex items-center gap-1.5"
                >
                  <Building2 className="w-3.5 h-3.5" /> Owner Studio
                </button>
              )}
              {user.role === "provider" && (
                <button 
                  onClick={() => setActiveTab("provider-panel")}
                  className="bg-emerald-50 text-emerald-600 border border-emerald-200 hover:bg-emerald-100 font-bold text-xs py-1.5 px-3 rounded-lg flex items-center gap-1.5"
                >
                  <Wrench className="w-3.5 h-3.5" /> Pro Workspace
                </button>
              )}
              {user.role === "admin" && (
                <button 
                  onClick={() => setActiveTab("admin-panel")}
                  className="bg-amber-50 text-amber-700 border border-amber-200 hover:bg-amber-100 font-bold text-xs py-1.5 px-3 rounded-lg flex items-center gap-1.5"
                >
                  <ShieldCheck className="w-3.5 h-3.5" /> Command Center
                </button>
              )}
              
              <button 
                onClick={() => { setUser(null); setDemoRole("guest"); }}
                title="Sign Out" 
                className="bg-rose-50 hover:bg-rose-100 text-rose-600 p-1.5 rounded-lg border border-rose-200 transition"
              >
                <LogOut className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : (
            <button 
              onClick={() => { setAuthMode("login"); setDemoRole("guest"); }}
              className="bg-[#4f46e5] text-white hover:bg-indigo-700 font-bold text-xs py-2 px-4 rounded-lg transition"
            >
              Sign In
            </button>
          )}
        </div>
      </nav>

      {/* DETAILED ADVERTISING COMPILATION BAR (Premium Promo placement) */}
      <div className="bg-indigo-50 border-y border-indigo-100 py-2.5 px-6 shrink-0 text-center text-xs flex flex-wrap justify-between items-center gap-3">
        <div className="flex items-center gap-2 text-indigo-900 font-medium">
          <span className="bg-indigo-600 text-white font-extrabold text-[9px] px-2 py-0.5 rounded-full uppercase tracking-wider">PROMO BANNER</span>
          <span>Reach 50k+ local monthly buyers. Sponsor your repair trade or business listing today!</span>
        </div>
        <div className="flex gap-2">
          {user?.role === "owner" ? (
            <button 
              onClick={() => { setActiveTab("owner-panel"); setAdPurchaseSuccess(false); }}
              className="text-xs font-bold text-indigo-700 hover:underline"
            >
              Configure Banner Spot &rarr;
            </button>
          ) : (
            <span className="text-indigo-500 font-bold italic">Packages start $49.99/mo</span>
          )}
        </div>
      </div>

      <div className="flex-1 flex overflow-hidden">
        
        {/* SIDEBAR NAVIGATION CONTROLS */}
        <aside className="sidebar w-60 bg-white border-r border-[#e2e8f0] p-5 hidden md:flex flex-col justify-between shrink-0 overflow-y-auto">
          <div className="space-y-6">
            <div>
              <h3 className="text-[10px] text-slate-500 uppercase tracking-widest font-bold mb-3">Consumer Desk</h3>
              <div className="space-y-1">
                <button 
                  onClick={() => setActiveTab("marketplace")}
                  className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-xs font-semibold text-left transition ${activeTab === "marketplace" ? "bg-[#f1f5f9] text-[#4f46e5]" : "text-slate-600 hover:bg-[#f8fafc]"}`}
                >
                  <Wrench className="w-4 h-4 text-slate-500" />
                  <span>Repair Marketplace</span>
                </button>
                <button 
                  onClick={() => setActiveTab("directory")}
                  className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-xs font-semibold text-left transition ${activeTab === "directory" ? "bg-[#f1f5f9] text-[#4f46e5]" : "text-slate-600 hover:bg-[#f8fafc]"}`}
                >
                  <Building2 className="w-4 h-4 text-slate-500" />
                  <span>Business Directory</span>
                </button>
                {user?.role === "customer" && (
                  <button 
                    onClick={() => setActiveTab("customer-requests")}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-semibold text-left transition ${activeTab === "customer-requests" ? "bg-[#f1f5f9] text-[#4f46e5]" : "text-slate-600 hover:bg-[#f8fafc]"}`}
                  >
                    <span className="flex items-center gap-3">
                      <Calendar className="w-4 h-4 text-slate-500" />
                      <span>My Quotes & Bookings</span>
                    </span>
                    {repairRequests.length > 0 && (
                      <span className="bg-amber-500 text-white text-[9px] px-1.5 py-0.5 rounded-full font-extrabold">{repairRequests.length}</span>
                    )}
                  </button>
                )}
              </div>
            </div>

            <div>
              <h3 className="text-[10px] text-slate-500 uppercase tracking-widest font-bold mb-3">Operations Portals</h3>
              <div className="space-y-1">
                
                {/* Simulated profiles to allow testing */}
                <button 
                  onClick={() => {
                    setDemoRole("owner");
                    setActiveTab("owner-panel");
                  }}
                  className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-xs font-semibold text-left transition ${activeTab === "owner-panel" ? "bg-purple-50 text-purple-700" : "text-slate-600 hover:bg-[#f8fafc]"}`}
                >
                  <Building2 className="w-4 h-4 text-purple-400" />
                  <span>Business Dashboard</span>
                </button>
                
                <button 
                  onClick={() => {
                    setDemoRole("provider");
                    setActiveTab("provider-panel");
                  }}
                  className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-xs font-semibold text-left transition ${activeTab === "provider-panel" ? "bg-emerald-50 text-emerald-700" : "text-slate-600 hover:bg-[#f8fafc]"}`}
                >
                  <Wrench className="w-4 h-4 text-emerald-400" />
                  <span>Technician Panel</span>
                </button>

                <button 
                  onClick={() => {
                    setDemoRole("admin");
                    setActiveTab("admin-panel");
                  }}
                  className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-xs font-semibold text-left transition ${activeTab === "admin-panel" ? "bg-amber-50 text-amber-700" : "text-slate-600 hover:bg-[#f8fafc]"}`}
                >
                  <ShieldCheck className="w-4 h-4 text-amber-500" />
                  <span>Platform Admin</span>
                </button>
              </div>
            </div>

            <div>
              <h3 className="text-[10px] text-slate-500 uppercase tracking-widest font-bold mb-3">Categories Grid</h3>
              <div className="space-y-1 max-h-48 overflow-y-auto pr-1">
                <button 
                  onClick={() => { setSearchCategory("all"); fetchMainData(); }}
                  className={`w-full text-left text-xs px-2.5 py-1.5 rounded transition ${searchCategory === "all" ? "bg-blue-50 text-blue-700 font-bold" : "text-gray-600 hover:bg-gray-50"}`}
                >
                  ⭐ All Categories
                </button>
                {categoriesList.map((cat, i) => (
                  <button 
                    key={i}
                    onClick={() => { setSearchCategory(cat.name); fetchMainData(); }}
                    className={`w-full text-left text-xs px-2.5 py-1.5 rounded transition flex items-center gap-1.5 ${searchCategory === cat.name ? "bg-[#f1f5f9] text-[#4f46e5] font-bold" : "text-gray-600 hover:bg-gray-50"}`}
                  >
                    <span>{cat.icon}</span>
                    <span className="truncate">{cat.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Quick Stats sidebar snippet */}
            {adminAnalytics && (
              <div className="bg-slate-50 rounded-xl p-3 border border-slate-200">
                <p className="text-[10px] uppercase font-bold text-slate-500 mb-1">Global Revenue</p>
                <p className="text-base font-extrabold text-[#0f172a]">${adminAnalytics.totalRevenue}</p>
                <div className="text-[9px] text-[#10b981] font-semibold mt-1">↑ Active Ads: {adminAnalytics.activeAds}</div>
              </div>
            )}
          </div>

          <div className="border-t border-[#e2e8f0] pt-4 text-[10px] text-slate-400 space-y-1">
            <p className="font-semibold">Senalink Platform v2.4</p>
            <p>Certified Professional Leads</p>
            <p className="italic">Zambian Tech Sandbox</p>
          </div>
        </aside>

        {/* REVOLVING PORTLETS */}
        <main className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6">

          {/* GUEST AUTHENTICATION CARD OVERLAY (Optional Trigger) */}
          {demoRole === "guest" && (
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex flex-col md:flex-row justify-between items-center gap-3">
              <div className="flex items-center gap-3">
                <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0" />
                <div>
                  <p className="text-xs font-bold text-amber-900">Browsing as a Visitor (Guest Mode)</p>
                  <p className="text-[11px] text-amber-700">You can transition with single clicks using the Sandbox bar, or set up a custom profile account below:</p>
                </div>
              </div>
              <div className="flex gap-2">
                <button 
                  onClick={() => { setAuthMode("register"); setActiveTab("marketplace"); }}
                  className="bg-amber-600 hover:bg-amber-700 text-white font-bold text-[11px] px-3 py-1.5 rounded"
                >
                  Register Profile
                </button>
                <button 
                  onClick={() => setDemoRole("customer")}
                  className="bg-white hover:bg-amber-100 text-amber-900 border border-amber-300 font-bold text-[11px] px-3 py-1.5 rounded"
                >
                  Auto-Login as Customer
                </button>
              </div>
            </div>
          )}

          {/* TAB AREA 1: REPAIR MARKETPLACE DESK */}
          {activeTab === "marketplace" && (
            <div className="space-y-6">
              
              {/* BRANDED HERO BANNER WITH THEME MATCHING */}
              <div className="hero-banner bg-gradient-to-br from-[#4f46e5] to-[#7c3aed] rounded-2xl p-6 md:p-8 text-white flex flex-col md:flex-row justify-between items-start md:items-center gap-6 relative overflow-hidden shadow-md">
                <div className="absolute right-0 bottom-0 opacity-10 transform translate-x-12 translate-y-12">
                  <Wrench className="w-80 h-80" />
                </div>
                
                <div className="space-y-3 z-10 max-w-xl">
                  <span className="bg-indigo-500/30 text-indigo-100 font-extrabold text-[10px] px-2.5 py-1 rounded-full uppercase tracking-wider">
                    Sleek Service Blueprint
                  </span>
                  <h1 className="text-2xl md:text-3xl font-extrabold leading-tight tracking-tight">
                    Trusted Professional Repairs
                  </h1>
                  <p className="text-xs md:text-sm text-indigo-100 font-medium">
                    Connect with vetted technicians, request local structural quotations, and experience real-time certified servicing safely.
                  </p>
                  <div className="flex items-center gap-6 pt-1 text-xs">
                    <span className="flex items-center gap-1"><ShieldCheck className="w-4 h-4 text-emerald-400" /> Verified Badging</span>
                    <span className="flex items-center gap-1"><Clock className="w-4 h-4 text-yellow-400" /> Emergency Dispatch</span>
                  </div>
                </div>

                <div className="flex flex-col gap-2 z-10 shrink-0 w-full sm:w-auto">
                  <button 
                    onClick={() => {
                      if (!user) {
                        alert("Please login as a Customer or use Simulator to post quotes!");
                        return;
                      }
                      setActiveTab("customer-requests");
                    }} 
                    className="btn-white bg-white text-[#4f46e5] hover:bg-indigo-50 transition w-full sm:w-auto px-5 py-2.5 rounded-lg font-bold text-xs shadow"
                  >
                    Post Repair Request
                  </button>
                  <button 
                    onClick={() => {
                      setDemoRole("owner");
                      setActiveTab("owner-panel");
                    }} 
                    className="bg-indigo-600/40 border border-indigo-400/50 hover:bg-indigo-600/60 transition w-full sm:w-auto text-white px-5 py-2.5 rounded-lg font-bold text-xs"
                  >
                    Advertise Your Business
                  </button>
                </div>
              </div>

              {/* SEARCH FILTERS DESK FOR EXPLORATION */}
              <div className="bg-white rounded-xl p-4 border border-[#e2e8f0] flex flex-wrap gap-4 items-center justify-between shadow-sm">
                <div className="flex items-center gap-2">
                  <Filter className="w-4 h-4 text-[#64748b]" />
                  <span className="text-xs font-extrabold text-[#0f172a] uppercase tracking-wider">Explore Filter Box:</span>
                </div>
                
                <div className="flex flex-wrap gap-2.5 flex-1 items-center justify-end">
                  <select 
                    className="bg-[#f1f5f9] border border-[#e2e8f0] text-xs font-semibold rounded-lg px-3 py-1.5 text-[#0f172a] outline-none hover:border-indigo-400 transition"
                    value={searchCategory}
                    onChange={(e) => {
                      setSearchCategory(e.target.value);
                    }}
                  >
                    <option value="all">📁 All Trade Categories</option>
                    {categoriesList.map((cat, idx) => (
                      <option key={idx} value={cat.name}>{cat.name}</option>
                    ))}
                  </select>

                  <input 
                    type="text" 
                    placeholder="📍 Enter physical neighborhood/city (e.g. Lusaka)" 
                    className="bg-[#f1f5f9] border border-[#e2e8f0] text-xs font-semibold rounded-lg px-3 py-1.5 w-48 text-[#0f172a] outline-none"
                    value={searchLocation}
                    onChange={(e) => setSearchLocation(e.target.value)}
                  />

                  <button 
                    onClick={executeSearch}
                    className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs px-4 py-1.5 rounded-lg transition"
                  >
                    Refresh Search
                  </button>
                </div>
              </div>

              {/* GEMINI INTELLIGENT AI DIAGNOSTIC DESK */}
              <div className="bg-gradient-to-r from-slate-900 to-indigo-950 text-white rounded-2xl p-5 md:p-6 border border-indigo-800 shadow-xl space-y-4">
                <div className="flex items-center gap-2">
                  <div className="bg-indigo-600 p-1.5 rounded-lg">
                    <Sparkles className="w-5 h-5 text-amber-300 animate-pulse" />
                  </div>
                  <div>
                    <h2 className="text-sm font-extrabold uppercase tracking-widest text-[#7c3aed]">Senalink Copilot Desk</h2>
                    <p className="text-xs text-slate-300">Stuck or don't know what repair industry applies? Input your symptom description here for real Gemini analysis & safety guidelines.</p>
                  </div>
                </div>

                <form onSubmit={handleAiDiagnose} className="flex gap-2">
                  <input 
                    type="text" 
                    placeholder="Example: My microwave smells like burning rubber and sparks whenever I try heating soup..."
                    className="bg-slate-800 border border-indigo-900 rounded-lg px-3 py-2 text-xs text-indigo-100 flex-1 placeholder-slate-400 focus:outline-none focus:border-indigo-400"
                    value={aiSymptom}
                    onChange={(e) => setAiSymptom(e.target.value)}
                  />
                  <button 
                    type="submit" 
                    disabled={aiLoading}
                    className="bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-700 text-white font-bold text-xs px-5 py-2 rounded-lg transition flex items-center gap-1.5"
                  >
                    {aiLoading ? "Analyzing..." : "Analyze with AI"} 
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </form>

                {aiDiagnosticResult && (
                  <div className="bg-slate-850/80 border border-indigo-900 rounded-xl p-4 space-y-3 animate-fadeIn text-xs">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-indigo-900 pb-2">
                      <div className="flex items-center gap-2">
                        <span className="text-yellow-400 text-lg">💡</span>
                        <span className="font-bold">AI Structural Diagnosis:</span>
                      </div>
                      <div className="flex gap-1.5">
                        <span className="bg-purple-900/40 text-purple-200 border border-purple-800 px-2 py-0.5 rounded text-[10px] font-bold">
                          Trade Category: {aiDiagnosticResult.recommendedCategory}
                        </span>
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${aiDiagnosticResult.estimatedUrgency === 'High' ? 'bg-red-900/40 text-red-200 border border-red-800' : 'bg-slate-700 text-slate-100'}`}>
                          Urgency Level: {aiDiagnosticResult.estimatedUrgency}
                        </span>
                      </div>
                    </div>

                    <p className="text-slate-200 text-[11px] leading-relaxed">{aiDiagnosticResult.diagnosis}</p>

                    {aiDiagnosticResult.emergencyWarning && (
                      <div className="bg-red-950/40 border border-red-900 text-red-200 rounded-lg p-2.5 flex items-start gap-2">
                        <AlertTriangle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                        <span className="text-[10px]"><strong>EMERGENCY HAZARD WARNING WARNING:</strong> Potential immediate shock risk, burning smell or structural pipeline water flood detected. Proceed with serious caution!</span>
                      </div>
                    )}

                    <div className="space-y-1.5">
                      <p className="text-[10px] text-indigo-300 font-extrabold uppercase tracking-wide">First-Action Safety Steps To Do Right Now:</p>
                      <ul className="list-decimal list-inside space-y-1 text-slate-300 text-[11px]">
                        {aiDiagnosticResult.diagnosticSteps?.map((step: string, sIdx: number) => (
                          <li key={sIdx}>{step}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-2 flex justify-between items-center text-[11px] text-indigo-300 bg-indigo-950/20 px-2 py-1 rounded">
                      <span>Wish to convert this AI diagnosis into quotes instantly?</span>
                      <button 
                        onClick={() => {
                          if (!user) {
                            alert("Login first to dispatch your repair request.");
                            return;
                          }
                          setActiveTab("customer-requests");
                        }}
                        className="bg-indigo-600 text-white hover:bg-indigo-500 font-bold px-2 py-1 rounded transition"
                      >
                        Copy to Request Desk
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* THREE SECTIONS DISPLAY: SPONSORED, FEATURED AND POPULAR SERVICES */}
              <div className="space-y-6">
                <div>
                  <h2 className="text-base font-extrabold text-[#0f172a] flex items-center gap-2 mb-1.5">
                    <span className="bg-amber-100 text-amber-800 font-semibold text-[10px] rounded px-2 py-0.5">SPONSORED SPOTLIGHT</span>
                    <span>Premium Advertised Service Laboratories</span>
                  </h2>
                  <p className="text-xs text-[#64748b] mb-4">Higher ranking businesses offering guaranteed structural diagnostic services.</p>
                  
                  {isMainDataLoading ? (
                    <SponsoredSpotlightSkeleton />
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {businesses.filter(b => b.advertisingPlan === "sponsored" || b.advertisingPlan === "featured").map((biz, idx) => (
                        <div key={idx} className="card bg-white rounded-xl border border-[#e2e8f0] p-4 flex gap-4 transition hover:shadow-md">
                          <img 
                            src={biz.logo} 
                            alt={biz.name}
                            className="w-16 h-16 rounded-lg object-cover bg-slate-100 shrink-0 border border-slate-200" 
                          />
                          <div className="flex-1 space-y-1">
                            <div className="flex items-center gap-1.5">
                              <h4 className="font-bold text-sm text-slate-900">{biz.name}</h4>
                              {biz.isVerified && (
                                <span className="verified-badge bg-[#dcfce7] text-[#166534] text-[9px] px-1.5 py-0.5 rounded uppercase font-bold">Verified badge</span>
                              )}
                              <span className="bg-yellow-100 text-yellow-800 font-extrabold text-[8px] px-1.5 py-0.5 rounded tracking-wide uppercase">Ad Sponsor</span>
                            </div>
                            
                            <div className="card-meta text-[11px] text-slate-500 flex items-center gap-3">
                              <span className="flex items-center gap-1 text-amber-500 font-semibold">★ {biz.ratingScore} ({biz.reviewsCount} reviews)</span>
                              <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {biz.physicalLocation}</span>
                            </div>

                            <p className="card-desc text-[11px] text-slate-600 line-clamp-2 leading-relaxed">{biz.description}</p>
                            
                            <div className="pt-2 flex items-center gap-2">
                              <button 
                                onClick={() => setSelectedBusiness(biz)}
                                className="text-[10px] font-bold text-[#4f46e5] hover:underline"
                              >
                                Explore Studio Details &rarr;
                              </button>
                              <a 
                                href={`https://wa.me/${biz.whatsappNumber}`} 
                                target="_blank" 
                                rel="noreferrer"
                                className="bg-emerald-50 text-emerald-600 hover:bg-emerald-100 text-[9px] px-2 py-1 rounded font-bold uppercase transition"
                              >
                                💬 WhatsApp
                              </a>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* INDEPENDENT LOCAL REPAIR WORKERS / PROVIDERS */}
                <div>
                  <h2 className="text-base font-extrabold text-[#0f172a] mb-1">
                    Verified Professional Repair Technicians
                  </h2>
                  <p className="text-xs text-[#64748b] mb-4">Direct freelance mechanics, plumbers, computer micro-solderers, and electricians.</p>

                  {isMainDataLoading ? (
                    <TechniciansSkeleton />
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                      {providers.map((prov, i) => (
                        <div key={i} className="bg-white rounded-xl border border-[#e2e8f0] p-4 flex flex-col justify-between transition hover:shadow bg-gradient-to-b from-white to-slate-50 space-y-3">
                          <div className="space-y-2">
                            <div className="flex justify-between items-start">
                              <div>
                                <h3 className="font-bold text-xs text-slate-900">{prov.businessName}</h3>
                                <p className="text-[10px] font-medium text-[#4f46e5]">{prov.serviceCategory}</p>
                              </div>
                              <span className={`text-[9px] uppercase tracking-wide px-2 py-0.5 rounded font-extrabold ${prov.availabilityStatus === 'available' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'}`}>
                                {prov.availabilityStatus}
                              </span>
                            </div>

                            <div className="border-t border-dashed border-[#e2e8f0] pt-2 space-y-1 text-[11px]">
                              <p className="text-slate-600"><strong>Experience:</strong> {prov.experienceLevel}</p>
                              <p className="text-slate-600 truncate"><strong>Areas:</strong> {prov.areasServed.join(", ")}</p>
                              
                              {prov.emergencyService && (
                                <div className="inline-flex items-center gap-1 text-red-600 font-extrabold text-[9px] uppercase tracking-wider bg-red-50 px-1.5 py-0.5 rounded mt-1 text-center">
                                  <Clock className="w-3 h-3" /> 24/7 Dispatch
                                </div>
                              )}
                            </div>
                          </div>

                          <div className="pt-2 flex gap-1.5">
                            <button 
                              onClick={() => {
                                setSelectedProvider(prov);
                                setActiveQuoteRequest(null);
                              }}
                              className="bg-[#4f46e5] hover:bg-indigo-700 text-white font-bold text-[10px] px-2.5 py-1.5 rounded-lg flex-1 text-center transition"
                            >
                              Work Profile
                            </button>
                            
                            <button 
                              onClick={() => {
                                // Open simulated direct chat with provider
                                setActiveChatContactId(prov.providerId);
                                setActiveChatContactName(prov.businessName);
                                alert(`Simulated thread configured with ${prov.businessName}. Scroll down to the instant messaging widget to speak directly with John or other dispatch experts!`);
                              }}
                              className="bg-white hover:bg-slate-50 border border-slate-300 text-slate-700 font-bold text-[10px] px-2 py-1 rounded-lg transition"
                            >
                              💬
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* HISTORIC VERIFIED TESTIMONIALS */}
                <div className="bg-slate-100/60 p-5 rounded-2xl border border-slate-200">
                  <div className="flex justify-between items-center mb-4">
                    <div>
                      <h4 className="text-sm font-extrabold text-slate-900 uppercase tracking-wide">Client Testimonials</h4>
                      <p className="text-[11px] text-slate-500">100% verified repair completions verified on Cairo road and Lusaka suburbs.</p>
                    </div>
                    <span className="text-xs font-bold text-[#4f46e5]">⭐ 4.9 Global Avg Rating</span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {reviews.slice(0, 2).map((rev, idx) => (
                      <div key={idx} className="bg-white p-4 rounded-xl border border-slate-200 space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="font-bold text-xs text-slate-800">{rev.authorName}</span>
                          <span className="text-yellow-500 font-bold text-xs">{"★".repeat(rev.rating)}</span>
                        </div>
                        <p className="text-[11px] text-slate-600 italic">"{rev.content}"</p>
                      </div>
                    ))}
                  </div>
                </div>

              </div>

            </div>
          )}

          {/* TAB AREA 2: BUSINESS DIRECTORY (Bento Grid view) */}
          {activeTab === "directory" && (
            <div className="space-y-6">
              
              <div className="flex justify-between items-center bg-white p-4 rounded-xl border border-slate-200">
                <div>
                  <h1 className="text-lg font-extrabold text-slate-900 tracking-tight">Active Business Directory</h1>
                  <p className="text-xs text-slate-500">Explore premium mechanics, electrical installation firms, and plumbing corporations.</p>
                </div>
                <div className="text-xs font-semibold text-indigo-600 bg-indigo-50 border border-indigo-200 px-3 py-1.5 rounded-lg">
                  Total Active Listings: {businesses.length} Found
                </div>
              </div>

              {isMainDataLoading ? (
                <BusinessDirectorySkeleton />
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {businesses.map((biz, idx) => {
                    return (
                      <div id={`biz-card-${biz.id}`} key={idx} className="bg-white border border-[#e2e8f0] rounded-xl overflow-hidden flex flex-col justify-between shadow-sm hover:shadow transition">
                        
                        {/* Cover Header */}
                        <div className="h-28 relative">
                          <img 
                            src={biz.coverImage} 
                            alt="cover" 
                            className="w-full h-full object-cover" 
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                          <span className="absolute top-2 right-2 bg-indigo-600 text-white font-extrabold text-[8px] px-2 py-0.5 rounded-full uppercase">
                            {biz.category}
                          </span>
                        </div>

                        {/* Content block */}
                        <div className="p-4 flex-1 space-y-3">
                          <div className="flex items-center gap-3">
                            <img 
                              src={biz.logo} 
                              alt="logo" 
                              className="w-10 h-10 rounded-full border-2 border-white -mt-8 relative z-10 bg-slate-100 object-cover shadow" 
                            />
                            <div>
                              <span className="text-[9px] uppercase font-bold tracking-widest text-[#64748b]">Registered Owner Profile</span>
                              <div className="flex items-center gap-1.5">
                                <h3 className="font-bold text-sm text-slate-900">{biz.name}</h3>
                                {biz.isVerified && (
                                  <span className="verified-badge">Verified badge</span>
                                )}
                              </div>
                            </div>
                          </div>

                          <p className="text-[11px] text-slate-600 line-clamp-3 leading-relaxed">{biz.description}</p>

                          <div className="border-t border-slate-100 pt-2 grid grid-cols-2 gap-2 text-[10px] text-slate-500">
                            <div>📍 <strong>Address:</strong> {biz.physicalLocation}</div>
                            <div>🕒 <strong>Hours:</strong> {biz.businessHours["Monday - Friday"] || "8:30 AM - 5:00 PM"}</div>
                            <div>📞 <strong>Phone:</strong> {biz.contactNumber}</div>
                            <div>🌐 <strong>Web:</strong> <span className="text-[#4f46e5] underline">{biz.websiteUrl || "No configured URL"}</span></div>
                          </div>
                        </div>

                        {/* Interactive Footer buttons */}
                        <div className="bg-slate-200/50 p-3 flex gap-2 justify-between items-center border-t border-[#e2e8f0]">
                          <div className="flex items-center gap-1">
                            <span className="text-amber-500 text-xs">★</span>
                            <span className="text-[11px] text-slate-700 font-bold">{biz.ratingScore} ({biz.reviewsCount} reviews)</span>
                          </div>

                          <div className="flex gap-1.5">
                            <button 
                              onClick={() => setSelectedBusiness(biz)}
                              className="bg-white hover:bg-slate-50 text-slate-705 border border-slate-300 font-bold text-[10px] px-2.5 py-1.5 rounded transition"
                            >
                              Write Review & Gallery
                            </button>
                            <a 
                              href={`https://wa.me/${biz.whatsappNumber}`}
                              target="_blank"
                              rel="noreferrer"
                              className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-[10px] px-3 py-1.5 rounded flex items-center gap-1 transition"
                            >
                              💬 Send WhatsApp
                            </a>
                          </div>
                        </div>

                      </div>
                    );
                  })}
                </div>
              )}

            </div>
          )}

          {/* TAB AREA 3: CUSTOMER REQUESTS & BOOKINGS */}
          {activeTab === "customer-requests" && (
            <div className="space-y-6">
              
              <div className="flex flex-col lg:flex-row justify-between gap-6">

                {/* Dispatch/Create new request sector */}
                <div className="bg-white rounded-2xl p-5 border border-slate-200 flex-1 space-y-4">
                  <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
                    <Plus className="w-5 h-5 text-[#4f46e5]" />
                    <div>
                      <h2 className="text-sm font-extrabold text-slate-900 uppercase tracking-wide">Create New Repair Request</h2>
                      <p className="text-[10px] text-slate-500 text-slate-400">Your requirement is instantly dispatched to relevant trade service providers.</p>
                    </div>
                  </div>

                  {reqSuccessMsg && (
                    <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-lg p-3 text-xs font-semibold">
                      {reqSuccessMsg}
                    </div>
                  )}

                  <form onSubmit={submitRepairRequest} className="space-y-3.5 text-xs">
                    <div>
                      <label className="block text-[10px] font-bold uppercase text-slate-600 mb-1">Select Repair Trade Category</label>
                      <select 
                        value={reqCategory}
                        onChange={(e) => setReqCategory(e.target.value)}
                        className="bg-slate-50 border border-slate-300 rounded-lg w-full px-3 py-2 outline-none font-semibold"
                      >
                        {categoriesList.map((cat, i) => (
                          <option key={i} value={cat.name}>{cat.name}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold uppercase text-slate-600 mb-1">Describe Symptoms / Problems</label>
                      <textarea 
                        required
                        placeholder="Detail the issue. E.g. Motherboard burnt line, water drip under the copper valve, error output..."
                        value={reqDescription}
                        onChange={(e) => setReqDescription(e.target.value)}
                        className="bg-slate-50 border border-slate-300 rounded-lg w-full px-3 py-2 h-20 outline-none"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[10px] font-bold uppercase text-slate-600 mb-1">Preferred Date</label>
                        <input 
                          type="date"
                          value={reqDate}
                          onChange={(e) => setReqDate(e.target.value)}
                          className="bg-slate-50 border border-slate-300 rounded-lg w-full px-3 py-2 outline-none font-semibold"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold uppercase text-slate-600 mb-1">Preferred Time Segment</label>
                        <input 
                          type="text"
                          placeholder="e.g. 10:30 AM"
                          value={reqTime}
                          onChange={(e) => setReqTime(e.target.value)}
                          className="bg-slate-50 border border-slate-300 rounded-lg w-full px-3 py-2 outline-none font-semibold"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[10px] font-bold uppercase text-slate-600 mb-1">Upload Photo URL (Optional)</label>
                        <input 
                          type="text" 
                          placeholder="Paste image link..."
                          value={reqPhoto}
                          onChange={(e) => setReqPhoto(e.target.value)}
                          className="bg-slate-50 border border-slate-300 rounded-lg w-full px-3 py-2 outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold uppercase text-slate-600 mb-1">Target Budget Limit</label>
                        <input 
                          type="text" 
                          placeholder="e.g. $100 - $250"
                          value={reqBudgetRange}
                          onChange={(e) => setReqBudgetRange(e.target.value)}
                          className="bg-slate-50 border border-slate-300 rounded-lg w-full px-3 py-2 outline-none font-semibold"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold uppercase text-slate-600 mb-1">Physical Location Address</label>
                      <input 
                        type="text" 
                        required
                        placeholder="Flat no, Street, Lusaka/Chilanga"
                        value={reqLocation}
                        onChange={(e) => setReqLocation(e.target.value)}
                        className="bg-slate-50 border border-slate-300 rounded-lg w-full px-3 py-2 outline-none"
                      />
                    </div>

                    <button 
                      type="submit"
                      className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold w-full py-2.5 rounded-lg transition uppercase tracking-wide text-xs"
                    >
                      🚀 Send Job Tender
                    </button>
                  </form>
                </div>

                {/* Active lists */}
                <div className="flex-1 space-y-4">
                  <h3 className="font-extrabold text-sm text-slate-900 flex items-center gap-1.5 uppercase">
                    <FileText className="w-4 h-4 text-indigo-600" />
                    <span>My Dispatched Requests</span>
                  </h3>

                  {repairRequests.length === 0 ? (
                    <div className="bg-white rounded-xl p-6 border border-slate-200 text-center text-xs text-slate-400">
                      You have zero live repair job tenders pending. Use the form next to this to submit.
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {repairRequests.map((req, i) => (
                        <div key={i} className="bg-white rounded-xl border border-slate-300 p-4 space-y-3 shadow-sm">
                          <div className="flex justify-between items-start">
                            <div>
                              <span className="bg-indigo-50 text-indigo-700 font-extrabold text-[9px] px-2 py-0.5 rounded">
                                Category: {req.serviceCategory}
                              </span>
                              <h4 className="font-bold text-xs text-slate-900 mt-1">{req.location}</h4>
                            </div>
                            <span className="text-[10px] font-semibold bg-indigo-100 text-indigo-800 px-2 py-0.5 rounded">
                              {req.status}
                            </span>
                          </div>

                          <p className="text-[11px] text-slate-600 leading-relaxed bg-slate-50 p-2.5 rounded border border-slate-100 italic">
                            "{req.problemDescription}"
                          </p>

                          {/* Quick sub-fetching quotes from Express server */}
                          <div className="space-y-1 pt-1">
                            <span className="text-[10px] uppercase font-bold text-slate-500">Quotes From Professional Service Providers:</span>
                            <QuoteBidsArea 
                              requestId={req.id} 
                              onAcceptQuote={(quoteId) => acceptProviderQuote(req.id, quoteId)} 
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Customer Bookings Appointment Lists */}
                  <div className="border-t border-[#e2e8f0] pt-4 space-y-3">
                    <h3 className="font-extrabold text-sm text-slate-900 flex items-center gap-1.5 uppercase">
                      <Calendar className="w-4 h-4 text-emerald-600" />
                      <span>Approved Job Appointments</span>
                    </h3>

                    {bookings.length === 0 ? (
                      <p className="text-xs text-slate-400 italic">Zero scheduled diagnostic visits confirmed yet.</p>
                    ) : (
                      <div className="space-y-3">
                        {bookings.map((book, i) => (
                          <div key={i} className="bg-white border-2 border-slate-200 rounded-xl p-3.5 space-y-2 text-xs">
                            <div className="flex justify-between items-center text-slate-900">
                              <span className="font-bold">{book.serviceName}</span>
                              <span className="font-extrabold text-[#10b981]">★ Confirmed Appointment</span>
                            </div>
                            <div className="grid grid-cols-2 gap-2 text-[10px] text-slate-500">
                              <div><strong>Provider:</strong> {book.providerName}</div>
                              <div><strong>Schedules:</strong> {book.date} @ {book.time}</div>
                              <div><strong>Locked Bid:</strong> ${book.pricing}</div>
                              <div><strong>Status:</strong> <span className="bg-emerald-100 text-emerald-800 font-bold px-1.5 py-0.5 rounded">{book.status}</span></div>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                </div>

              </div>
              
            </div>
          )}

          {/* TAB AREA 4: BUSINESS OWNER CONSOLE */}
          {activeTab === "owner-panel" && (
            <div className="space-y-6">
              
              <div className="bg-white p-5 rounded-xl border border-slate-200 flex flex-wrap justify-between items-center gap-4">
                <div>
                  <h1 className="text-lg font-extrabold text-slate-900">Business Advertising Dashboard</h1>
                  <p className="text-xs text-slate-400">Configure your Cairo road directory listing, draft AI descriptions, and buy premium visibility campaigns.</p>
                </div>
                
                {/* Select dropdown & Export button grouped in a flex container */}
                <div className="flex flex-wrap items-center gap-2.5">
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-semibold text-slate-500">Editing Company:</span>
                    <select 
                      value={adPurchaseTargetBizId}
                      onChange={(e) => setAdPurchaseTargetBizId(e.target.value)}
                      className="bg-slate-100 border border-slate-300 rounded text-xs px-2.5 py-1 focus:outline-none font-semibold text-slate-800"
                    >
                      <option value="">-- Choose Listing --</option>
                      {businesses.filter(b => b.ownerId === user?.id || b.ownerId === "owner-1").map((xb, id) => (
                        <option key={id} value={xb.id}>{xb.name}</option>
                      ))}
                    </select>
                  </div>

                  <button 
                    onClick={exportExcelReport}
                    className="flex items-center gap-1.5 bg-[#10b981] hover:bg-[#059669] text-white font-extrabold text-[11px] px-3 py-1.5 rounded-lg shadow-sm transition active:scale-95 cursor-pointer uppercase tracking-wider"
                    title="Export all analytics metrics and transaction payment histories into Excel CSV format"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Export Ledger Report (Excel)</span>
                  </button>
                </div>
              </div>

              {/* METRICS GENERATOR GROUP */}
              {ownerAnalytics ? (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm text-center">
                    <span className="text-[10px] uppercase font-bold text-slate-500">Listing Impressions</span>
                    <p className="text-lg font-extrabold text-[#0f172a] mt-1">{ownerAnalytics.profileViews}</p>
                    <span className="text-[9px] text-[#10b981] font-semibold">↑ 18.2% conversion</span>
                  </div>
                  <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm text-center">
                    <span className="text-[10px] uppercase font-bold text-slate-500">Contact Clicks</span>
                    <p className="text-lg font-extrabold text-[#0f172a] mt-1">{ownerAnalytics.clicks}</p>
                    <span className="text-[9px] text-slate-400">WhatsApp & Leads</span>
                  </div>
                  <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm text-center">
                    <span className="text-[10px] uppercase font-bold text-slate-500">Customer Leads</span>
                    <p className="text-lg font-extrabold text-[#0f172a] mt-1">{ownerAnalytics.leads}</p>
                    <span className="text-[9px] text-indigo-600 font-semibold">Appointments</span>
                  </div>
                  <div className="bg-slate-900 text-white p-4 rounded-xl shadow-sm text-center">
                    <span className="text-[10px] uppercase font-bold text-indigo-300">Campaign ROAS</span>
                    <p className="text-lg font-extrabold text-white mt-1">{ownerAnalytics.adPerformance?.roas || "4.8x"}</p>
                    <span className="text-[9px] text-emerald-400 font-semibold">{ownerAnalytics.adPerformance?.ctr} Click-through</span>
                  </div>
                </div>
              ) : (
                <p className="text-xs text-slate-400 font-semibold">Loading your direct analytics statistics... (Ensure standard Mary Vance or diagnostic demo target is active above)</p>
              )}

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

                {/* AI Description generators */}
                <div className="bg-white p-5 rounded-2xl border border-slate-200 space-y-4">
                  <div className="flex items-center gap-1.5 border-b border-slate-100 pb-3">
                    <Sparkles className="w-4 h-4 text-purple-600 animate-pulse" />
                    <h3 className="font-extrabold text-xs uppercase tracking-wide text-slate-900">Gemini Automated Sales Copywriter</h3>
                  </div>

                  <p className="text-xs text-slate-500 leading-relaxed">
                    Struggling with a high-converting text block for your business profile listing cards? Input some core keywords of your physical trade below, and Gemini will replace it instantly!
                  </p>

                  <div className="space-y-3 text-xs">
                    <div>
                      <label className="block text-[10px] uppercase font-bold text-slate-600 mb-1">Keywords / Core Specials</label>
                      <input 
                        type="text" 
                        placeholder="e.g. apple diagnostic bench, original screens, Space Purple housing, 6-months guarantee"
                        value={aiKeywords}
                        onChange={(e) => setAiKeywords(e.target.value)}
                        className="bg-slate-50 border border-slate-300 rounded-lg w-full px-3 py-2 outline-none font-semibold"
                      />
                    </div>

                    <button 
                      type="button"
                      disabled={aiKeywordsLoading}
                      onClick={() => {
                        const targetBiz = businesses.find(b => b.id === adPurchaseTargetBizId) || businesses[0];
                        handleAiDraftCopy(targetBiz);
                      }}
                      className="bg-purple-600 hover:bg-purple-700 disabled:bg-slate-400 text-white font-bold w-full py-2.5 rounded-lg transition text-xs"
                    >
                      {aiKeywordsLoading ? "AI Engineering Copy draft..." : "Generate Description via Gemini API"}
                    </button>
                  </div>
                </div>

                {/* Ad upgrade packages purchase block */}
                <div className="bg-gradient-to-br from-indigo-900 to-slate-950 text-white p-5 rounded-2xl space-y-4 shadow-md">
                  <h3 className="font-extrabold text-xs uppercase tracking-wide text-indigo-300">Sponsor Visibility Campaigns</h3>
                  <p className="text-xs text-slate-300 leading-relaxed">Choose an active billing plan to promote your local business directory positioning or unlock verified physical badging.</p>

                  {adPurchaseSuccess ? (
                    <div className="bg-emerald-900/60 text-emerald-100 border border-emerald-800 p-3.5 rounded-lg text-xs font-semibold">
                      🎉 Payment verified! Your business card has been promoted to premium placement instantly and an invoice invoice generated in history logs.
                    </div>
                  ) : (
                    <form onSubmit={buyAdvertisingPlan} className="space-y-3.5 text-xs">
                      <div className="grid grid-cols-3 gap-2">
                        <label className={`border rounded-lg p-2 text-center cursor-pointer block ${adSelectedPlan === 'premium' ? 'border-amber-400 bg-indigo-950/60' : 'border-indigo-805 bg-indigo-900/20'}`}>
                          <input 
                            type="radio" 
                            name="plan" 
                            value="premium" 
                            className="sr-only"
                            checked={adSelectedPlan === "premium"}
                            onChange={() => setAdSelectedPlan("premium")}
                          />
                          <p className="font-bold">Premium</p>
                          <p className="text-[9px] text-[#10b981]">$49.99</p>
                        </label>
                        <label className={`border rounded-lg p-2 text-center cursor-pointer block ${adSelectedPlan === 'featured' ? 'border-amber-400 bg-indigo-950/60' : 'border-indigo-805 bg-indigo-900/20'}`}>
                          <input 
                            type="radio" 
                            name="plan" 
                            value="featured" 
                            className="sr-only"
                            checked={adSelectedPlan === "featured"}
                            onChange={() => setAdSelectedPlan("featured")}
                          />
                          <p className="font-bold">Featured</p>
                          <p className="text-[9px] text-[#10b981]">$149.99</p>
                        </label>
                        <label className={`border rounded-lg p-2 text-center cursor-pointer block ${adSelectedPlan === 'sponsored' ? 'border-amber-400 bg-indigo-950/60' : 'border-indigo-805 bg-indigo-900/20'}`}>
                          <input 
                            type="radio" 
                            name="plan" 
                            value="sponsored" 
                            className="sr-only"
                            checked={adSelectedPlan === "sponsored"}
                            onChange={() => setAdSelectedPlan("sponsored")}
                          />
                          <p className="font-bold">Sponsored</p>
                          <p className="text-[9px] text-[#10b981]">$299.99</p>
                        </label>
                      </div>

                      <div className="grid grid-cols-2 gap-3 pb-1">
                        <div>
                          <label className="block text-[9px] uppercase text-indigo-300 font-bold mb-1">Select Payment Gateway</label>
                          <select 
                            value={adPaymentMethod}
                            onChange={(e) => setAdPaymentMethod(e.target.value as any)}
                            className="bg-indigo-950/80 border border-indigo-700 rounded-lg w-full px-2.5 py-1.5 outline-none font-semibold text-white"
                          >
                            <option value="Visa">💳 Visa Credit</option>
                            <option value="Mastercard">💳 Mastercard</option>
                            <option value="PayPal">🌐 PayPal Account</option>
                            <option value="Stripe">⚡ Stripe checkout</option>
                            <option value="Airtel Money">📱 Airtel Money</option>
                            <option value="MTN Mobile Money">📱 MTN Mobile Money</option>
                            <option value="Zamtel Money">📱 Zamtel Money</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-[9px] uppercase text-indigo-300 font-bold mb-1">Target Business ID</label>
                          <input 
                            type="text" 
                            readOnly 
                            value={adPurchaseTargetBizId || "Select Company Above"} 
                            className="bg-indigo-950/85 border border-indigo-700 rounded-lg w-full px-2.5 py-1.5 focus:outline-none select-all font-semibold"
                          />
                        </div>
                      </div>

                      <button 
                        type="submit"
                        className="bg-emerald-500 hover:bg-emerald-600 text-white font-bold w-full py-2.5 rounded-lg transition uppercase text-xs"
                      >
                        Secure Payment Authorization &rarr;
                      </button>
                    </form>
                  )}
                </div>

              </div>

              {/* PAYMENT INVOICES CHANNELS */}
              <div className="bg-white p-5 rounded-xl border border-slate-200">
                <div className="flex justify-between items-center mb-3.5 flex-wrap gap-2">
                  <h3 className="font-extrabold text-xs uppercase tracking-wide text-slate-900 flex items-center gap-1.5">
                    <FileText className="w-4 h-4 text-indigo-600" />
                    <span>Platform Payment History & Generated Invoices</span>
                  </h3>
                  <button 
                    onClick={exportExcelReport}
                    className="flex items-center gap-1.5 border border-slate-300 hover:bg-slate-50 text-slate-750 font-extrabold text-[10px] px-2.5 py-1 rounded transition cursor-pointer uppercase"
                    title="Export metrics and transactions"
                  >
                    <Download className="w-3.5 h-3.5 text-slate-500" />
                    <span>Export Ledger (Excel)</span>
                  </button>
                </div>

                {invoices.length === 0 ? (
                  <p className="text-xs text-slate-400 italic">No payments processed in this session yet.</p>
                ) : (
                  <div className="overflow-x-auto text-xs">
                    <table className="w-full text-left border-collapse text-[11px]">
                      <thead>
                        <tr className="bg-slate-50 border-b border-slate-200 text-slate-500">
                          <th className="p-2">Invoice Reference</th>
                          <th className="p-2">Date</th>
                          <th className="p-2">Upgrade Plan Selected</th>
                          <th className="p-2">Pricing Amount</th>
                          <th className="p-2">Gateway Method</th>
                          <th className="p-2 text-right">Fulfillment</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {invoices.map((inv, i) => (
                          <tr key={i}>
                            <td className="p-2 font-mono text-slate-600">{inv.id}</td>
                            <td className="p-2 text-slate-500">{new Date(inv.timestamp).toLocaleDateString()}</td>
                            <td className="p-2 uppercase font-semibold text-slate-800">{inv.planType} Plan</td>
                            <td className="p-2 font-bold">${inv.amount}</td>
                            <td className="p-2 text-slate-600 font-medium">{inv.paymentMethod}</td>
                            <td className="p-2 text-right">
                              <span className="bg-emerald-100 text-emerald-800 text-[9px] px-1.5 py-0.5 rounded font-extrabold uppercase">
                                PAID SECURE
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>

            </div>
          )}

          {/* TAB AREA 5: REPAIR PROVIDER PANEL */}
          {activeTab === "provider-panel" && (
            <div className="space-y-6">
              
              <div className="bg-white p-5 rounded-xl border border-slate-200 flex flex-wrap justify-between items-center gap-4">
                <div>
                  <h1 className="text-lg font-extrabold text-[#0f172a]">Technician Dispatch & Workspace</h1>
                  <p className="text-xs text-slate-500">Toggle emergency dispatch signals, reply to local request tenders, and configure experience certificates.</p>
                </div>
                
                <div className="flex gap-2">
                  <span className="bg-emerald-500 text-white font-extrabold text-xs px-3 py-1.5 rounded-lg">
                    Status: Online Available
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                
                {/* Submit quotations for pending jobs */}
                <div className="bg-white p-5 rounded-2xl border border-slate-200 space-y-4">
                  <h3 className="font-extrabold text-xs uppercase tracking-wide text-slate-900 border-b border-slate-100 pb-2.5">
                    Step 1: Select Active Job Request To Quote
                  </h3>

                  <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
                    {repairRequests.map((rr, idx) => (
                      <div 
                        key={idx} 
                        onClick={() => {
                          setActiveQuoteRequest(rr);
                          setQuoteSuccessMsg("");
                        }}
                        className={`p-2.5 rounded-lg border text-xs cursor-pointer transition ${activeQuoteRequest?.id === rr.id ? 'border-indigo-600 bg-indigo-50/50' : 'border-slate-200 hover:bg-slate-50'}`}
                      >
                        <div className="flex justify-between items-center">
                          <span className="font-bold text-slate-800">{rr.customerName}</span>
                          <span className="text-[10px] text-slate-400 font-semibold">{rr.preferredDate}</span>
                        </div>
                        <p className="text-[11px] text-slate-500 line-clamp-1 italic mt-1 font-medium">"{rr.problemDescription}"</p>
                      </div>
                    ))}
                  </div>

                  {activeQuoteRequest && (
                    <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-3">
                      <p className="text-[11px] text-slate-700">
                        <strong>Drafting Quote To:</strong> {activeQuoteRequest.customerName} for <strong>{activeQuoteRequest.serviceCategory}</strong>
                      </p>

                      {quoteSuccessMsg && (
                        <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-2.5 rounded text-xs font-semibold">
                          {quoteSuccessMsg}
                        </div>
                      )}

                      <form onSubmit={submitProviderQuote} className="space-y-2.5 text-xs">
                        <div className="grid grid-cols-2 gap-2">
                          <div>
                            <label className="block text-[9px] uppercase text-slate-500 font-bold mb-1">Price Estimate ($)</label>
                            <input 
                              type="number" 
                              required 
                              placeholder="e.g. 150" 
                              value={quotePrice}
                              onChange={(e) => setQuotePrice(e.target.value)}
                              className="bg-white border rounded p-1.5 w-full outline-none font-semibold text-slate-905"
                            />
                          </div>
                          <div>
                            <label className="block text-[9px] uppercase text-slate-500 font-bold mb-1">Est Completion Delivery</label>
                            <select 
                              value={quoteDuration} 
                              onChange={(e) => setQuoteDuration(e.target.value)}
                              className="bg-white border rounded p-1.5 w-full outline-none"
                            >
                              <option value="Same-Day Priority">Same-Day Priority</option>
                              <option value="1 Day">1 Day Complete</option>
                              <option value="3 Days max">3 Days max</option>
                            </select>
                          </div>
                        </div>

                        <div>
                          <label className="block text-[9px] uppercase text-slate-500 font-bold mb-1">Guarantees & Structural Notes</label>
                          <textarea 
                            required 
                            placeholder="Detail original parts stock, warranty duration, safety measures..." 
                            value={quoteNotes}
                            onChange={(e) => setQuoteNotes(e.target.value)}
                            className="bg-white border rounded p-1.5 w-full h-16 outline-none"
                          />
                        </div>

                        <button 
                          type="submit"
                          className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold w-full py-2.5 rounded transition text-xs"
                        >
                          Submit Bid Quotation
                        </button>
                      </form>
                    </div>
                  )}
                </div>

                {/* Incoming job bookings calendar list */}
                <div className="bg-white p-5 rounded-2xl border border-slate-200 space-y-4">
                  <h3 className="font-extrabold text-xs uppercase tracking-wide text-slate-900 border-b border-slate-100 pb-2.5">
                    Your Scheduled Servicing Appointments
                  </h3>

                  {bookings.length === 0 ? (
                    <p className="text-xs text-slate-400 italic">No appointments booked with your laboratory yet in this session.</p>
                  ) : (
                    <div className="space-y-3">
                      {bookings.map((app, ui) => (
                        <div key={ui} className="bg-slate-50/60 rounded-xl p-3 border border-slate-200 space-y-2 text-xs">
                          <div className="flex justify-between items-center text-slate-900">
                            <strong>{app.serviceName}</strong>
                            <span className="text-[10px] bg-indigo-50 text-indigo-700 border border-indigo-200 font-extrabold px-1.5 py-0.5 rounded tracking-wide uppercase">{app.status}</span>
                          </div>

                          <div className="text-[11px] text-slate-600">
                            <p><strong>Customer:</strong> {app.customerName}</p>
                            <p><strong>Proposed Date:</strong> {app.date} @ {app.time}</p>
                          </div>

                          {app.status === "approved" && (
                            <div className="flex gap-1.5 pt-1">
                              <button 
                                onClick={() => testChangeBookingStatus(app.id, "completed")}
                                className="bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-[9px] px-2.5 py-1 rounded tracking-wider uppercase transition"
                              >
                                Mark completed
                              </button>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>

              </div>

            </div>
          )}

          {/* TAB AREA 6: SUPER ADMINISTRATOR VIEW */}
          {activeTab === "admin-panel" && (
            <div className="space-y-6">
              
              <div className="bg-white p-5 rounded-xl border border-slate-200 flex flex-wrap justify-between items-center gap-4">
                <div>
                  <h1 className="text-lg font-extrabold text-slate-900 flex items-center gap-1.5">
                    <ShieldCheck className="w-5 h-5 text-amber-500" />
                    <span>Administrator Main Command Center</span>
                  </h1>
                  <p className="text-xs text-slate-405">Monitor users, toggle verified business badges, approve repair licenses and moderate reported spam reviews.</p>
                </div>
              </div>

              {/* STATS OVERVIEW */}
              {adminAnalytics ? (
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="bg-white p-4 rounded-xl border border-slate-200 text-center">
                    <p className="text-[10px] uppercase font-bold text-slate-400">Total Users</p>
                    <p className="text-xl font-extrabold text-slate-900 mt-1">{adminAnalytics.totalUsers}</p>
                  </div>
                  <div className="bg-white p-4 rounded-xl border border-slate-200 text-center">
                    <p className="text-[10px] uppercase font-bold text-slate-400">Licensed Businesses</p>
                    <p className="text-xl font-extrabold text-slate-900 mt-1">{adminAnalytics.totalBusinesses}</p>
                  </div>
                  <div className="bg-white p-4 rounded-xl border border-slate-200 text-center">
                    <p className="text-[10px] uppercase font-bold text-slate-400">Tenders Completed</p>
                    <p className="text-xl font-extrabold text-slate-900 mt-1">{adminAnalytics.totalBookings}</p>
                  </div>
                  <div className="bg-emerald-950 text-white p-4 rounded-xl text-center">
                    <p className="text-[10px] uppercase font-bold text-emerald-300">Total Revenue Generated</p>
                    <p className="text-xl font-extrabold text-white mt-1">${adminAnalytics.totalRevenue}</p>
                  </div>
                </div>
              ) : (
                <p className="text-xs text-slate-400 font-semibold text-center italic">Booting platform metrics database...</p>
              )}

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                
                {/* Listing Badging toggle block */}
                <div className="bg-white p-5 rounded-2xl border border-slate-200 space-y-4">
                  <h3 className="font-extrabold text-xs uppercase tracking-wide text-slate-905 border-b border-slate-100 pb-2">
                    Verified Badges Directory Verification
                  </h3>

                  <div className="divide-y divide-slate-100 space-y-2.5 text-xs">
                    {businesses.map((biz, idx) => (
                      <div key={idx} className="pt-2 flex justify-between items-center">
                        <div>
                          <p className="font-bold text-slate-900">{biz.name}</p>
                          <p className="text-[10px] text-slate-400">{biz.physicalLocation}</p>
                        </div>

                        <div className="flex items-center gap-2">
                          <span className={`text-[9px] px-1.5 py-0.5 rounded font-extrabold ${biz.isVerified ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'}`}>
                            {biz.isVerified ? "Badged" : "Standard"}
                          </span>
                          <button 
                            onClick={() => handleAdminToggleVerification(biz.id, biz.isVerified)}
                            className="bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-bold text-[10px] px-2 py-1 rounded transition"
                          >
                            Toggle Verification
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Moderate Reported/Flagged Reviews */}
                <div className="bg-white p-5 rounded-2xl border border-slate-200 space-y-4">
                  <h3 className="font-extrabold text-xs uppercase tracking-wide text-slate-905 border-b border-slate-100 pb-2">
                    Abuse content Moderation Portal
                  </h3>

                  <p className="text-xs text-slate-500 leading-relaxed">
                    Users can report fake or spam reviews. See unresolved reports requiring admin action:
                  </p>

                  <div className="space-y-3">
                    {reviews.filter(r => r.isReported).length === 0 ? (
                      <p className="text-xs text-slate-400 italic">No reports pending. Safe platform atmosphere!</p>
                    ) : (
                      reviews.filter(r => r.isReported).map((rr, idx) => (
                        <div key={idx} className="bg-rose-50/50 p-3 rounded-lg border border-rose-200 text-xs space-y-1.5">
                          <div className="flex justify-between items-center text-slate-905">
                            <span className="font-bold">Author: {rr.authorName}</span>
                            <span className="text-rose-700 font-extrabold bg-rose-100 text-[9px] px-1.5 py-0.5 rounded uppercase">Reason: {rr.reportReason}</span>
                          </div>
                          
                          <p className="text-[11px] text-slate-600 line-clamp-2">"{rr.content}"</p>

                          <div className="flex gap-2 pt-1 font-bold">
                            <button 
                              onClick={() => handleAdminReviewResolution(rr.id, "approve")}
                              className="bg-emerald-600 hover:bg-emerald-700 text-white text-[9px] px-2.5 py-1 rounded uppercase tracking-wider transition"
                            >
                              Approve Safe
                            </button>
                            <button 
                              onClick={() => handleAdminReviewResolution(rr.id, "delete")}
                              className="bg-rose-600 hover:bg-rose-700 text-white text-[9px] px-2.5 py-1 rounded uppercase tracking-wider transition"
                            >
                              Delete Review
                            </button>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>

              </div>

            </div>
          )}

          {/* SHARED COMPONENT: DIRECT IN-APP PLAYGROUND CHATTHREAD & NOTIFICATION SYSTEM */}
          {user && (
            <div id="interactive-messaging-system" className="bg-white rounded-2xl p-5 border border-slate-300 shadow-lg space-y-4">
              <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                <div className="flex items-center gap-2">
                  <div className="bg-indigo-600 text-white p-1 rounded-lg">
                    <MessageSquare className="w-4 h-4" />
                  </div>
                  <div>
                    <h2 className="text-xs font-extrabold uppercase tracking-widest text-[#4f46e5]">Realtime Customer Chat Desk</h2>
                    <p className="text-[10px] text-slate-400">Simulate direct messaging, file sharing, structural reviews, and auto responses.</p>
                  </div>
                </div>

                {activeChatContactId && (
                  <button 
                    onClick={() => setActiveChatContactId(null)}
                    className="text-[10px] font-bold text-slate-400 hover:text-slate-600"
                  >
                    Close chat
                  </button>
                )}
              </div>

              {activeChatContactId ? (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {/* Contacts List panel */}
                  <div className="border-r border-slate-200 pr-3 space-y-2 hidden md:block">
                    <p className="text-[9px] uppercase tracking-wider font-extrabold text-slate-500 mb-2">Conversations inbox</p>
                    <div className="space-y-1">
                      <div className="bg-indigo-50 border border-indigo-200 p-2 rounded-lg cursor-pointer text-xs">
                        <p className="font-bold text-indigo-900">{activeChatContactName}</p>
                        <p className="text-[10px] text-indigo-600 truncate">Connected Client thread</p>
                      </div>
                    </div>
                  </div>

                  {/* Chat interface bubble group */}
                  <div className="md:col-span-2 space-y-3">
                    <div className="bg-slate-50/80 p-3 h-48 rounded-xl overflow-y-auto space-y-2 border border-slate-200 text-xs flex flex-col justify-end">
                      {messagesThread.length === 0 ? (
                        <p className="text-xs text-slate-400 italic text-center py-6">No previous client thread messages discovered.</p>
                      ) : (
                        <div className="space-y-2">
                          {messagesThread.map((msg, idx) => (
                            <div 
                              key={idx} 
                              className={`max-w-[80%] p-2 rounded-lg text-xs ${msg.senderId === user.id ? 'bg-[#4f46e5] text-white ml-auto' : 'bg-white border text-slate-900'}`}
                            >
                              <div className="flex justify-between items-center gap-2 mb-0.5">
                                <span className="font-bold text-[9px] uppercase tracking-wider opacity-75">{msg.senderName}</span>
                                <span className="text-[8px] opacity-50 font-mono">{new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                              </div>
                              <p className="text-[11px] leading-relaxed">{msg.content}</p>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    <form onSubmit={sendChatMessage} className="flex gap-2">
                      <input 
                        type="text" 
                        required
                        placeholder={`Type private response to ${activeChatContactName}...`}
                        className="bg-slate-50 border border-slate-350 rounded-lg px-3 py-2 text-xs flex-1 placeholder-slate-400 focus:outline-none focus:border-indigo-400"
                        value={typedMessage}
                        onChange={(e) => setTypedMessage(e.target.value)}
                      />
                      <button 
                        type="submit"
                        className="bg-indigo-600 hover:bg-indigo-700 text-white p-2 rounded-lg transition shrink-0"
                      >
                        <Send className="w-4 h-4" />
                      </button>
                    </form>
                  </div>
                </div>
              ) : (
                <div className="text-center py-6 text-xs text-slate-404 bg-slate-50 border border-dashed rounded-xl">
                  <p className="font-semibold text-slate-500">No active thread selected.</p>
                  <p className="text-[10px] text-slate-400 mt-1">To test in-app direct messaging, pick a business from the Directory or click "💬" on a Service Provider.</p>
                </div>
              )}
            </div>
          )}

        </main>
      </div>

      {/* FOOTER DIRECTORY CHANNELS */}
      <footer className="bg-white border-t border-[#e2e8f0] py-6 px-6 text-center text-xs space-y-2 shrink-0">
        <p className="font-extrabold text-slate-800 tracking-tight">SenaLink — Business Advertising & Repair Services Marketplace</p>
        <p className="text-[#64748b]">Copyright &copy; 2026. Built with modern React and physical badging integrations. Verified Cairo road zambian micro-solder partners.</p>
        <div className="flex justify-center gap-3 text-slate-400 text-[11px] pt-1.5">
          <span className="hover:text-indigo-600 cursor-pointer">Terms & Agreements</span>
          <span>&bull;</span>
          <span className="hover:text-indigo-600 cursor-pointer">Security Protocol</span>
          <span>&bull;</span>
          <span className="hover:text-indigo-600 cursor-pointer">Sponsor Package Details</span>
          <span>&bull;</span>
          <span className="hover:text-indigo-600 cursor-pointer">African Repair Alliances</span>
        </div>
      </footer>

      {/* DYNAMIC SELECTED BUSINESS EXPLORE MODAL */}
      {selectedBusiness && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fadeIn">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 space-y-5 border text-xs max-h-[90vh] overflow-y-auto">
            
            <div className="flex justify-between items-start">
              <div className="flex items-center gap-3">
                <img src={selectedBusiness.logo} alt="logo" className="w-12 h-12 rounded-lg object-cover" />
                <div>
                  <h3 className="font-extrabold text-base text-slate-900">{selectedBusiness.name}</h3>
                  <span className="bg-indigo-100 text-indigo-800 text-[9px] px-2 py-0.5 rounded-full uppercase tracking-wider font-extrabold">{selectedBusiness.category}</span>
                </div>
              </div>
              <button 
                onClick={() => setSelectedBusiness(null)}
                className="text-slate-400 font-extrabold hover:text-slate-600 text-base"
              >
                &times;
              </button>
            </div>

            <div className="space-y-2">
              <h4 className="font-bold text-slate-800 uppercase tracking-widest text-[9px]">About the Business</h4>
              <p className="text-slate-600 leading-relaxed italic">"{selectedBusiness.description}"</p>
            </div>

            <div className="grid grid-cols-2 gap-4 text-[11px] bg-slate-50 p-3 rounded-xl border border-slate-100">
              <div>
                <p className="text-slate-400 mb-0.5">Physical Address:</p>
                <p className="font-bold text-slate-800">Plot 42A, Cairo Road, Lusaka</p>
              </div>
              <div>
                <p className="text-slate-400 mb-0.5">Rating Score:</p>
                <p className="font-bold text-amber-600">⭐ {selectedBusiness.ratingScore} / 5 ({selectedBusiness.reviewsCount} reviews)</p>
              </div>
              <div>
                <p className="text-slate-400 mb-0.5">Working Schedules:</p>
                <p className="font-bold text-slate-800">Mon - Fri: 8:00 AM - 5:30 PM</p>
              </div>
              <div>
                <p className="text-slate-400 mb-0.5">Verification Badge Status:</p>
                <p className={`font-bold uppercase tracking-widest ${selectedBusiness.isVerified ? 'text-emerald-600' : 'text-slate-500'}`}>
                  {selectedBusiness.isVerified ? 'Badged Yes' : 'Pending Verification'}
                </p>
              </div>
            </div>

            {/* In-Modal Review Submission Form */}
            <div className="border-t border-slate-200 pt-4 space-y-3">
              <h4 className="font-bold text-slate-900 uppercase">Write verified testimonial</h4>
              
              <form onSubmit={(e) => {
                submitReview(e, selectedBusiness.id, "business");
                setSelectedBusiness(null);
              }} className="space-y-3">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] text-slate-500">Pick Star Rating:</span>
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button 
                      key={star}
                      type="button" 
                      onClick={() => setReviewRating(star)}
                      className={`text-base transition ${reviewRating >= star ? 'text-amber-500' : 'text-slate-300'}`}
                    >
                      ★
                    </button>
                  ))}
                </div>

                <textarea 
                  required
                  placeholder="Detail clean workspace environment, responsive service speed, high fidelity testing loops..."
                  value={reviewContent}
                  onChange={(e) => setReviewContent(e.target.value)}
                  className="bg-slate-50 border border-slate-300 rounded w-full p-2 h-16 outline-none"
                />

                <div className="flex gap-2 justify-end">
                  <button 
                    type="button" 
                    onClick={() => setSelectedBusiness(null)}
                    className="bg-slate-100 hover:bg-slate-200 font-bold px-3 py-1.5 rounded"
                  >
                    Close Modal
                  </button>
                  <button 
                    type="submit" 
                    className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold px-4 py-1.5 rounded"
                  >
                    Submit Review Verified
                  </button>
                </div>
              </form>
            </div>

          </div>
        </div>
      )}

      {/* DYNAMIC SELECTED REPAIR PROVIDER WORK PROFILE MODAL */}
      {selectedProvider && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fadeIn">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 space-y-5 border text-xs max-h-[90vh] overflow-y-auto">
            
            <div className="flex justify-between items-start">
              <div>
                <h3 className="font-extrabold text-base text-slate-900">{selectedProvider.businessName}</h3>
                <p className="text-[11px] font-medium text-indigo-600">Category: {selectedProvider.serviceCategory}</p>
              </div>
              <button 
                onClick={() => setSelectedProvider(null)}
                className="text-slate-400 font-extrabold hover:text-slate-600 text-base"
              >
                &times;
              </button>
            </div>

            <div className="space-y-2">
              <p className="font-bold text-slate-800 uppercase tracking-widest text-[9px]">About provider & Experience:</p>
              <p className="text-slate-600 leading-relaxed bg-slate-50 p-2.5 rounded italic">"{selectedProvider.contactInformation}"</p>
            </div>

            <div className="grid grid-cols-2 gap-4 text-[11px]">
              <div>
                <p className="text-slate-400 mb-0.5">Certifications Listed:</p>
                <div className="flex flex-wrap gap-1">
                  {selectedProvider.certifications?.map((cert, c) => (
                    <span key={c} className="bg-indigo-50 text-indigo-700 px-1.5 py-0.5 rounded text-[9px] font-bold">{cert}</span>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-slate-400 mb-0.5">Regions/Neighborhoods Served:</p>
                <p className="font-bold text-slate-800">{selectedProvider.areasServed?.join(", ") || "Lusaka"}</p>
              </div>
            </div>

            {/* PORTFOLIO GALLERY */}
            <div className="space-y-2">
              <p className="font-bold text-slate-800 uppercase tracking-widest text-[9px]">Recent Project Portfolio Gallery:</p>
              <div className="grid grid-cols-2 gap-2">
                {selectedProvider.portfolioGallery?.length ? selectedProvider.portfolioGallery.map((img, idx) => (
                  <img key={idx} src={img} alt="portfolio" className="rounded-lg object-cover w-full h-24 bg-slate-100" />
                )) : (
                  <p className="text-slate-450 italic text-[10px]">No pictures added in this portfolio section yet.</p>
                )}
              </div>
            </div>

            {/* Modal direct request trigger */}
            <div className="bg-indigo-50 border border-indigo-150 rounded-xl p-3 flex justify-between items-center">
              <div>
                <p className="font-bold text-indigo-950">Intrigued by this profile?</p>
                <p className="text-[10px] text-indigo-700">Submit a direct Quote request to {selectedProvider.businessName}</p>
              </div>
              <button 
                onClick={() => {
                  setSelectedProvider(null);
                  setActiveTab("customer-requests");
                }}
                className="bg-indigo-600 text-white font-bold px-3 py-1.5 rounded text-[10px]"
              >
                Launch Request Desk
              </button>
            </div>

          </div>
        </div>
      )}

      {/* DYNAMIC COLLAPSIBLE DEVELOPER REVIEW CONSOLE */}
      <div className="fixed bottom-4 right-4 z-50 flex flex-col items-end">
        {isDemoConsoleOpen ? (
          <div className="bg-slate-900 border border-indigo-700/40 text-white rounded-2xl p-4 shadow-2xl max-w-sm w-76 animate-fadeIn space-y-3">
            <div className="flex items-center justify-between border-b border-indigo-500/20 pb-2">
              <div className="flex items-center gap-1.5 font-bold text-xs text-indigo-300">
                <Sparkles className="w-3.5 h-3.5 text-amber-300 animate-pulse" />
                <span>Demo Account Swapper</span>
              </div>
              <button 
                onClick={() => setIsDemoConsoleOpen(false)}
                className="text-slate-400 hover:text-white text-[10px] font-bold px-1.5 py-0.5 rounded bg-slate-800 hover:bg-slate-700 transition"
              >
                Collapse
              </button>
            </div>
            
            <p className="text-[10px] text-slate-300 leading-normal">
              Toggle default profiles to rapidly assess lead dispatch, reviews, admin badges, and WhatsApp routes instantly:
            </p>
            
            <div className="grid grid-cols-1 gap-1.5 pt-1">
              <button 
                onClick={() => { setDemoRole("guest"); }} 
                className={`w-full flex justify-between items-center text-[10px] px-3 py-1.5 rounded transition ${demoRole === "guest" ? "bg-[#4f46e5] text-white font-boldShared" : "bg-slate-850 hover:bg-slate-800 text-slate-300"}`}
              >
                <span>🌍 Guest / Public Visitor</span>
                {demoRole === "guest" && <Check className="w-3 h-3 text-emerald-400" />}
              </button>
              <button 
                onClick={() => { setDemoRole("customer"); }} 
                className={`w-full flex justify-between items-center text-[10px] px-3 py-1.5 rounded transition ${demoRole === "customer" ? "bg-[#4f46e5] text-white font-bold" : "bg-slate-850 hover:bg-slate-800 text-slate-300"}`}
              >
                <span>👤 Customer Role: Alice</span>
                {demoRole === "customer" && <Check className="w-3 h-3 text-emerald-400" />}
              </button>
              <button 
                onClick={() => { setDemoRole("owner"); }} 
                className={`w-full flex justify-between items-center text-[10px] px-3 py-1.5 rounded transition ${demoRole === "owner" ? "bg-[#4f46e5] text-white font-bold" : "bg-slate-850 hover:bg-slate-800 text-slate-300"}`}
              >
                <span>🏢 Business Director: Mary</span>
                {demoRole === "owner" && <Check className="w-3 h-3 text-emerald-400" />}
              </button>
              <button 
                onClick={() => { setDemoRole("provider"); }} 
                className={`w-full flex justify-between items-center text-[10px] px-3 py-1.5 rounded transition ${demoRole === "provider" ? "bg-[#4f46e5] text-white font-bold" : "bg-slate-850 hover:bg-slate-800 text-slate-300"}`}
              >
                <span>🛠️ Tech Technician: John</span>
                {demoRole === "provider" && <Check className="w-3 h-3 text-emerald-400" />}
              </button>
              <button 
                onClick={() => { setDemoRole("admin"); }} 
                className={`w-full flex justify-between items-center text-[10px] px-3 py-1.5 rounded transition ${demoRole === "admin" ? "bg-emerald-600 text-white font-bold" : "bg-slate-850 hover:bg-slate-800 text-slate-300"}`}
              >
                <span>🛡️ Super Administrator</span>
                {demoRole === "admin" && <Check className="w-3 h-3 text-white" />}
              </button>
            </div>
            
            <div className="text-[9px] text-slate-500 text-center pt-1.5 border-t border-slate-800">
              Senalink Live Node Preview
            </div>
          </div>
        ) : (
          <button 
            onClick={() => setIsDemoConsoleOpen(true)}
            className="bg-[#4f46e5] text-white hover:bg-indigo-700 font-bold text-[11px] py-1.5 px-3 rounded-full shadow-2xl flex items-center gap-1.5 transition border border-indigo-400/20 active:scale-95 cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-300 animate-pulse" />
            <span>Switch Role (Review)</span>
          </button>
        )}
      </div>

    </div>
  );
}

// INTRINSIC QUOTE BIDS AREA RECTIFIER
interface QuoteBidsAreaProps {
  requestId: string;
  onAcceptQuote: (quoteId: string) => void;
}

function QuoteBidsArea({ requestId, onAcceptQuote }: QuoteBidsAreaProps) {
  const [bids, setBids] = useState<Quotation[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBids();
  }, [requestId]);

  const fetchBids = async () => {
    try {
      const res = await fetch(`/api/repair-requests/${requestId}/quotations`);
      if (res.ok) {
        setBids(await res.json());
      }
    } catch (e) {
      console.warn(e);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <span className="text-[10px] text-slate-450">Retrieving prospective lab and mechanic quotations...</span>;

  return (
    <div className="space-y-2 mt-2">
      {bids.length === 0 ? (
        <p className="text-[10px] text-slate-450 italic">Waiting for professional bids. A local diagnostic technician will formulate pricing estimates in 10 seconds.</p>
      ) : (
        bids.map((bid, bIdx) => (
          <div key={bIdx} className="bg-slate-50 border border-slate-300 rounded-lg p-2.5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
            <div className="space-y-1 text-xs">
              <div className="flex items-center gap-2">
                <span className="font-bold text-[#0f172a]">{bid.providerName}</span>
                <span className="bg-emerald-100 text-emerald-800 text-[8px] font-extrabold px-1.5 py-0.5 rounded tracking-wide uppercase">EST VALUE: ${bid.price}</span>
              </div>
              <p className="text-[11px] text-slate-600 italic">" {bid.notes} "</p>
              <div className="text-[9px] text-slate-400 font-semibold flex gap-2">
                <span>Duration: {bid.estimatedDuration}</span>
                <span>&bull;</span>
                <span>Availability: Instant Dispatch</span>
              </div>
            </div>

            {bid.status === "pending" ? (
              <button 
                onClick={() => onAcceptQuote(bid.id)}
                className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-[10px] px-3 py-1.5 rounded-lg shrink-0 transition"
              >
                Accept Bid Invoice
              </button>
            ) : (
              <span className="text-[9px] bg-emerald-100 text-emerald-805 px-2 py-0.5 rounded font-extrabold uppercase shrink-0">
                {bid.status}
              </span>
            )}
          </div>
        ))
      )}
    </div>
  );
}

// SKELETON LOADERS FOR COMPONENT TRANSITIONS
function BusinessDirectorySkeleton() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-pulse">
      {[1, 2, 3, 4].map((n) => (
        <div key={n} className="bg-white border border-[#e2e8f0] rounded-xl overflow-hidden flex flex-col justify-between shadow-sm">
          {/* Cover Header Skeleton */}
          <div className="h-28 bg-slate-200 relative"></div>
          
          {/* Content block Skeleton */}
          <div className="p-4 flex-1 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-slate-300 -mt-8 relative z-10 border-2 border-white shadow"></div>
              <div className="flex-1 space-y-2">
                <div className="h-2 bg-slate-200 rounded w-1/4"></div>
                <div className="h-4 bg-slate-200 rounded w-3/4"></div>
              </div>
            </div>

            <div className="space-y-2 pt-2">
              <div className="h-3 bg-slate-200 rounded w-full"></div>
              <div className="h-3 bg-slate-200 rounded w-11/12"></div>
              <div className="h-3 bg-slate-200 rounded w-4/5"></div>
            </div>

            <div className="border-t border-slate-100 pt-3 grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <div className="h-2 bg-slate-200 rounded w-1/3"></div>
                <div className="h-2.5 bg-slate-200 rounded w-5/6"></div>
              </div>
              <div className="space-y-1">
                <div className="h-2 bg-slate-200 rounded w-1/3"></div>
                <div className="h-2.5 bg-slate-200 rounded w-5/6"></div>
              </div>
              <div className="space-y-1">
                <div className="h-2 bg-slate-200 rounded w-1/4"></div>
                <div className="h-2.5 bg-slate-200 rounded w-2/3"></div>
              </div>
              <div className="space-y-1">
                <div className="h-2 bg-slate-200 rounded w-1/4"></div>
                <div className="h-2.5 bg-slate-200 rounded w-2/3"></div>
              </div>
            </div>
          </div>

          {/* Interactive Footer Skeleton */}
          <div className="bg-slate-50 p-4 flex justify-between items-center border-t border-[#e2e8f0]">
            <div className="h-3 bg-slate-200 rounded w-1/4"></div>
            <div className="flex gap-2 w-1/2 justify-end">
              <div className="h-7 bg-slate-200 rounded-lg w-2/3"></div>
              <div className="h-7 bg-slate-200 rounded-lg w-1/3"></div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

function SponsoredSpotlightSkeleton() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 animate-pulse">
      {[1, 2].map((n) => (
        <div key={n} className="bg-white rounded-xl border border-[#e2e8f0] p-4 flex gap-4">
          <div className="w-16 h-16 rounded-lg bg-slate-200 shrink-0 border border-slate-200"></div>
          <div className="flex-1 space-y-3">
            <div className="flex items-center gap-2">
              <div className="h-4 bg-slate-200 rounded w-1/3"></div>
              <div className="h-3 bg-slate-200 rounded w-12"></div>
              <div className="h-3 bg-slate-200 rounded w-16"></div>
            </div>
            <div className="flex items-center gap-3">
              <div className="h-2.5 bg-slate-200 rounded w-16"></div>
              <div className="h-2.5 bg-slate-200 rounded w-24"></div>
            </div>
            <div className="space-y-1.5 pt-1">
              <div className="h-2.5 bg-slate-200 rounded w-full"></div>
              <div className="h-2.5 bg-slate-200 rounded w-5/6"></div>
            </div>
            <div className="pt-2 flex items-center gap-3">
              <div className="h-3 bg-slate-200 rounded w-24"></div>
              <div className="h-5 bg-slate-200 rounded w-20"></div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

function TechniciansSkeleton() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 animate-pulse">
      {[1, 2, 3].map((n) => (
        <div key={n} className="bg-white rounded-xl border border-[#e2e8f0] p-4 flex flex-col justify-between space-y-4">
          <div className="space-y-3">
            <div className="flex justify-between items-start">
              <div className="flex-1 space-y-2">
                <div className="h-4 bg-slate-200 rounded w-3/4"></div>
                <div className="h-2.5 bg-slate-200 rounded w-1/2"></div>
              </div>
              <div className="h-4 bg-slate-200 rounded w-12"></div>
            </div>
            <div className="border-t border-dashed border-[#e2e8f0] pt-3 space-y-2">
              <div className="h-3 bg-slate-200 rounded w-11/12"></div>
              <div className="h-3 bg-slate-200 rounded w-5/6"></div>
              <div className="h-4 bg-slate-200 rounded-full w-1/3"></div>
            </div>
          </div>
          <div className="pt-2 flex gap-2">
            <div className="h-7 bg-slate-200 rounded-lg flex-grow"></div>
            <div className="h-7 bg-slate-200 rounded-lg w-10"></div>
          </div>
        </div>
      ))}
    </div>
  );
}
