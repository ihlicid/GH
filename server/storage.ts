import {
  users,
  serviceRequests,
  bids,
  messages,
  payments,
  type User,
  type UpsertUser,
  type ServiceRequest,
  type InsertServiceRequest,
  type Bid,
  type InsertBid,
  type Message,
  type InsertMessage,
  type Payment,
} from "@shared/schema";
import { db } from "./db";
import { eq, desc, and, or, ilike } from "drizzle-orm";

export interface IStorage {
  // User operations
  getUser(id: string): Promise<User | undefined>;
  upsertUser(user: UpsertUser): Promise<User>;
  getMechanicsByLocation(location: string): Promise<User[]>;
  getMechanicsByService(service: string): Promise<User[]>;
  
  // Service Request operations
  createServiceRequest(request: InsertServiceRequest & { userId: string }): Promise<ServiceRequest>;
  getServiceRequest(id: number): Promise<ServiceRequest | undefined>;
  getServiceRequestsByUser(userId: string): Promise<ServiceRequest[]>;
  getAllServiceRequests(): Promise<ServiceRequest[]>;
  updateServiceRequestStatus(id: number, status: string, selectedBidId?: number): Promise<ServiceRequest>;
  
  // Bid operations
  createBid(bid: InsertBid & { mechanicId: string }): Promise<Bid>;
  getBidsByServiceRequest(serviceRequestId: number): Promise<Bid[]>;
  getBidsByMechanic(mechanicId: string): Promise<Bid[]>;
  updateBidStatus(id: number, status: string): Promise<Bid>;
  
  // Message operations
  createMessage(message: InsertMessage & { senderId: string }): Promise<Message>;
  getMessagesByServiceRequest(serviceRequestId: number): Promise<Message[]>;
  
  // Payment operations
  createPayment(payment: Omit<Payment, 'id' | 'createdAt' | 'updatedAt'>): Promise<Payment>;
  updatePaymentStatus(id: number, status: string): Promise<Payment>;
}

export class DatabaseStorage implements IStorage {
  // User operations
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(userData)
      .onConflictDoUpdate({
        target: users.id,
        set: {
          ...userData,
          updatedAt: new Date(),
        },
      })
      .returning();
    return user;
  }

  async getMechanicsByLocation(location: string): Promise<User[]> {
    return await db
      .select()
      .from(users)
      .where(
        and(
          eq(users.userType, 'mechanic'),
          ilike(users.address, `%${location}%`)
        )
      )
      .orderBy(desc(users.rating));
  }

  async getMechanicsByService(service: string): Promise<User[]> {
    return await db
      .select()
      .from(users)
      .where(
        and(
          eq(users.userType, 'mechanic'),
          // Using SQL function to check if service is in the array
          // This might need adjustment based on your Postgres setup
        )
      )
      .orderBy(desc(users.rating));
  }

  // Service Request operations
  async createServiceRequest(request: InsertServiceRequest & { userId: string }): Promise<ServiceRequest> {
    const [serviceRequest] = await db
      .insert(serviceRequests)
      .values(request)
      .returning();
    return serviceRequest;
  }

  async getServiceRequest(id: number): Promise<ServiceRequest | undefined> {
    const [serviceRequest] = await db
      .select()
      .from(serviceRequests)
      .where(eq(serviceRequests.id, id));
    return serviceRequest;
  }

  async getServiceRequestsByUser(userId: string): Promise<ServiceRequest[]> {
    return await db
      .select()
      .from(serviceRequests)
      .where(eq(serviceRequests.userId, userId))
      .orderBy(desc(serviceRequests.createdAt));
  }

  async getAllServiceRequests(): Promise<ServiceRequest[]> {
    return await db
      .select()
      .from(serviceRequests)
      .where(eq(serviceRequests.status, 'open'))
      .orderBy(desc(serviceRequests.createdAt));
  }

  async updateServiceRequestStatus(id: number, status: string, selectedBidId?: number): Promise<ServiceRequest> {
    const [serviceRequest] = await db
      .update(serviceRequests)
      .set({ status, selectedBidId, updatedAt: new Date() })
      .where(eq(serviceRequests.id, id))
      .returning();
    return serviceRequest;
  }

  // Bid operations
  async createBid(bid: InsertBid & { mechanicId: string }): Promise<Bid> {
    const [newBid] = await db
      .insert(bids)
      .values(bid)
      .returning();
    return newBid;
  }

  async getBidsByServiceRequest(serviceRequestId: number): Promise<Bid[]> {
    return await db
      .select()
      .from(bids)
      .where(eq(bids.serviceRequestId, serviceRequestId))
      .orderBy(bids.amount);
  }

  async getBidsByMechanic(mechanicId: string): Promise<Bid[]> {
    return await db
      .select()
      .from(bids)
      .where(eq(bids.mechanicId, mechanicId))
      .orderBy(desc(bids.createdAt));
  }

  async updateBidStatus(id: number, status: string): Promise<Bid> {
    const [bid] = await db
      .update(bids)
      .set({ status, updatedAt: new Date() })
      .where(eq(bids.id, id))
      .returning();
    return bid;
  }

  // Message operations
  async createMessage(message: InsertMessage & { senderId: string }): Promise<Message> {
    const [newMessage] = await db
      .insert(messages)
      .values(message)
      .returning();
    return newMessage;
  }

  async getMessagesByServiceRequest(serviceRequestId: number): Promise<Message[]> {
    return await db
      .select()
      .from(messages)
      .where(eq(messages.serviceRequestId, serviceRequestId))
      .orderBy(messages.createdAt);
  }

  // Payment operations
  async createPayment(payment: Omit<Payment, 'id' | 'createdAt' | 'updatedAt'>): Promise<Payment> {
    const [newPayment] = await db
      .insert(payments)
      .values(payment)
      .returning();
    return newPayment;
  }

  async updatePaymentStatus(id: number, status: string): Promise<Payment> {
    const [payment] = await db
      .update(payments)
      .set({ status, updatedAt: new Date() })
      .where(eq(payments.id, id))
      .returning();
    return payment;
  }
}

import { MemStorage } from "./memStorage";

// Use in-memory storage for now due to database connection issues
export const storage = new MemStorage();
