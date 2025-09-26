import { Link, useParams } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ArrowLeft, MapPin, Phone, Star, ShieldCheck, DollarSign, MessageCircle } from "lucide-react";

export default function MechanicProfile() {
  const { id } = useParams();

  const { data: mechanic, isLoading } = useQuery({
    queryKey: ["/api/mechanics", id],
    enabled: !!id,
  });

  if (isLoading || !mechanic) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full" />
      </div>
    );
  }

  const initials = mechanic.firstName && mechanic.lastName 
    ? `${mechanic.firstName[0]}${mechanic.lastName[0]}`
    : mechanic.businessName ? mechanic.businessName[0] : "M";

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center h-16">
            <Button variant="ghost" size="sm" asChild>
              <Link href="/browse-mechanics">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Browse
              </Link>
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Profile */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <div className="flex items-start space-x-4">
                  <Avatar className="w-20 h-20">
                    <AvatarImage src={mechanic.profileImageUrl} alt={mechanic.businessName} />
                    <AvatarFallback>{initials}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <h1 className="text-2xl font-bold text-gray-900 mb-2">
                      {mechanic.businessName || `${mechanic.firstName} ${mechanic.lastName}`}
                    </h1>
                    <div className="flex items-center mb-2">
                      <div className="flex items-center text-yellow-500">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`h-4 w-4 ${
                              i < Math.floor(mechanic.rating || 0) ? "fill-current" : ""
                            }`}
                          />
                        ))}
                      </div>
                      <span className="text-gray-600 text-sm ml-2">
                        {mechanic.rating || "0.0"} ({mechanic.totalReviews || 0} reviews)
                      </span>
                    </div>
                    <div className="flex items-center text-success text-sm mb-4">
                      <ShieldCheck className="h-4 w-4 mr-1" />
                      <span>Verified • Licensed • Insured</span>
                    </div>
                    <div className="flex items-center text-gray-600">
                      <MapPin className="h-4 w-4 mr-2" />
                      <span>{mechanic.address || "Location not specified"}</span>
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {/* Services */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">Services Offered</h3>
                    <div className="flex flex-wrap gap-2">
                      {mechanic.services?.length ? (
                        mechanic.services.map((service: string, index: number) => (
                          <Badge key={index} variant="secondary">
                            {service}
                          </Badge>
                        ))
                      ) : (
                        <p className="text-gray-500">No services listed</p>
                      )}
                    </div>
                  </div>

                  {/* Contact Info */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">Contact Information</h3>
                    <div className="space-y-2">
                      {mechanic.phone && (
                        <div className="flex items-center text-gray-600">
                          <Phone className="h-4 w-4 mr-2" />
                          <span>{mechanic.phone}</span>
                        </div>
                      )}
                      {mechanic.email && (
                        <div className="flex items-center text-gray-600">
                          <span>{mechanic.email}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* License Info */}
                  {mechanic.licenseNumber && (
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-3">License Information</h3>
                      <p className="text-gray-600">License #: {mechanic.licenseNumber}</p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle>Pricing</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center">
                  <div className="text-2xl font-bold text-gray-900 mb-1">
                    ${mechanic.hourlyRate || "75"}/hour
                  </div>
                  <p className="text-sm text-gray-600">Starting rate</p>
                </div>
              </CardContent>
            </Card>

            <Card className="mt-6">
              <CardHeader>
                <CardTitle>Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Button className="w-full">
                  <MessageCircle className="mr-2 h-4 w-4" />
                  Send Message
                </Button>
                <Button variant="outline" className="w-full" asChild>
                  <Link href="/post-service">
                    <DollarSign className="mr-2 h-4 w-4" />
                    Request Service
                  </Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="mt-6">
              <CardHeader>
                <CardTitle>Quick Stats</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Reviews</span>
                    <span className="font-semibold">{mechanic.totalReviews || 0}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Rating</span>
                    <span className="font-semibold">{mechanic.rating || "0.0"}/5.0</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Verified</span>
                    <span className="font-semibold text-success">
                      {mechanic.isVerified ? "Yes" : "No"}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Member Since</span>
                    <span className="font-semibold">
                      {new Date(mechanic.createdAt).getFullYear()}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
