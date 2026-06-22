/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type UserRole = "customer" | "owner" | "provider" | "admin";

export interface User {
  id: string;
  email: string;
  fullName: string;
  role: UserRole;
  isTwoFactorEnabled?: boolean;
  isVerified?: boolean;
  createdAt: string;
}

export interface BusinessProfile {
  id: string;
  ownerId: string;
  name: string;
  logo: string;
  coverImage: string;
  category: string;
  description: string;
  contactNumber: string;
  whatsappNumber: string;
  email: string;
  websiteUrl: string;
  physicalLocation: string;
  businessHours: {
    [key: string]: string; // "Monday": "9:00 AM - 5:00 PM", etc.
  };
  gallery: string[];
  ratingScore: number;
  reviewsCount: number;
  isVerified: boolean;
  advertisingPlan: "basic" | "premium" | "featured" | "sponsored";
}

export interface RepairProviderProfile {
  id: string;
  providerId: string;
  businessName: string;
  serviceCategory: string;
  experienceLevel: string; // e.g., "5+ Years", "Expert"
  certifications: string[];
  areasServed: string[];
  portfolioGallery: string[];
  contactInformation: string;
  whatsappNumber: string;
  availabilityStatus: "available" | "busy" | "offline";
  emergencyService: boolean;
  ratingScore: number;
  reviewsCount: number;
}

export interface RepairRequest {
  id: string;
  customerId: string;
  customerName: string;
  serviceCategory: string;
  problemDescription: string;
  photos: string[];
  preferredDate: string;
  preferredTime: string;
  location: string;
  budgetRange: string;
  status: "pending" | "quoted" | "accepted" | "rejected" | "completed";
  createdAt: string;
}

export interface Quotation {
  id: string;
  requestId: string;
  providerId: string;
  providerName: string;
  price: number;
  estimatedDuration: string;
  notes: string;
  status: "pending" | "accepted" | "rejected";
  createdAt: string;
}

export interface Booking {
  id: string;
  customerId: string;
  customerName: string;
  providerId: string;
  providerName: string;
  serviceName: string;
  date: string;
  time: string;
  status: "pending" | "approved" | "rescheduled" | "completed";
  rescheduleDate?: string;
  rescheduleTime?: string;
  pricing: number;
  createdAt: string;
}

export interface Message {
  id: string;
  senderId: string;
  senderName: string;
  receiverId: string;
  receiverName: string;
  content: string;
  fileUrl?: string;
  fileType?: "image" | "document" | "other";
  timestamp: string;
  isRead: boolean;
}

export interface Review {
  id: string;
  targetId: string; // businessId or providerId
  targetType: "business" | "provider";
  authorId: string;
  authorName: string;
  rating: number; // 1-5
  content: string;
  servicePhotos: string[];
  replies: {
    authorId: string;
    authorName: string;
    content: string;
    timestamp: string;
  }[];
  isReported: boolean;
  reportReason?: string;
  timestamp: string;
}

export interface PaymentInvoice {
  id: string;
  userId: string;
  userName: string;
  amount: number;
  planType: "premium" | "featured" | "sponsored";
  targetId: string; // e.g. businessId
  paymentMethod: "Visa" | "Mastercard" | "PayPal" | "Stripe" | "Airtel Money" | "MTN Mobile Money" | "Zamtel Money";
  status: "paid" | "pending" | "failed";
  timestamp: string;
}

export interface PlatformAnalytics {
  totalUsers: number;
  totalBusinesses: number;
  totalProviders: number;
  totalBookings: number;
  totalRevenue: number;
  activeAds: number;
  categoriesBreakdown: { [category: string]: number };
}
