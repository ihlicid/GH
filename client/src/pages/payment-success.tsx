import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, Home, MessageCircle } from "lucide-react";

export default function PaymentSuccess() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <Card className="max-w-lg mx-4">
        <CardHeader className="text-center pb-4">
          <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
            <CheckCircle className="h-10 w-10 text-green-600" />
          </div>
          <CardTitle className="text-2xl font-bold text-gray-900">
            Payment Successful!
          </CardTitle>
        </CardHeader>
        <CardContent className="text-center space-y-6">
          <div className="space-y-2">
            <p className="text-gray-600">
              Your payment has been processed successfully. The mechanic has been notified and will begin working on your vehicle soon.
            </p>
            <p className="text-sm text-gray-500">
              You'll receive updates on the service progress and can communicate directly with your mechanic through our messaging system.
            </p>
          </div>
          
          <div className="border-t pt-6 space-y-3">
            <h3 className="font-semibold text-gray-900 mb-4">What's next?</h3>
            
            <div className="flex flex-col sm:flex-row gap-3">
              <Button asChild className="flex-1">
                <Link href="/messages">
                  <MessageCircle className="h-4 w-4 mr-2" />
                  Message Mechanic
                </Link>
              </Button>
              
              <Button variant="outline" asChild className="flex-1">
                <Link href="/">
                  <Home className="h-4 w-4 mr-2" />
                  Go Home
                </Link>
              </Button>
            </div>
          </div>
          
          <div className="bg-green-50 p-4 rounded-lg text-sm text-green-800">
            <p className="font-semibold mb-1">Payment Protection</p>
            <p>Your payment is secured and will only be released to the mechanic once you confirm the service is completed to your satisfaction.</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}