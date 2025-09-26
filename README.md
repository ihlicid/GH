# GarageHub - Automotive Service Platform (Updated)

## Overview

GarageHub is a full-stack web application that connects car owners with trusted local mechanics and automotive service providers. The platform enables users to post service requests, receive competitive bids from mechanics, and complete transactions through integrated payment processing. Future-proofing measures include enhanced trust layers, mobile-first optimization, and a scalable, secure backend.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

- **Framework**: React with TypeScript
- **Build Tool**: Vite for fast development and optimized builds
- **Routing**: Wouter for client-side routing
- **State Management**: TanStack Query for server state management
- **UI Components**: Radix UI primitives with shadcn/ui styling system
- **Styling**: Tailwind CSS with custom design tokens
- **Payment Integration**: Paystack and Stripe React components for payment processing
- **Mobile-First Strategy**: Progressive Web App (PWA) support with option to expand into React Native

### Backend Architecture

- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **Authentication**: Flexible authentication strategy (JWT + OpenID Connect, with support for Auth0/Supabase)
- **Session Management**: Redis-backed sessions for scalability
- **Real-time Communication**: WebSocket support with Redis Pub/Sub for distributed messaging
- **API Design**: RESTful endpoints with structured error handling
- **Monitoring & Security**: Sentry for error tracking, rate limiting, CSRF/XSS protection, audit logging

### Data Storage

- **Primary Database**: PostgreSQL with Neon serverless driver
- **ORM**: Drizzle ORM for type-safe database operations
- **Schema Management**: Drizzle Kit for migrations and schema changes
- **Session Storage**: Redis for scalability

## Key Components

### User Management

- **Authentication**: OpenID Connect / JWT-based auth
- **User Types**: Car owners, mechanics, and potential fleet/enterprise clients
- **Profile Management**: Business verification and KYC integration
- **Authorization**: Role-based access control for different user types

### Service Request System

- **Service Posting**: Car owners can create detailed service requests
- **Bidding System**: Mechanics can submit competitive bids
- **AI Matching (Future)**: Intelligent recommendation of mechanics based on past performance and proximity
- **Status Management**: Tracking from open to completed requests
- **Communication**: Real-time messaging between parties

### Payment Processing

- **Payment Providers**: Paystack (primary) + Stripe/Flutterwave (redundancy)
- **Payment Flow**: Escrow-based payment system to hold funds until service confirmation
- **Payment Tracking**: Complete transaction history
- **Dispute Resolution**: Mediator workflow for failed jobs or disputes
- **Payment Pages**: Success and failure result pages for user feedback

### Real-time Features

- **WebSocket Server**: Live messaging and notifications
- **Message Threading**: Organized conversations per service request
- **Status Updates**: Real-time bid and request status changes

## Data Flow

### Service Request Flow

1. Car owner creates service request with vehicle and job details.
2. System broadcasts request to qualified mechanics.
3. Mechanics submit bids with pricing and timeline.
4. Car owner reviews and accepts preferred bid.
5. Escrow payment processing initiates upon acceptance.
6. Real-time messaging enables coordination.
7. Service completion triggers payment release.
8. Review and rating flow builds trust and reputation.

### Authentication Flow

1. User initiates login through supported provider (Auth0, Supabase, Replit Auth, etc.).
2. OAuth2/JWT flow handles authentication.
3. Redis-backed session established.
4. User profile setup with KYC if required.
5. Role-based routing and feature access enabled.

### Payment Flow

1. Service acceptance triggers escrow payment initialization request.
2. Payment initialized with Paystack/Stripe API.
3. User redirected to secure payment page (or embedded checkout).
4. Payment completion verified via webhook callback.
5. Payment held in escrow until service confirmation.
6. Dispute resolution flow available if necessary.

## External Dependencies

### Authentication & Identity

- **Auth0 / Supabase / OpenID Connect**: Flexible identity provider strategy
- **Session Management**: Redis-backed session storage
- **KYC**: Third-party verification APIs for mechanic onboarding

### Payment Processing

