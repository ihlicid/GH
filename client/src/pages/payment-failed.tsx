import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { XCircle, Home, RefreshCw, HelpCircle } from "lucide-react";

export default function PaymentFailed() {
  const [location] = useLocation();
  const urlParams = new URLSearchParams(location.split('?')[1] || '');
  const error = urlParams.get('error') || 'Payment was unsuccessful';

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <Card className="max-w-lg mx-4">
        <CardHeader className="text-center pb-4">
          <div className="mx-auto w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mb-4">
            <XCircle className="h-10 w-10 text-red-600" />
          </div>
          <CardTitle className="text-2xl font-bold text-gray-900">
            Payment Failed
          </CardTitle>
        </CardHeader>
        <CardContent className="text-center space-y-6">
          <div className="space-y-2">
            <p className="text-gray-600">
              We couldn't process your payment at this time. Don't worry - no charges have been made to your account.
            </p>
            <div className="bg-red-50 p-3 rounded-lg text-sm text-red-800">
              <p className="font-medium">Error: {error}</p>
            </div>
          </div>
          
          <div className="border-t pt-6 space-y-4">
            <h3 className="font-semibold text-gray-900">What you can do:</h3>
            
            <div className="text-left space-y-3">
              <div className="flex items-start space-x-3">
                <RefreshCw className="h-5 w-5 text-gray-400 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-medium text-gray-900">Try again</p>
                  <p className="text-sm text-gray-600">Check your payment details and try processing the payment again</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <HelpCircle className="h-5 w-5 text-gray-400 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-medium text-gray-900">Check your payment method</p>
                  <p className="text-sm text-gray-600">Ensure you have sufficient funds and your card details are correct</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="border-t pt-6 space-y-3">
            <div className="flex flex-col sm:flex-row gap-3">
              <Button asChild className="flex-1">
                <Link href="#" onClick={() => window.history.back()}>
                  <RefreshCw className="h-4 w-4 mr-2" />
                  Try Payment Again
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
          
          <div className="bg-gray-50 p-4 rounded-lg text-sm text-gray-600">
            <p>If you continue to have issues, please contact our support team for assistance with your payment.</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}