import { useState, useEffect } from "react";
import { Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ArrowLeft, MessageCircle, Send } from "lucide-react";
import { MessageThread } from "@/components/message-thread";

export default function Messages() {
  const { user } = useAuth();
  const [selectedServiceRequest, setSelectedServiceRequest] = useState<number | null>(null);
  const [socket, setSocket] = useState<WebSocket | null>(null);
  const [messages, setMessages] = useState<any[]>([]);

  const { data: serviceRequests } = useQuery({
    queryKey: ["/api/service-requests"],
    enabled: !!user,
  });

  // WebSocket connection
  useEffect(() => {
    const protocol = window.location.protocol === "https:" ? "wss:" : "ws:";
    const wsUrl = `${protocol}//${window.location.host}/ws`;
    const ws = new WebSocket(wsUrl);

    ws.onopen = () => {
      console.log("Connected to WebSocket");
      setSocket(ws);
    };

    ws.onmessage = (event) => {
      const data = JSON.parse(event.data);
      if (data.type === "new_message") {
        setMessages(prev => [...prev, data.message]);
      }
    };

    ws.onclose = () => {
      console.log("Disconnected from WebSocket");
      setSocket(null);
    };

    return () => {
      ws.close();
    };
  }, []);

  // Join room when service request is selected
  useEffect(() => {
    if (socket && selectedServiceRequest) {
      socket.send(JSON.stringify({
        type: "join_room",
        serviceRequestId: selectedServiceRequest,
      }));
    }
  }, [socket, selectedServiceRequest]);

  const serviceRequestsWithMessages = serviceRequests?.filter((request: any) => 
    request.status !== "open" || user?.userType === "mechanic"
  ) || [];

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
            <h1 className="text-xl font-semibold text-gray-900 ml-4">Messages</h1>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-3 gap-8 h-[calc(100vh-200px)]">
          {/* Service Requests List */}
          <div className="lg:col-span-1">
            <Card className="h-full">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <MessageCircle className="mr-2 h-5 w-5" />
                  Conversations
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <div className="space-y-0">
                  {serviceRequestsWithMessages.length === 0 ? (
                    <div className="text-center py-8">
                      <MessageCircle className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                      <p className="text-gray-600">No conversations yet</p>
                    </div>
                  ) : (
                    serviceRequestsWithMessages.map((request: any) => (
                      <button
                        key={request.id}
                        onClick={() => setSelectedServiceRequest(request.id)}
                        className={`w-full p-4 text-left hover:bg-gray-50 border-b transition-colors ${
                          selectedServiceRequest === request.id ? "bg-blue-50 border-l-4 border-l-primary" : ""
                        }`}
                      >
                        <div className="font-medium text-gray-900 truncate">{request.title}</div>
                        <div className="text-sm text-gray-600 mt-1">{request.location}</div>
                        <div className="text-xs text-gray-500 mt-1">
                          {new Date(request.createdAt).toLocaleDateString()}
                        </div>
                      </button>
                    ))
                  )}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Message Thread */}
          <div className="lg:col-span-2">
            {selectedServiceRequest ? (
              <MessageThread
                serviceRequestId={selectedServiceRequest}
                messages={messages}
                setMessages={setMessages}
              />
            ) : (
              <Card className="h-full flex items-center justify-center">
                <CardContent className="text-center">
                  <MessageCircle className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600">Select a conversation to start messaging</p>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