- **Paystack + Stripe + Flutterwave**: Payment redundancy
- **Escrow Payment API**: Funds held until job completion
- **Dispute Resolution API**: Mediator process integration

### Database & Storage

- **Neon**: Serverless PostgreSQL hosting
- **Drizzle**: Type-safe database operations
- **Redis**: Session and Pub/Sub support for scaling real-time systems

### Development Tools

- **Vite**: Development server and build tool
- **TanStack Query**: Server state management
- **Radix UI**: Accessible component primitives
- **Tailwind CSS**: Utility-first styling
- **Sentry**: Error monitoring and alerting

## Deployment Strategy

### Development Environment

- **Hot Reload**: Vite development server with HMR
- **Database**: Local PostgreSQL with Neon connection
- **Authentication**: Development setup with Auth0/Supabase
- **Payment Testing**: Sandbox modes for Paystack/Stripe/Flutterwave
- **Monitoring**: Local Sentry configuration

### Production Build

- **Frontend**: Vite production build to static assets
- **Backend**: ESBuild compilation for Node.js runtime
- **Database**: Neon serverless PostgreSQL
- **Sessions**: Redis-backed session persistence
- **Monitoring**: Sentry + CI/CD pipelines for observability
- **Environment**: Production-grade environment variables and secrets management

## Architecture Decisions

### Database Choice

- **Selected**: PostgreSQL with Drizzle ORM
- **Rationale**: Relational data structure suits user relationships, service requests, and bidding system
- **Benefits**: ACID compliance, strong consistency, mature ecosystem
- **Trade-offs**: More complex than NoSQL but provides data integrity

### Authentication Strategy

- **Selected**: JWT-based auth with flexible providers
- **Rationale**: Avoid lock-in to Replit Auth, allow scaling
- **Benefits**: Secure, portable authentication
- **Trade-offs**: Slightly more setup overhead than platform-native solutions

### Payment Processing

- **Selected**: Paystack + Stripe/Flutterwave redundancy
- **Rationale**: Ensure reliability and coverage
- **Benefits**: Escrow support, redundancy, compliance
- **Trade-offs**: Transaction fees and complexity of multiple integrations

### Real-time Communication

- **Selected**: WebSockets with Redis Pub/Sub
- **Rationale**: Scalability for concurrent users
- **Benefits**: Low latency, reliable scaling
- **Trade-offs**: Infrastructure complexity

---

# ITA (Internal Technical Audit) Checklist for GarageHub

### ✅ Architecture

- [ ] Frontend built with React + Vite + Tailwind (PWA ready)
- [ ] Backend Node.js + Express + TypeScript
- [ ] Redis integration for sessions and Pub/Sub
- [ ] PostgreSQL + Drizzle ORM
- [ ] WebSockets for real-time communication

### ✅ Security

- [ ] JWT-based auth with OpenID Connect (Auth0/Supabase)
- [ ] KYC onboarding for mechanics
- [ ] Rate limiting & CSRF/XSS protection
- [ ] Secure cookie/session flags
- [ ] Audit logging enabled
- [ ] Error monitoring via Sentry

### ✅ Payments

- [ ] Paystack integration
- [ ] Stripe/Flutterwave backup integration
- [ ] Escrow system in place
- [ ] Dispute resolution workflow
- [ ] Payment success/failure feedback pages

### ✅ Trust & Reliability

- [ ] Review and rating system
- [ ] Escrow release only after service confirmation
- [ ] Mediator-based dispute resolution
- [ ] Mechanic verification (KYC)
- [ ] Monitoring and observability stack

### ✅ Scalability

- [ ] Redis-backed session management
- [ ] WebSocket scaling with Redis Pub/Sub
- [ ] CI/CD pipelines for automated deployment
- [ ] Mobile-first optimization (PWA/React Native)

### ✅ Business Extensions (Future Roadmap)

- [ ] Spare parts marketplace integration
- [ ] AI-driven mechanic matching
- [ ] Enterprise support for fleets/insurance
- [ ] Subscription maintenance plans
