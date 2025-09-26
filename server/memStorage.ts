import {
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
import type { IStorage } from "./storage";

// In-memory storage implementation for development
export class MemStorage implements IStorage {
  private users: Map<string, User> = new Map();
  private serviceRequests: Map<number, ServiceRequest & { userId: string }> = new Map();
  private bids: Map<number, Bid & { mechanicId: string }> = new Map();
  private messages: Map<number, Message & { senderId: string }> = new Map();
  private payments: Map<number, Payment> = new Map();
  
  private nextServiceRequestId = 1;
  private nextBidId = 1;
  private nextMessageId = 1;
  private nextPaymentId = 1;

  // User operations
  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const now = new Date();
    const existingUser = this.users.get(userData.id);
    const user: User = {
      id: userData.id,
      userType: userData.userType,
      email: userData.email ?? null,
      firstName: userData.firstName ?? null,
      lastName: userData.lastName ?? null,
      profileImageUrl: userData.profileImageUrl ?? null,
      businessName: userData.businessName ?? null,
      licenseNumber: userData.licenseNumber ?? null,
      address: userData.address ?? null,
      phone: userData.phone ?? null,
      services: userData.services ?? null,
      hourlyRate: userData.hourlyRate ?? null,
      createdAt: existingUser?.createdAt ?? now,
      updatedAt: now,
      isVerified: existingUser?.isVerified ?? false,
      rating: existingUser?.rating ?? "0",
      totalReviews: existingUser?.totalReviews ?? 0,
      stripeCustomerId: existingUser?.stripeCustomerId ?? null,
      stripeConnectId: existingUser?.stripeConnectId ?? null,
    };
    this.users.set(userData.id, user);
    return user;
  }

  async getMechanicsByLocation(location: string): Promise<User[]> {
    return Array.from(this.users.values()).filter(
      user => user.userType === 'mechanic' && 
      (location === '' || (user.address && user.address.toLowerCase().includes(location.toLowerCase())))
    ).sort((a, b) => parseFloat(b.rating || '0') - parseFloat(a.rating || '0'));
  }

  async getMechanicsByService(service: string): Promise<User[]> {
    return Array.from(this.users.values()).filter(
      user => user.userType === 'mechanic' && 
      user.services && user.services.some(s => s.toLowerCase().includes(service.toLowerCase()))
    ).sort((a, b) => parseFloat(b.rating || '0') - parseFloat(a.rating || '0'));
  }

  // Service Request operations
  async createServiceRequest(request: InsertServiceRequest & { userId: string }): Promise<ServiceRequest> {
    const now = new Date();
    const serviceRequest: ServiceRequest = {
      id: this.nextServiceRequestId++,
      userId: request.userId,
      title: request.title,
      description: request.description,
      category: request.category,
      vehicleYear: request.vehicleYear ?? null,
      vehicleMake: request.vehicleMake ?? null,
      vehicleModel: request.vehicleModel ?? null,
      location: request.location,
      timeline: request.timeline,
      status: request.status ?? "open",
      selectedBidId: null,
      createdAt: now,
      updatedAt: now,
    };
    this.serviceRequests.set(serviceRequest.id, serviceRequest as any);
    return serviceRequest;
  }

  async getServiceRequest(id: number): Promise<ServiceRequest | undefined> {
    return this.serviceRequests.get(id);
  }

  async getServiceRequestsByUser(userId: string): Promise<ServiceRequest[]> {
    return Array.from(this.serviceRequests.values())
      .filter(req => req.userId === userId)
      .sort((a, b) => new Date(b.createdAt!).getTime() - new Date(a.createdAt!).getTime());
  }

  async getAllServiceRequests(): Promise<ServiceRequest[]> {
    return Array.from(this.serviceRequests.values())
      .filter(req => req.status === 'open')
      .sort((a, b) => new Date(b.createdAt!).getTime() - new Date(a.createdAt!).getTime());
  }

  async updateServiceRequestStatus(id: number, status: string, selectedBidId?: number): Promise<ServiceRequest> {
    const serviceRequest = this.serviceRequests.get(id);
    if (!serviceRequest) {
      throw new Error(`Service request ${id} not found`);
    }
    
    const updated = {
      ...serviceRequest,
      status,
      selectedBidId: selectedBidId ?? serviceRequest.selectedBidId,
      updatedAt: new Date(),
    };
    
    this.serviceRequests.set(id, updated);
    return updated;
  }

  // Bid operations
  async createBid(bid: InsertBid & { mechanicId: string }): Promise<Bid> {
    const now = new Date();
    const newBid: Bid = {
      id: this.nextBidId++,
      serviceRequestId: bid.serviceRequestId,
      mechanicId: bid.mechanicId,
      amount: bid.amount,
      estimatedHours: bid.estimatedHours,
      description: bid.description,
      startDate: bid.startDate ?? null,
      status: bid.status ?? "pending",
      createdAt: now,
      updatedAt: now,
    };
    this.bids.set(newBid.id, newBid as any);
    return newBid;
  }

  async getBidsByServiceRequest(serviceRequestId: number): Promise<Bid[]> {
    return Array.from(this.bids.values())
      .filter(bid => serviceRequestId === 0 || bid.serviceRequestId === serviceRequestId)
      .sort((a, b) => parseFloat(a.amount) - parseFloat(b.amount));
  }

  async getBidsByMechanic(mechanicId: string): Promise<Bid[]> {
    return Array.from(this.bids.values())
      .filter(bid => bid.mechanicId === mechanicId)
      .sort((a, b) => new Date(b.createdAt!).getTime() - new Date(a.createdAt!).getTime());
  }

  async updateBidStatus(id: number, status: string): Promise<Bid> {
    const bid = this.bids.get(id);
    if (!bid) {
      throw new Error(`Bid ${id} not found`);
    }
    
    const updated = {
      ...bid,
      status,
      updatedAt: new Date(),
    };
    
    this.bids.set(id, updated);
    return updated;
  }

  // Message operations
  async createMessage(message: InsertMessage & { senderId: string }): Promise<Message> {
    const now = new Date();
    const newMessage: Message & { senderId: string } = {
      id: this.nextMessageId++,
      ...message,
      createdAt: now,
    };
    this.messages.set(newMessage.id, newMessage);
    return newMessage;
  }

  async getMessagesByServiceRequest(serviceRequestId: number): Promise<Message[]> {
    return Array.from(this.messages.values())
      .filter(message => message.serviceRequestId === serviceRequestId)
      .sort((a, b) => new Date(a.createdAt!).getTime() - new Date(b.createdAt!).getTime());
  }

  // Payment operations
  async createPayment(payment: Omit<Payment, 'id' | 'createdAt' | 'updatedAt'>): Promise<Payment> {
    const now = new Date();
    const newPayment: Payment = {
      id: this.nextPaymentId++,
      ...payment,
      createdAt: now,
      updatedAt: now,
    };
    this.payments.set(newPayment.id, newPayment);
    return newPayment;
  }

  async updatePaymentStatus(id: number, status: string): Promise<Payment> {
    const payment = this.payments.get(id);
    if (!payment) {
      throw new Error(`Payment ${id} not found`);
    }
    
    const updated = {
      ...payment,
      status,
      updatedAt: new Date(),
    };
    
    this.payments.set(id, updated);
    return updated;
  }
}