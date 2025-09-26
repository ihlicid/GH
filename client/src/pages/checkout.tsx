import { useEffect, useState } from "react";
import { Link, useParams } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { isUnauthorizedError } from "@/lib/authUtils";
import { apiRequest } from "@/lib/queryClient";
import { ArrowLeft, CreditCard, ShieldCheck, DollarSign, ExternalLink } from "lucide-react";

const CheckoutForm = ({ serviceRequest, acceptedBid }: { serviceRequest: any, acceptedBid: any }) => {
  const { toast } = useToast();
  const [isProcessing, setIsProcessing] = useState(false);

  const handlePayment = async () => {
    setIsProcessing(true);

    try {
      const response = await apiRequest("POST", "/api/initialize-payment", {
        amount: acceptedBid.amount,
        bidId: acceptedBid.id
      });

      const data = await response.json();

      if (data.authorization_url) {
        // Redirect to Paystack payment page
        window.location.href = data.authorization_url;
      } else {
        throw new Error("Failed to get payment URL");
      }
    } catch (error) {
      if (isUnauthorizedError(error as Error)) {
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
        title: "Payment Error",
        description: "Failed to initialize payment. Please try again.",
        variant: "destructive",
      });
      setIsProcessing(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center">
          <CreditCard className="mr-2 h-5 w-5" />
          Payment Details
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          <div className="border-t pt-4">
            <div className="flex justify-between items-center mb-4">
              <span className="text-lg font-semibold">Total Amount:</span>
              <span className="text-2xl font-bold text-primary">${acceptedBid.amount}</span>
            </div>
            
            <div className="flex items-center text-sm text-gray-600 mb-4">
              <ShieldCheck className="h-4 w-4 mr-2 text-green-600" />
              <span>Secure payment processed by Paystack</span>
            </div>

            <div className="bg-blue-50 p-4 rounded-lg mb-4">
              <h4 className="font-semibold text-blue-900 mb-2">Payment Process:</h4>
              <ol className="text-sm text-blue-800 space-y-1 list-decimal list-inside">
                <li>Click "Pay Now" to proceed to secure payment</li>
                <li>You'll be redirected to Paystack's secure payment page</li>
                <li>Complete your payment using your preferred method</li>
                <li>Return to GarageHub after successful payment</li>
              </ol>
            </div>
          </div>
          
          <Button 
            onClick={handlePayment}
            className="w-full" 
            size="lg"
            disabled={isProcessing}
          >
            {isProcessing ? (
              <>
                <div className="animate-spin w-4 h-4 mr-2 border-2 border-white border-t-transparent rounded-full" />
                Redirecting to Payment...
              </>
            ) : (
              <>
                <ExternalLink className="h-4 w-4 mr-2" />
                Pay ${acceptedBid.amount} Now
              </>
            )}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default function Checkout() {
  const { serviceRequestId } = useParams();
  const { user } = useAuth();

  const { data: serviceRequest, isLoading } = useQuery({
    queryKey: ["/api/service-requests", serviceRequestId],
    enabled: !!serviceRequestId,
  });

  const { data: bids } = useQuery({
    queryKey: ["/api/service-requests", serviceRequestId, "bids"],
    enabled: !!serviceRequestId,
  });

  const acceptedBid = (bids as any)?.find((bid: any) => bid.id === (serviceRequest as any)?.selectedBidId);

  if (isLoading || !serviceRequest) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full" />
      </div>
    );
  }

  if (!user || (user as any).id !== (serviceRequest as any).userId) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Card className="max-w-md">
          <CardContent className="p-6 text-center">
            <ShieldCheck className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h2 className="text-xl font-semibold mb-2">Access Denied</h2>
            <p className="text-gray-600 mb-4">You can only make payments for your own service requests.</p>
            <Button asChild>
              <Link href="/">Go Home</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (!acceptedBid) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Card className="max-w-md">
          <CardContent className="p-6 text-center">
            <DollarSign className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h2 className="text-xl font-semibold mb-2">No Accepted Bid</h2>
            <p className="text-gray-600 mb-4">You need to accept a bid before making a payment.</p>
            <Button asChild>
              <Link href={`/service-requests/${serviceRequestId}`}>View Service Request</Link>
            </Button>
          </CardContent>
        </Card>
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
              <Link href={`/service-requests/${serviceRequestId}`}>
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Service Request
              </Link>
            </Button>
            <h1 className="text-xl font-semibold text-gray-900 ml-4">Checkout</h1>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid md:grid-cols-2 gap-8">
          {/* Service Summary */}
          <div>
            <Card>
              <CardHeader>
                <CardTitle>Service Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">{(serviceRequest as any).title}</h3>
                  <p className="text-gray-600">{(serviceRequest as any).description}</p>
                </div>
                
                <div className="border-t pt-4">
                  <h4 className="font-semibold text-gray-900 mb-2">Vehicle</h4>
                  <p className="text-gray-600">
                    {(serviceRequest as any).vehicleYear} {(serviceRequest as any).vehicleMake} {(serviceRequest as any).vehicleModel}
                  </p>
                </div>
                
                <div className="border-t pt-4">
                  <h4 className="font-semibold text-gray-900 mb-2">Mechanic</h4>
                  <p className="text-gray-600">{(acceptedBid as any)?.mechanic?.businessName || "Professional Mechanic"}</p>
                </div>
                
                <div className="border-t pt-4">
                  <h4 className="font-semibold text-gray-900 mb-2">Service Details</h4>
                  <p className="text-gray-600">{(acceptedBid as any)?.description}</p>
                  <div className="mt-2 text-sm text-gray-500">
                    <p>Estimated Hours: {(acceptedBid as any)?.estimatedHours}</p>
                    <p>Start Date: {new Date((acceptedBid as any)?.startDate).toLocaleDateString()}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Payment Form */}
          <div>
            <CheckoutForm serviceRequest={serviceRequest} acceptedBid={acceptedBid} />
          </div>
        </div>
      </main>
    </div>
  );
}
