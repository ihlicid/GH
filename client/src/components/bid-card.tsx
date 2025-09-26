import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Star, Calendar, Clock, MessageCircle, DollarSign } from "lucide-react";

interface BidCardProps {
  bid: {
    id: number;
    mechanicId: string;
    amount: string;
    estimatedHours: string;
    description: string;
    startDate?: string;
    status: string;
    createdAt: string;
    mechanic?: {
      id: string;
      businessName?: string;
      firstName?: string;
      lastName?: string;
      profileImageUrl?: string;
      rating?: string;
      totalReviews?: number;
      isVerified?: boolean;
    };
  };
  isOwner: boolean;
  onAccept: (bidId: number) => void;
}

export function BidCard({ bid, isOwner, onAccept }: BidCardProps) {
  const mechanic = bid.mechanic;
  const displayName = mechanic?.businessName || 
    `${mechanic?.firstName || ''} ${mechanic?.lastName || ''}`.trim() || 
    "Professional Mechanic";
  
  const initials = mechanic?.businessName 
    ? mechanic.businessName.substring(0, 2).toUpperCase()
    : mechanic?.firstName && mechanic?.lastName
      ? `${mechanic.firstName[0]}${mechanic.lastName[0]}`
      : "PM";

  const renderStars = (rating: number) => {
    return [...Array(5)].map((_, i) => (
      <Star
        key={i}
        className={`h-4 w-4 ${
          i < Math.floor(rating) ? "text-accent fill-current" : "text-gray-300"
        }`}
      />
    ));
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'accepted':
        return 'default';
      case 'rejected':
        return 'destructive';
      case 'pending':
      default:
        return 'secondary';
    }
  };

  const isAccepted = bid.status === 'accepted';
  const isBestValue = !isAccepted && parseFloat(bid.amount) < 300; // Simple logic for demo

  return (
    <Card className={`relative ${isAccepted ? 'border-success border-2' : isBestValue ? 'border-success border-2' : 'border-gray-200'}`}>
      {isBestValue && !isAccepted && (
        <div className="absolute top-4 right-4 bg-success text-white px-3 py-1 rounded-full text-sm font-semibold">
          Best Value
        </div>
      )}
      {isAccepted && (
        <div className="absolute top-4 right-4 bg-success text-white px-3 py-1 rounded-full text-sm font-semibold">
          Accepted
        </div>
      )}
      
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-4">
            <Avatar className="w-12 h-12">
              <AvatarImage src={mechanic?.profileImageUrl} alt={displayName} />
              <AvatarFallback>{initials}</AvatarFallback>
            </Avatar>
            <div>
              <h4 className="font-semibold text-gray-900">{displayName}</h4>
              {mechanic && (
                <div className="flex items-center">
                  <div className="flex items-center">
                    {renderStars(parseFloat(mechanic.rating || "0"))}
                  </div>
                  <span className="text-gray-600 text-sm ml-2">
                    {mechanic.rating || "0.0"} ({mechanic.totalReviews || 0})
                  </span>
                </div>
              )}
            </div>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold text-gray-900">${bid.amount}</div>
            <div className="text-sm text-gray-600">{bid.estimatedHours} hours</div>
          </div>
        </div>

        <p className="text-gray-700 mb-4">{bid.description}</p>

        <div className="flex items-center justify-between">
          <div className="flex items-center text-sm text-gray-600 space-x-4">
            {bid.startDate && (
              <div className="flex items-center">
                <Calendar className="h-4 w-4 mr-1" />
                <span>Can start: {new Date(bid.startDate).toLocaleDateString()}</span>
              </div>
            )}
            <Badge variant={getStatusColor(bid.status)}>
              {bid.status}
            </Badge>
          </div>
          
          {isOwner && bid.status === 'pending' && (
            <div className="flex space-x-3">
              <Button size="sm" variant="outline">
                <MessageCircle className="h-4 w-4 mr-1" />
                Message
              </Button>
              <Button size="sm" onClick={() => onAccept(bid.id)}>
                Accept Bid
              </Button>
            </div>
          )}
          
          {!isOwner && (
            <div className="flex space-x-3">
              <Button size="sm" variant="outline">
                <MessageCircle className="h-4 w-4 mr-1" />
                Message
              </Button>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
