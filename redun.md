# GarageHub - Automotive Service Platform

## Overview

GarageHub is a full-stack web application that connects car owners with trusted local mechanics and automotive service providers. The platform enables users to post service requests, receive competitive bids from mechanics, and complete transactions through integrated payment processing.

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
- **Payment Integration**: Stripe React components for payment processing

### Backend Architecture

- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **Authentication**: Replit Auth with OpenID Connect
- **Session Management**: Express sessions with PostgreSQL storage
- **Real-time Communication**: WebSocket support for messaging
- **API Design**: RESTful endpoints with structured error handling

### Data Storage

- **Primary Database**: PostgreSQL with Neon serverless driver
- **ORM**: Drizzle ORM for type-safe database operations
- **Schema Management**: Drizzle Kit for migrations and schema changes
- **Session Storage**: PostgreSQL table for session persistence

## Key Components

### User Management

- **Authentication**: Replit Auth integration with OAuth2/OpenID Connect
- **User Types**: Car owners and mechanics with different capabilities
- **Profile Management**: Setup flow for business information and verification
- **Authorization**: Role-based access control for different user types

### Service Request System

- **Service Posting**: Car owners can create detailed service requests
- **Bidding System**: Mechanics can submit competitive bids
- **Status Management**: Tracking from open to completed requests
- **Communication**: Real-time messaging between parties

### Payment Processing

- **Payment Provider**: Paystack integration for secure transactions
- **Payment Flow**: Redirect-based payment system with callback verification
- **Payment Tracking**: Complete transaction history
- **Payment Pages**: Success and failure result pages for user feedback

### Real-time Features

- **WebSocket Server**: Live messaging and notifications
- **Message Threading**: Organized conversations per service request
- **Status Updates**: Real-time bid and request status changes

## Data Flow

### Service Request Flow

1. Car owner creates service request with vehicle and job details
2. System broadcasts request to qualified mechanics
3. Mechanics submit bids with pricing and timeline
4. Car owner reviews and accepts preferred bid
5. Payment processing initiates upon acceptance
6. Real-time messaging enables coordination
7. Service completion triggers payment release

### Authentication Flow

1. User initiates login through Replit Auth
2. OAuth2 flow handles authentication with OpenID Connect
3. Session established with PostgreSQL storage
4. User profile setup for new users
5. Role-based routing and feature access

### Payment Flow

1. Service acceptance triggers payment initialization request
2. Paystack transaction initialized with user email and bid details
3. User redirected to secure Paystack payment page
4. Payment completion verified via callback webhook
5. User redirected to success/failure page based on payment status

## External Dependencies

### Authentication & Identity

- **Replit Auth**: Primary authentication provider
- **OpenID Connect**: Identity protocol implementation
- **Session Management**: PostgreSQL-backed session storage

### Payment Processing

- **Paystack**: Payment processing and merchant services
- **Payment API**: RESTful API integration for transaction management
- **Redirect Flow**: Secure payment page redirection with callback verification

### Database & Storage

- **Neon**: Serverless PostgreSQL hosting
- **Drizzle**: Type-safe database operations
- **Connection Pooling**: Efficient database connections

### Development Tools

- **Vite**: Fast development server and build tool
- **TanStack Query**: Server state management
- **Radix UI**: Accessible component primitives
- **Tailwind CSS**: Utility-first styling

## Deployment Strategy

### Development Environment

- **Hot Reload**: Vite development server with HMR
- **Database**: Local PostgreSQL with Neon connection
- **Authentication**: Replit Auth development configuration
- **Payment Testing**: Paystack test mode integration

### Production Build

- **Frontend**: Vite production build to static assets
- **Backend**: ESBuild compilation for Node.js runtime
- **Database**: Neon serverless PostgreSQL
- **Sessions**: PostgreSQL session table
- **Environment**: Production environment variables

### Architecture Decisions

#### Database Choice

- **Selected**: PostgreSQL with Drizzle ORM
- **Rationale**: Relational data structure suits user relationships, service requests, and bidding system
- **Benefits**: ACID compliance, strong consistency, mature ecosystem
- **Trade-offs**: More complex than NoSQL but provides data integrity

#### Authentication Strategy

- **Selected**: Replit Auth with OpenID Connect
- **Rationale**: Integrated platform authentication reduces complexity
- **Benefits**: Secure, maintained authentication flow
- **Trade-offs**: Platform dependency but simplified user management

#### Payment Processing

- **Selected**: Paystack with Connect for marketplace
- **Rationale**: Industry standard with marketplace support
- **Benefits**: Secure, compliant, feature-rich payment system
- **Trade-offs**: Transaction fees but comprehensive payment solution

#### Real-time Communication

- **Selected**: WebSocket implementation
- **Rationale**: Direct messaging requirements between users
- **Benefits**: Low latency, real-time updates
- **Trade-offs**: Connection management complexity but essential for UX
