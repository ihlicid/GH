import { useState } from "react";
import { Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ArrowLeft, Search, MapPin, Star, ShieldCheck, DollarSign } from "lucide-react";
import { MechanicCard } from "@/components/mechanic-card";

export default function BrowseMechanics() {
  const { user } = useAuth();
  const [searchLocation, setSearchLocation] = useState("");
  const [searchService, setSearchService] = useState("");

  const { data: mechanics, isLoading } = useQuery({
    queryKey: ["/api/mechanics", { location: searchLocation, service: searchService }],
    queryFn: async ({ queryKey }) => {
      const [path, params] = queryKey;
      const searchParams = new URLSearchParams();
      
      if (params.location) searchParams.append("location", params.location);
      if (params.service) searchParams.append("service", params.service);
      
      const url = searchParams.toString() ? `${path}?${searchParams}` : path;
      const response = await fetch(url);
      return response.json();
    },
  });

  const { data: serviceRequests } = useQuery({
    queryKey: ["/api/service-requests"],
    enabled: user?.userType === "mechanic",
  });

  const handleSearch = () => {
    // Trigger refetch with new search parameters
    // This will automatically happen due to the queryKey dependency
  };

  if (user?.userType === "mechanic") {
    return (
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <header className="bg-white shadow-sm border-b">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center h-16">
              <Button variant="ghost" size="sm" asChild>
                <Link href="/">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back to Dashboard
                </Link>
              </Button>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Available Service Requests</h1>
            <p className="text-gray-600">Browse and bid on service requests from car owners</p>
          </div>

          {/* Search and Filters */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Search className="mr-2 h-5 w-5" />
                Search & Filter
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
                  <Input
                    placeholder="Enter location"
                    value={searchLocation}
                    onChange={(e) => setSearchLocation(e.target.value)}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Service Type</label>
                  <Select value={searchService} onValueChange={setSearchService}>
                    <SelectTrigger>
                      <SelectValue placeholder="All services" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="">All services</SelectItem>
                      <SelectItem value="oil-change">Oil Change</SelectItem>
                      <SelectItem value="brake-repair">Brake Repair</SelectItem>
                      <SelectItem value="battery-service">Battery Service</SelectItem>
                      <SelectItem value="diagnostics">Diagnostics</SelectItem>
                      <SelectItem value="ac-repair">AC Repair</SelectItem>
                      <SelectItem value="tire-service">Tire Service</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex items-end">
                  <Button onClick={handleSearch} className="w-full">
                    <Search className="mr-2 h-4 w-4" />
                    Search
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Service Requests */}
          {isLoading ? (
            <div className="text-center py-8">
              <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full mx-auto" />
            </div>
          ) : !serviceRequests?.length ? (
            <div className="text-center py-8">
              <Search className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600">No service requests available at the moment.</p>
            </div>
          ) : (
            <div className="grid gap-6">
              {serviceRequests.map((request: any) => (
                <Card key={request.id} className="card-hover">
                  <CardContent className="p-6">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="text-xl font-semibold text-gray-900 mb-2">{request.title}</h3>
                        <div className="flex items-center text-sm text-gray-600 space-x-4 mb-2">
                          <div className="flex items-center">
                            <MapPin className="h-4 w-4 mr-1" />
                            <span>{request.location}</span>
                          </div>
                          <div className="flex items-center">
                            <span>{request.vehicleYear} {request.vehicleMake} {request.vehicleModel}</span>
                          </div>
                        </div>
                        <Badge variant="outline">{request.category}</Badge>
                      </div>
                      <div className="text-right">
                        <Badge variant={request.status === "open" ? "default" : "secondary"}>
                          {request.status}
                        </Badge>
                      </div>
                    </div>
                    
                    <p className="text-gray-700 mb-4">{request.description}</p>
                    
                    <div className="flex justify-between items-center">
                      <div className="flex items-center text-sm text-gray-500">
                        <span>Timeline: {request.timeline}</span>
                      </div>
                      <Button asChild>
                        <Link href={`/service-requests/${request.id}`}>View & Bid</Link>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center h-16">
            <Button variant="ghost" size="sm" asChild>
              <Link href="/">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Dashboard
              </Link>
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Browse Mechanics</h1>
          <p className="text-gray-600">Find trusted automotive professionals in your area</p>
        </div>

        {/* Search and Filters */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Search className="mr-2 h-5 w-5" />
              Search & Filter
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
                <Input
                  placeholder="Enter location"
                  value={searchLocation}
                  onChange={(e) => setSearchLocation(e.target.value)}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Service Type</label>
                <Select value={searchService} onValueChange={setSearchService}>
                  <SelectTrigger>
                    <SelectValue placeholder="All services" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="">All services</SelectItem>
                    <SelectItem value="oil-change">Oil Change</SelectItem>
                    <SelectItem value="brake-repair">Brake Repair</SelectItem>
                    <SelectItem value="battery-service">Battery Service</SelectItem>
                    <SelectItem value="diagnostics">Diagnostics</SelectItem>
                    <SelectItem value="ac-repair">AC Repair</SelectItem>
                    <SelectItem value="tire-service">Tire Service</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex items-end">
                <Button onClick={handleSearch} className="w-full">
                  <Search className="mr-2 h-4 w-4" />
                  Search
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Mechanics Grid */}
        {isLoading ? (
          <div className="text-center py-8">
            <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full mx-auto" />
          </div>
        ) : !mechanics?.length ? (
          <div className="text-center py-8">
            <Search className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600">No mechanics found. Try adjusting your search criteria.</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {mechanics.map((mechanic: any) => (
              <MechanicCard key={mechanic.id} mechanic={mechanic} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
