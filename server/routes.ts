import type { Express } from "express";
import { createServer, type Server } from "http";
import { WebSocketServer, WebSocket } from "ws";
import { storage } from "./storage";
import { setupAuth, isAuthenticated } from "./replitAuth";
import { insertServiceRequestSchema, insertBidSchema, insertMessageSchema, bids, users } from "@shared/schema";
import { z } from "zod";
import { db } from "./db";
import { eq } from "drizzle-orm";

// Enhanced WebSocket interface to store room information
interface EnhancedWebSocket extends WebSocket {
  serviceRequestId?: number | null;
}

const PAYSTACK_SECRET_KEY = process.env.PAYSTACK_SECRET_KEY || '';

if (!PAYSTACK_SECRET_KEY) {
  console.warn('Warning: PAYSTACK_SECRET_KEY not found. Payment features will be disabled.');
}

export async function registerRoutes(app: Express): Promise<Server> {
  // Auth middleware
  await setupAuth(app);

  // Auth routes
  app.get('/api/auth/user', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      res.json(user);
    } catch (error) {
      console.error("Error fetching user:", error);
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });

  // User profile setup
  app.post('/api/user/setup', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const { userType, businessName, licenseNumber, address, phone, services, hourlyRate } = req.body;
      
      const userData = {
        id: userId,
        email: req.user.claims.email,
        firstName: req.user.claims.first_name,
        lastName: req.user.claims.last_name,
        profileImageUrl: req.user.claims.profile_image_url,
        userType,
        businessName,
        licenseNumber,
        address,
        phone,
        services,
        hourlyRate,
        updatedAt: new Date(),
      };

      const user = await storage.upsertUser(userData);
      res.json(user);
    } catch (error) {
      console.error("Error updating user profile:", error);
      res.status(500).json({ message: "Failed to update profile" });
    }
  });

  // Service Request routes
  app.post('/api/service-requests', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const requestData = insertServiceRequestSchema.parse(req.body);
      
      const serviceRequest = await storage.createServiceRequest({
        ...requestData,
        userId,
      });
      
      res.json(serviceRequest);
    } catch (error) {
      console.error("Error creating service request:", error);
      res.status(500).json({ message: "Failed to create service request" });
    }
  });

  app.get('/api/service-requests', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      
      if (user?.userType === 'mechanic') {
        const serviceRequests = await storage.getAllServiceRequests();
        res.json(serviceRequests);
      } else {
        const serviceRequests = await storage.getServiceRequestsByUser(userId);
        res.json(serviceRequests);
      }
    } catch (error) {
      console.error("Error fetching service requests:", error);
      res.status(500).json({ message: "Failed to fetch service requests" });
    }
  });

  app.get('/api/service-requests/:id', isAuthenticated, async (req: any, res) => {
    try {
      const id = parseInt(req.params.id);
      const serviceRequest = await storage.getServiceRequest(id);
      
      if (!serviceRequest) {
        return res.status(404).json({ message: "Service request not found" });
      }
      
      res.json(serviceRequest);
    } catch (error) {
      console.error("Error fetching service request:", error);
      res.status(500).json({ message: "Failed to fetch service request" });
    }
  });

  // Bid routes
  app.post('/api/bids', isAuthenticated, async (req: any, res) => {
    try {
      const mechanicId = req.user.claims.sub;
      const bidData = insertBidSchema.parse(req.body);
      
      const bid = await storage.createBid({
        ...bidData,
        mechanicId,
      });
      
      res.json(bid);
    } catch (error) {
      console.error("Error creating bid:", error);
      res.status(500).json({ message: "Failed to create bid" });
    }
  });

  app.get('/api/service-requests/:id/bids', isAuthenticated, async (req: any, res) => {
    try {
      const serviceRequestId = parseInt(req.params.id);
      const bids = await storage.getBidsByServiceRequest(serviceRequestId);
      res.json(bids);
    } catch (error) {
      console.error("Error fetching bids:", error);
      res.status(500).json({ message: "Failed to fetch bids" });
    }
  });

  app.post('/api/bids/:id/accept', isAuthenticated, async (req: any, res) => {
    try {
      const bidId = parseInt(req.params.id);
      const userId = req.user.claims.sub;
      
      // Update bid status
      await storage.updateBidStatus(bidId, 'accepted');
      
      // Get the bid to find the service request
      const allBids = await storage.getBidsByServiceRequest(0); // Get all bids temporarily
      const bid = allBids.find(b => b.id === bidId);
      
      if (bid) {
        // Update service request status
        await storage.updateServiceRequestStatus(bid.serviceRequestId, 'in_progress', bidId);
      }
      
      res.json({ message: "Bid accepted successfully" });
    } catch (error) {
      console.error("Error accepting bid:", error);
      res.status(500).json({ message: "Failed to accept bid" });
    }
  });

  // Mechanic routes
  app.get('/api/mechanics', async (req, res) => {
    try {
      const { location, service } = req.query;
      
      let mechanics;
      if (location) {
        mechanics = await storage.getMechanicsByLocation(location as string);
      } else if (service) {
        mechanics = await storage.getMechanicsByService(service as string);
      } else {
        mechanics = await storage.getMechanicsByLocation(''); // Get all mechanics
      }
      
      res.json(mechanics);
    } catch (error) {
      console.error("Error fetching mechanics:", error);
      res.status(500).json({ message: "Failed to fetch mechanics" });
    }
  });

  app.get('/api/mechanics/:id', async (req, res) => {
    try {
      const mechanic = await storage.getUser(req.params.id);
      
      if (!mechanic || mechanic.userType !== 'mechanic') {
        return res.status(404).json({ message: "Mechanic not found" });
      }
      
      res.json(mechanic);
    } catch (error) {
      console.error("Error fetching mechanic:", error);
      res.status(500).json({ message: "Failed to fetch mechanic" });
    }
  });

  // Message routes
  app.post('/api/messages', isAuthenticated, async (req: any, res) => {
    try {
      const senderId = req.user.claims.sub;
      const messageData = insertMessageSchema.parse(req.body);
      
      const message = await storage.createMessage({
        ...messageData,
        senderId,
      });
      
      // Broadcast to WebSocket clients
      wss.clients.forEach((client) => {
        if (client.readyState === WebSocket.OPEN) {
          client.send(JSON.stringify({
            type: 'new_message',
            message: message,
          }));
        }
      });
      
      res.json(message);
    } catch (error) {
      console.error("Error creating message:", error);
      res.status(500).json({ message: "Failed to create message" });
    }
  });

  app.get('/api/service-requests/:id/messages', isAuthenticated, async (req: any, res) => {
    try {
      const serviceRequestId = parseInt(req.params.id);
      const messages = await storage.getMessagesByServiceRequest(serviceRequestId);
      res.json(messages);
    } catch (error) {
      console.error("Error fetching messages:", error);
      res.status(500).json({ message: "Failed to fetch messages" });
    }
  });

  // Payment routes - Initialize Paystack transaction
  app.post("/api/initialize-payment", isAuthenticated, async (req: any, res) => {
    try {
      if (!PAYSTACK_SECRET_KEY) {
        return res.status(503).json({ 
          message: "Payment service is not configured. Please contact support." 
        });
      }

      const { amount, bidId } = req.body;
      
      if (!amount || !bidId) {
        return res.status(400).json({ message: "Amount and bidId are required" });
      }

      const user = await storage.getUser(req.user.claims.sub);
      if (!user || !user.email) {
        return res.status(400).json({ message: "User email is required for payment" });
      }

      // Initialize Paystack transaction
      const paystackResponse = await fetch("https://api.paystack.co/transaction/initialize", {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${PAYSTACK_SECRET_KEY}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          email: user.email,
          amount: Math.round(amount * 100), // Convert to kobo (smallest currency unit)
          currency: "USD",
          metadata: {
            bidId: bidId.toString(),
            userId: req.user.claims.sub
          },
          callback_url: `${req.protocol}://${req.get('host')}/api/payment-callback`
        })
      });

      const paystackData = await paystackResponse.json();

      if (!paystackData.status) {
        throw new Error(paystackData.message || "Failed to initialize payment");
      }

      res.json({ 
        authorization_url: paystackData.data.authorization_url,
        access_code: paystackData.data.access_code,
        reference: paystackData.data.reference
      });
    } catch (error: any) {
      console.error("Payment initialization error:", error);
      res.status(500).json({ message: "Error initializing payment: " + error.message });
    }
  });

  // Payment verification callback
  app.get("/api/payment-callback", async (req, res) => {
    try {
      if (!PAYSTACK_SECRET_KEY) {
        return res.redirect("/payment-failed?error=service_unavailable");
      }

      const { reference } = req.query;

      if (!reference) {
        return res.redirect("/payment-failed");
      }

      // Verify payment with Paystack
      const verifyResponse = await fetch(`https://api.paystack.co/transaction/verify/${reference}`, {
        headers: {
          "Authorization": `Bearer ${PAYSTACK_SECRET_KEY}`
        }
      });

      const verifyData = await verifyResponse.json();

      if (verifyData.status && verifyData.data.status === "success") {
        // Payment successful - update bid status or handle success logic
        const bidId = verifyData.data.metadata.bidId;
        // You can add logic here to update the service request status
        
        res.redirect("/payment-success");
      } else {
        res.redirect("/payment-failed");
      }
    } catch (error: any) {
      console.error("Payment verification error:", error);
      res.redirect("/payment-failed");
    }
  });

  const httpServer = createServer(app);

  // WebSocket server for real-time messaging
  const wss = new WebSocketServer({ server: httpServer, path: '/ws' });

  wss.on('connection', (ws: EnhancedWebSocket) => {
    console.log('Client connected to WebSocket');
    
    ws.on('message', (message) => {
      try {
        const data = JSON.parse(message.toString());
        
        // Handle different message types
        switch (data.type) {
          case 'join_room':
            // Join specific service request room
            ws.serviceRequestId = data.serviceRequestId;
            break;
          case 'leave_room':
            // Leave current room
            ws.serviceRequestId = null;
            break;
        }
      } catch (error) {
        console.error('Error handling WebSocket message:', error);
      }
    });
    
    ws.on('close', () => {
      console.log('Client disconnected from WebSocket');
    });
  });

  return httpServer;
}
