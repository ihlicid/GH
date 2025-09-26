import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useAuth } from "@/hooks/useAuth";
import NotFound from "@/pages/not-found";
import Landing from "@/pages/landing";
import Home from "@/pages/home";
import PostService from "@/pages/post-service";
import BrowseMechanics from "@/pages/browse-mechanics";
import ServiceDetails from "@/pages/service-details";
import MechanicProfile from "@/pages/mechanic-profile";
import Messages from "@/pages/messages";
import Checkout from "@/pages/checkout";
import PaymentSuccess from "@/pages/payment-success";
import PaymentFailed from "@/pages/payment-failed";

function Router() {
  const { isAuthenticated, isLoading } = useAuth();

  return (
    <Switch>
      {isLoading || !isAuthenticated ? (
        <Route path="/" component={Landing} />
      ) : (
        <>
          <Route path="/" component={Home} />
          <Route path="/post-service" component={PostService} />
          <Route path="/browse-mechanics" component={BrowseMechanics} />
          <Route path="/service-requests/:id" component={ServiceDetails} />
          <Route path="/mechanics/:id" component={MechanicProfile} />
          <Route path="/messages" component={Messages} />
          <Route path="/checkout/:serviceRequestId" component={Checkout} />
          <Route path="/payment-success" component={PaymentSuccess} />
          <Route path="/payment-failed" component={PaymentFailed} />
        </>
      )}
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
