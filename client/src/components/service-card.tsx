import { Link } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MapPin, Clock, Car, DollarSign } from "lucide-react";

interface ServiceCardProps {
  serviceRequest: {
    id: number;
    title: string;
    description: string;
    category: string;
    location: string;
    timeline: string;
    vehicleYear?: number;
    vehicleMake?: string;
    vehicleModel?: string;
    status: string;
    createdAt: string;
    bidCount?: number;
  };
  showBidCount?: boolean;
  onBid?: (id: number) => void;
}

export function ServiceCard({ serviceRequest, showBidCount = false, onBid }: ServiceCardProps) {
  const formatCategory = (category: string) => {
    return category.split('-').map(word => 
      word.charAt(0).toUpperCase() + word.slice(1)
    ).join(' ');
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'open':
        return 'default';
      case 'in_progress':
        return 'secondary';
      case 'completed':
        return 'outline';
      case 'cancelled':
        return 'destructive';
      default:
        return 'default';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'open':
        return 'Open';
      case 'in_progress':
        return 'In Progress';
      case 'completed':
        return 'Completed';
      case 'cancelled':
        return 'Cancelled';
      default:
        return status;
    }
  };

  return (
    <Card className="card-hover">
      <CardContent className="p-6">
        <div className="flex justify-between items-start mb-4">
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-1">
              {serviceRequest.title}
            </h3>
            <div className="flex items-center text-sm text-gray-600 space-x-4 mb-3">
              <div className="flex items-center">
                <MapPin className="h-4 w-4 mr-1" />
                <span>{serviceRequest.location}</span>
              </div>
              <div className="flex items-center">
                <Clock className="h-4 w-4 mr-1" />
                <span>{new Date(serviceRequest.createdAt).toLocaleDateString()}</span>
              </div>
            </div>
            <div className="flex items-center space-x-3 mb-3">
              <Badge variant="outline">{formatCategory(serviceRequest.category)}</Badge>
              <Badge variant={getStatusColor(serviceRequest.status)}>
                {getStatusText(serviceRequest.status)}
              </Badge>
            </div>
          </div>
          {showBidCount && serviceRequest.bidCount !== undefined && (
            <div className="ml-4 text-right">
              <div className="bg-accent text-white px-3 py-1 rounded-full text-sm font-semibold">
                {serviceRequest.bidCount} Bids
              </div>
            </div>
          )}
        </div>

        {serviceRequest.vehicleYear && serviceRequest.vehicleMake && serviceRequest.vehicleModel && (
          <div className="flex items-center text-sm text-gray-600 mb-3">
            <Car className="h-4 w-4 mr-2" />
            <span>
              {serviceRequest.vehicleYear} {serviceRequest.vehicleMake} {serviceRequest.vehicleModel}
            </span>
          </div>
        )}

        <p className="text-gray-700 mb-4 line-clamp-2">
          {serviceRequest.description}
        </p>

        <div className="flex items-center justify-between">
          <div className="flex items-center text-sm text-gray-500">
            <span>Timeline: {serviceRequest.timeline}</span>
          </div>
          <div className="flex items-center space-x-2">
            {onBid && serviceRequest.status === 'open' && (
              <Button 
                size="sm" 
                variant="outline"
                onClick={() => onBid(serviceRequest.id)}
              >
                <DollarSign className="h-4 w-4 mr-1" />
                Bid
              </Button>
            )}
            <Button size="sm" asChild>
              <Link href={`/service-requests/${serviceRequest.id}`}>
                View Details
              </Link>
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
