import { useState } from "react";
import { Link, useParams } from "wouter";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { isUnauthorizedError } from "@/lib/authUtils";
import { apiRequest } from "@/lib/queryClient";
import { ArrowLeft, Calendar, MapPin, Car, Clock, DollarSign, Star, ShieldCheck, MessageCircle } from "lucide-react";
import { BidCard } from "@/components/bid-card";

export default function ServiceDetails() {
  const { id } = useParams();
  const { user } = useAuth();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [isBidDialogOpen, setIsBidDialogOpen] = useState(false);

  const { data: serviceRequest, isLoading } = useQuery({
    queryKey: ["/api/service-requests", id],
    enabled: !!id,
  });

  const { data: bids, isLoading: isLoadingBids } = useQuery({
    queryKey: ["/api/service-requests", id, "bids"],
    enabled: !!id,
  });

  const submitBid = useMutation({
    mutationFn: async (bidData: any) => {
      const response = await apiRequest("POST", "/api/bids", bidData);
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Bid Submitted",
        description: "Your bid has been submitted successfully!",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/service-requests", id, "bids"] });
      setIsBidDialogOpen(false);
    },
    onError: (error: any) => {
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
        description: error.message || "Failed to submit bid",
        variant: "destructive",
      });
    },
  });

  const acceptBid = useMutation({
    mutationFn: async (bidId: number) => {
      const response = await apiRequest("POST", `/api/bids/${bidId}/accept`);
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Bid Accepted",
        description: "The bid has been accepted successfully!",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/service-requests", id] });
      queryClient.invalidateQueries({ queryKey: ["/api/service-requests", id, "bids"] });
    },
    onError: (error: any) => {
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
        description: error.message || "Failed to accept bid",
        variant: "destructive",
      });
    },
  });

  const handleBidSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    
    const bidData = {
      serviceRequestId: parseInt(id!),
      amount: parseFloat(formData.get("amount") as string),
      estimatedHours: parseFloat(formData.get("estimatedHours") as string),
      description: formData.get("description") as string,
      startDate: formData.get("startDate") as string,
    };

    submitBid.mutate(bidData);
  };

  const handleAcceptBid = (bidId: number) => {
    acceptBid.mutate(bidId);
  };

  if (isLoading || !serviceRequest) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full" />
      </div>
    );
  }

  const isOwner = user?.id === serviceRequest.userId;
  const canBid = user?.userType === "mechanic" && serviceRequest.status === "open";
  const userHasBid = bids?.some((bid: any) => bid.mechanicId === user?.id);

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
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Service Request Details */}
          <div className="lg:col-span-2">
            <Card className="mb-8">
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-2xl mb-2">{serviceRequest.title}</CardTitle>
                    <div className="flex items-center space-x-4 text-sm text-gray-600 mb-4">
                      <div className="flex items-center">
                        <MapPin className="h-4 w-4 mr-1" />
                        <span>{serviceRequest.location}</span>
                      </div>
                      <div className="flex items-center">
                        <Calendar className="h-4 w-4 mr-1" />
                        <span>{new Date(serviceRequest.createdAt).toLocaleDateString()}</span>
                      </div>
                    </div>
                  </div>
                  <Badge variant={serviceRequest.status === "open" ? "default" : "secondary"}>
                    {serviceRequest.status}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Vehicle Information</h4>
                    <div className="flex items-center space-x-4 text-gray-600">
                      <Car className="h-4 w-4" />
                      <span>{serviceRequest.vehicleYear} {serviceRequest.vehicleMake} {serviceRequest.vehicleModel}</span>
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Description</h4>
                    <p className="text-gray-700">{serviceRequest.description}</p>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Timeline</h4>
                    <div className="flex items-center text-gray-600">
                      <Clock className="h-4 w-4 mr-2" />
                      <span>Preferred: {serviceRequest.timeline}</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Bids Section */}
            <Card>
              <CardHeader>
                <div className="flex justify-between items-center">
                  <CardTitle className="flex items-center">
                    <DollarSign className="mr-2 h-5 w-5" />
                    Bids ({bids?.length || 0})
                  </CardTitle>
                  {canBid && !userHasBid && (
                    <Dialog open={isBidDialogOpen} onOpenChange={setIsBidDialogOpen}>
                      <DialogTrigger asChild>
                        <Button>Submit Bid</Button>
                      </DialogTrigger>
                      <DialogContent className="sm:max-w-[500px]">
                        <DialogHeader>
                          <DialogTitle>Submit Your Bid</DialogTitle>
                        </DialogHeader>
                        <form onSubmit={handleBidSubmit} className="space-y-4">
                          <div>
                            <Label htmlFor="amount">Total Amount ($)</Label>
                            <Input 
                              id="amount"
                              name="amount"
                              type="number"
                              step="0.01"
                              placeholder="250.00"
                              required
                            />
                          </div>
                          <div>
                            <Label htmlFor="estimatedHours">Estimated Hours</Label>
                            <Input 
                              id="estimatedHours"
                              name="estimatedHours"
                              type="number"
                              step="0.5"
                              placeholder="2.5"
                              required
                            />
                          </div>
                          <div>
                            <Label htmlFor="startDate">Can Start Date</Label>
                            <Input 
                              id="startDate"
                              name="startDate"
                              type="date"
                              required
                            />
                          </div>
                          <div>
                            <Label htmlFor="description">Description</Label>
                            <Textarea 
                              id="description"
                              name="description"
                              placeholder="Describe your approach to this job..."
                              required
                            />
                          </div>
                          <div className="flex justify-end space-x-3">
                            <Button type="button" variant="outline" onClick={() => setIsBidDialogOpen(false)}>
                              Cancel
                            </Button>
                            <Button type="submit" disabled={submitBid.isPending}>
                              {submitBid.isPending ? "Submitting..." : "Submit Bid"}
                            </Button>
                          </div>
                        </form>
                      </DialogContent>
                    </Dialog>
                  )}
                </div>
              </CardHeader>
              <CardContent>
                {isLoadingBids ? (
                  <div className="text-center py-8">
                    <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full mx-auto" />
                  </div>
                ) : !bids?.length ? (
                  <div className="text-center py-8">
                    <DollarSign className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-600">No bids yet. Be the first to submit a bid!</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {bids.map((bid: any) => (
                      <BidCard 
                        key={bid.id} 
                        bid={bid} 
                        isOwner={isOwner}
                        onAccept={handleAcceptBid}
                      />
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle>Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Button asChild className="w-full">
                  <Link href="/messages">
                    <MessageCircle className="mr-2 h-4 w-4" />
                    Messages
                  </Link>
                </Button>
                
                {isOwner && serviceRequest.status === "in_progress" && (
                  <Button asChild className="w-full">
                    <Link href={`/checkout/${serviceRequest.id}`}>
                      <DollarSign className="mr-2 h-4 w-4" />
                      Make Payment
                    </Link>
                  </Button>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
