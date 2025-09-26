import { Link } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { MapPin, Star, ShieldCheck, DollarSign, MessageCircle } from "lucide-react";

interface MechanicCardProps {
  mechanic: {
    id: string;
    businessName?: string;
    firstName?: string;
    lastName?: string;
    profileImageUrl?: string;
    address?: string;
    phone?: string;
    services?: string[];
    hourlyRate?: string;
    rating?: string;
    totalReviews?: number;
    isVerified?: boolean;
  };
}

export function MechanicCard({ mechanic }: MechanicCardProps) {
  const displayName = mechanic.businessName || `${mechanic.firstName || ''} ${mechanic.lastName || ''}`.trim();
  const initials = mechanic.businessName 
    ? mechanic.businessName.substring(0, 2).toUpperCase()
    : mechanic.firstName && mechanic.lastName
      ? `${mechanic.firstName[0]}${mechanic.lastName[0]}`
      : "M";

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

  return (
    <Card className="card-hover">
      <CardContent className="p-6">
        <div className="flex items-start space-x-4 mb-4">
          <Avatar className="w-16 h-16">
            <AvatarImage src={mechanic.profileImageUrl} alt={displayName} />
            <AvatarFallback>{initials}</AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <h3 className="font-semibold text-gray-900 mb-2">{displayName}</h3>
            <div className="flex items-center mb-2">
              <div className="flex items-center">
                {renderStars(parseFloat(mechanic.rating || "0"))}
              </div>
              <span className="text-gray-600 text-sm ml-2">
                {mechanic.rating || "0.0"} ({mechanic.totalReviews || 0} reviews)
              </span>
            </div>
            {mechanic.isVerified && (
              <div className="flex items-center text-success text-sm mb-2">
                <ShieldCheck className="h-4 w-4 mr-1" />
                <span>Verified • Licensed • Insured</span>
              </div>
            )}
          </div>
        </div>

        {mechanic.address && (
          <div className="flex items-center text-sm text-gray-600 mb-3">
            <MapPin className="h-4 w-4 mr-2" />
            <span>{mechanic.address}</span>
          </div>
        )}

        {mechanic.services && mechanic.services.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-4">
            {mechanic.services.slice(0, 3).map((service, index) => (
              <Badge key={index} variant="secondary" className="text-xs">
                {service}
              </Badge>
            ))}
            {mechanic.services.length > 3 && (
              <Badge variant="outline" className="text-xs">
                +{mechanic.services.length - 3} more
              </Badge>
            )}
          </div>
        )}

        <div className="flex items-center justify-between">
          <div className="text-sm text-gray-500">
            <span>Starting at ${mechanic.hourlyRate || "75"}/hour</span>
          </div>
          <div className="flex items-center space-x-2">
            <Button size="sm" variant="outline">
              <MessageCircle className="h-4 w-4 mr-1" />
              Message
            </Button>
            <Button size="sm" asChild>
              <Link href={`/mechanics/${mechanic.id}`}>
                View Profile
              </Link>
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
