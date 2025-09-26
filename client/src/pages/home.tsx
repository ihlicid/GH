import { useEffect, useState } from "react";
import { Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { isUnauthorizedError } from "@/lib/authUtils";
import { apiRequest } from "@/lib/queryClient";
import { 
  Wrench, 
  Car, 
  Plus, 
  MessageCircle, 
  DollarSign, 
  Clock, 
  User,
  LogOut,
  Settings,
  Search
} from "lucide-react";

export default function Home() {
  const { user, isLoading } = useAuth();
  const { toast } = useToast();
  const [isSetupOpen, setIsSetupOpen] = useState(false);
  const [userType, setUserType] = useState("");
  const [form, setForm] = useState({
    businessName: "",
    licenseNumber: "",
    address: "",
    phone: "",
    services: "",
    hourlyRate: "",
  });

  const { data: serviceRequests, isLoading: isLoadingServices } = useQuery({
    queryKey: ["/api/service-requests"],
    enabled: !!user,
  });

  useEffect(() => {
    if (!isLoading && user && !(user as any).userType) {
      setIsSetupOpen(true);
    }
  }, [user, isLoading]);

  const handleLogout = () => {
    window.location.href = "/api/logout";
  };

  const handleSetupSubmit = async () => {
    try {
      const setupData = {
        userType,
        businessName: form.businessName,
        licenseNumber: form.licenseNumber,
        address: form.address,
        phone: form.phone,
        services: form.services ? form.services.split(",").map(s => s.trim()).filter(Boolean) : [],
        hourlyRate: form.hourlyRate,
      };

      await apiRequest("POST", "/api/user/setup", setupData);
      
      toast({
        title: "Profile Updated",
        description: `Welcome to GarageHub! Your ${userType === 'mechanic' ? 'mechanic business' : 'car owner'} profile has been set up successfully.`,
      });
      
      setIsSetupOpen(false);
      window.location.reload();
    } catch (error: any) {
      if (isUnauthorizedError(error)) {
        toast({
          title: "Unauthorized",
          description: "You are logged out. Logging in again...",
          variant: "destructive",
        });
        setTimeout(() => {
          window.location.href = "/api/login";
        }, 500);
        return;
      }
      
      toast({
        title: "Error",
        description: error.message || "Failed to set up profile",
        variant: "destructive",
      });
    }
  };

  if (isLoading || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Wrench className="text-primary text-2xl mr-3" />
              <span className="text-2xl font-bold text-gray-900">GarageHub</span>
            </div>
            
            <nav className="hidden md:flex items-center space-x-8">
              <Link href="/browse-mechanics" className="text-gray-700 hover:text-primary transition-colors">
                Browse Mechanics
              </Link>
              <Link href="/messages" className="text-gray-700 hover:text-primary transition-colors">
                Messages
              </Link>
            </nav>

            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <img 
                  src={(user as any).profileImageUrl || "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"} 
                  alt="Profile" 
                  className="w-8 h-8 rounded-full object-cover"
                />
                <span className="text-gray-700">{(user as any).firstName || (user as any).email}</span>
              </div>
              <Button variant="ghost" size="sm" onClick={handleLogout}>
                <LogOut className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Profile Setup Dialog */}
      <Dialog open={isSetupOpen} onOpenChange={setIsSetupOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Complete Your Profile</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label htmlFor="userType">I am a:</Label>
              <Select value={userType} onValueChange={setUserType} required>
                <SelectTrigger>
                  <SelectValue placeholder="Select user type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="car_owner">Car Owner</SelectItem>
                  <SelectItem value="mechanic">Mechanic/Workshop</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            {userType === "mechanic" && (
              <div className="space-y-4 border-t pt-4">
                <h4 className="font-medium text-gray-900">Business Information</h4>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="businessName">Business Name*</Label>
                    <Input 
                      id="businessName" 
                      placeholder="Your garage or business name"
                      value={form.businessName || ""}
                      onChange={(e) => setForm({...form, businessName: e.target.value})}
                    />
                  </div>
                  <div>
                    <Label htmlFor="licenseNumber">License Number</Label>
                    <Input 
                      id="licenseNumber" 
                      placeholder="Professional license number"
                      value={form.licenseNumber || ""}
                      onChange={(e) => setForm({...form, licenseNumber: e.target.value})}
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="services">Services Offered*</Label>
                  <Input 
                    id="services" 
                    placeholder="e.g., Oil Changes, Brake Repair, Engine Diagnostics"
                    value={form.services || ""}
                    onChange={(e) => setForm({...form, services: e.target.value})}
                  />
                  <p className="text-xs text-gray-500 mt-1">Separate multiple services with commas</p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="hourlyRate">Hourly Rate*</Label>
                    <Input 
                      id="hourlyRate" 
                      placeholder="e.g., $75"
                      value={form.hourlyRate || ""}
                      onChange={(e) => setForm({...form, hourlyRate: e.target.value})}
                    />
                  </div>
                  <div>
                    <Label htmlFor="phone">Phone Number*</Label>
                    <Input 
                      id="phone" 
                      placeholder="(555) 123-4567"
                      value={form.phone || ""}
                      onChange={(e) => setForm({...form, phone: e.target.value})}
                    />
                  </div>
                </div>
              </div>
            )}
            
            <div>
              <Label htmlFor="address">
                Location* {userType === 'mechanic' ? '(Service Area)' : ''}
              </Label>
              <Input 
                id="address" 
                placeholder="City, State"
                value={form.address || ""}
                onChange={(e) => setForm({...form, address: e.target.value})}
              />
            </div>
            
            <Button 
              onClick={handleSetupSubmit} 
              disabled={!userType || !form.address || (userType === 'mechanic' && (!form.businessName || !form.services || !form.hourlyRate || !form.phone))}
              className="w-full"
            >
              {userType === 'mechanic' ? 'Start Your Mechanic Business' : 'Get Started'}
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Welcome back, {(user as any).firstName || (user as any).email}!
          </h1>
          <p className="text-gray-600">
            {(user as any).userType === "mechanic" 
              ? "Manage your bids and find new service opportunities"
              : "Find trusted mechanics for your automotive needs"
            }
          </p>
        </div>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          {(user as any).userType === "car_owner" ? (
            <>
              <Card className="card-hover cursor-pointer">
                <CardContent className="p-6">
                  <Link href="/post-service" className="block">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-semibold text-gray-900 mb-2">Post Service Request</h3>
                        <p className="text-sm text-gray-600">Get bids from local mechanics</p>
                      </div>
                      <Plus className="h-8 w-8 text-primary" />
                    </div>
                  </Link>
                </CardContent>
              </Card>
              
              <Card className="card-hover cursor-pointer">
                <CardContent className="p-6">
                  <Link href="/browse-mechanics" className="block">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-semibold text-gray-900 mb-2">Browse Mechanics</h3>
                        <p className="text-sm text-gray-600">Find professionals near you</p>
                      </div>
                      <Search className="h-8 w-8 text-primary" />
                    </div>
                  </Link>
                </CardContent>
              </Card>
            </>
          ) : (
            <>
              <Card className="card-hover cursor-pointer">
                <CardContent className="p-6">
                  <Link href="/browse-mechanics" className="block">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-semibold text-gray-900 mb-2">Browse Jobs</h3>
                        <p className="text-sm text-gray-600">Find service opportunities</p>
                      </div>
                      <Search className="h-8 w-8 text-primary" />
                    </div>
                  </Link>
                </CardContent>
              </Card>
            </>
          )}
          
          <Card className="card-hover cursor-pointer">
            <CardContent className="p-6">
              <Link href="/messages" className="block">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">Messages</h3>
                    <p className="text-sm text-gray-600">Chat with mechanics/customers</p>
                  </div>
                  <MessageCircle className="h-8 w-8 text-primary" />
                </div>
              </Link>
            </CardContent>
          </Card>
        </div>

        {/* Service Requests */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Car className="mr-2 h-5 w-5" />
              {(user as any).userType === "car_owner" ? "Your Service Requests" : "Available Service Requests"}
            </CardTitle>
          </CardHeader>
          <CardContent>
            {isLoadingServices ? (
              <div className="text-center py-8">
                <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full mx-auto" />
              </div>
            ) : !(serviceRequests as any)?.length ? (
              <div className="text-center py-8">
                <Car className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600">
                  {(user as any).userType === "car_owner" 
                    ? "No service requests yet. Post your first request to get started!"
                    : "No service requests available at the moment."
                  }
                </p>
                {(user as any).userType === "car_owner" && (
                  <Button asChild className="mt-4">
                    <Link href="/post-service">Post Service Request</Link>
                  </Button>
                )}
              </div>
            ) : (
              <div className="space-y-4">
                {(serviceRequests as any).map((request: any) => (
                  <Card key={request.id} className="card-hover">
                    <CardContent className="p-4">
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <h3 className="font-semibold text-gray-900 mb-2">{request.title}</h3>
                          <p className="text-gray-600 mb-2">{request.description}</p>
                          <div className="flex items-center space-x-4 text-sm text-gray-500">
                            <div className="flex items-center">
                              <Clock className="h-4 w-4 mr-1" />
                              <span>{new Date(request.createdAt).toLocaleDateString()}</span>
                            </div>
                            <div className="flex items-center">
                              <span>{request.location}</span>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Badge variant={request.status === "open" ? "default" : "secondary"}>
                            {request.status}
                          </Badge>
                          <Button asChild size="sm">
                            <Link href={`/service-requests/${request.id}`}>View</Link>
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
