import { useState, useEffect, useRef } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Send, MessageCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";

interface ChatModalProps {
  isOpen: boolean;
  onClose: () => void;
  chatPartner: {
    id: string;
    name: string;
    role: "client" | "creator";
  } | null;
  currentUser: {
    id: string;
    name: string;
    role: "client" | "creator";
  } | null;
  gigTitle?: string;
}

interface ChatMessage {
  _id: string;
  senderId: string;
  senderName: string;
  message: string;
  timestamp: string;
}

export function ChatModal({ isOpen, onClose, chatPartner, currentUser, gigTitle }: ChatModalProps) {
  const [newMessage, setNewMessage] = useState("");
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const chatId = chatPartner && currentUser ? `${currentUser.id}-${chatPartner.id}` : null;

  // Fetch chat messages
  const { data: messagesData, isLoading } = useQuery<{
    success: boolean;
    messages: ChatMessage[];
  }>({
    queryKey: ["/api/chats", chatId || "default"],
    enabled: isOpen && !!chatPartner && !!currentUser && !!chatId,
    retry: 1
  });

  // Send message mutation
  const sendMessageMutation = useMutation({
    mutationFn: async (messageText: string) => {
      if (!chatId || !currentUser) throw new Error("Invalid chat configuration");
      return apiRequest(`/api/chats/${chatId}/message`, {
        method: "POST",
        body: JSON.stringify({
          senderId: currentUser.id,
          senderName: currentUser.name,
          message: messageText
        })
      });
    },
    onSuccess: () => {
      if (chatId) {
        queryClient.invalidateQueries({ queryKey: ["/api/chats", chatId] });
      }
      setNewMessage("");
    },
    onError: (error: any) => {
      toast({
        title: "Failed to send message",
        description: error.message || "Please try again",
        variant: "destructive"
      });
    }
  });

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (newMessage.trim() && !sendMessageMutation.isPending) {
      sendMessageMutation.mutate(newMessage.trim());
    }
  };

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messagesData?.messages]);

  if (!chatPartner || !currentUser) {
    return null;
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="w-[95vw] sm:max-w-md h-[85vh] sm:h-[600px] flex flex-col max-w-[480px]">
        <DialogHeader className="flex-shrink-0">
          <DialogTitle className="flex items-center space-x-3">
            <Avatar className="h-8 w-8">
              <AvatarImage src={`https://i.pravatar.cc/150?img=${chatPartner?.id?.slice(-1) || '1'}`} />
              <AvatarFallback className="bg-gradient-to-br from-electric-purple to-neon-blue text-white">
                {chatPartner?.name?.charAt(0) || 'U'}
              </AvatarFallback>
            </Avatar>
            <div>
              <div className="font-semibold">{chatPartner?.name || 'User'}</div>
              <div className="text-sm text-gray-500 font-normal">
                {chatPartner?.role === "client" ? "Client" : "Creator"}
              </div>
            </div>
          </DialogTitle>
          {gigTitle && (
            <DialogDescription>
              Regarding: "{gigTitle}"
            </DialogDescription>
          )}
        </DialogHeader>

        {/* Messages Container */}
        <div className="flex-1 overflow-y-auto space-y-3 p-2 sm:p-4">
          {isLoading ? (
            <div className="space-y-3">
              {[1, 2, 3].map(i => (
                <div key={i} className="h-12 bg-gray-200 rounded animate-pulse"></div>
              ))}
            </div>
          ) : messagesData?.messages && messagesData.messages.length > 0 ? (
            messagesData.messages.map((message) => (
              <div 
                key={message._id}
                className={`flex ${message.senderId === currentUser.id ? 'justify-end' : 'justify-start'}`}
              >
                <div className={`max-w-[75%] ${
                  message.senderId === currentUser.id 
                    ? 'bg-electric-purple text-white' 
                    : 'bg-gray-100 text-gray-900'
                } rounded-lg px-4 py-2`}>
                  <p className="text-sm">{message.message}</p>
                  <p className={`text-xs mt-1 ${
                    message.senderId === currentUser.id ? 'text-purple-200' : 'text-gray-500'
                  }`}>
                    {new Date(message.timestamp).toLocaleTimeString()}
                  </p>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-8">
              <MessageCircle className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-500">No messages yet. Start the conversation!</p>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Message Input */}
        <form onSubmit={handleSendMessage} className="flex space-x-2 flex-shrink-0 p-2 sm:p-0">
          <Input
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            placeholder="Type your message..."
            disabled={sendMessageMutation.isPending}
            className="flex-1 text-sm sm:text-base"
          />
          <Button 
            type="submit"
            disabled={!newMessage.trim() || sendMessageMutation.isPending}
            className="bg-electric-purple hover:bg-electric-purple/90 text-white px-3 sm:px-4"
            size="sm"
          >
            <Send className="h-3 w-3 sm:h-4 sm:w-4" />
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}