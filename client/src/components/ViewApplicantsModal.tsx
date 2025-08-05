import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Star, MessageCircle, DollarSign, ExternalLink } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { type Gig } from "../../../shared/schema";

interface ViewApplicantsModalProps {
  gig: Gig | null;
  isOpen: boolean;
  onClose: () => void;
}

interface Applicant {
  _id: string;
  creatorId: string;
  message: string;
  portfolioLink?: string;
  proposedPrice?: number;
  status: "pending" | "accepted" | "rejected";
  creator: {
    name: string;
    email: string;
    avatar?: string;
  };
}

export function ViewApplicantsModal({ gig, isOpen, onClose }: ViewApplicantsModalProps) {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: applicantsData, isLoading } = useQuery<{
    success: boolean;
    applicants: Applicant[];
  }>({
    queryKey: ["/api/gigs", gig?._id, "applicants"],
    enabled: !!gig && isOpen,
    retry: 1
  });

  const acceptApplicantMutation = useMutation({
    mutationFn: async ({ gigId, creatorId }: { gigId: string; creatorId: string }) => {
      return apiRequest(`/api/gigs/${gigId}/assign`, {
        method: "PUT",
        body: JSON.stringify({ creatorId })
      });
    },
    onSuccess: () => {
      toast({
        title: "Creator assigned!",
        description: "The gig has been assigned to the selected creator."
      });
      queryClient.invalidateQueries({ queryKey: ["/api/client/gigs"] });
      queryClient.invalidateQueries({ queryKey: ["/api/gigs", gig?._id, "applicants"] });
      onClose();
    },
    onError: (error: any) => {
      toast({
        title: "Assignment failed",
        description: error.message || "Please try again",
        variant: "destructive"
      });
    }
  });

  const handleAcceptApplicant = (creatorId: string) => {
    if (gig?._id) {
      acceptApplicantMutation.mutate({ gigId: gig._id, creatorId });
    }
  };

  if (!gig) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-2xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Applicants for "{gig.title}"</DialogTitle>
          <DialogDescription>
            Review and select creators who applied for this gig
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          {isLoading ? (
            <div className="space-y-4">
              {[1, 2, 3].map(i => (
                <div key={i} className="p-4 border rounded-lg">
                  <div className="h-4 bg-gray-200 rounded animate-pulse mb-2"></div>
                  <div className="h-3 bg-gray-200 rounded animate-pulse mb-2"></div>
                  <div className="h-3 bg-gray-200 rounded animate-pulse w-2/3"></div>
                </div>
              ))}
            </div>
          ) : applicantsData?.applicants && applicantsData.applicants.length > 0 ? (
            applicantsData.applicants.map((applicant) => (
              <Card key={applicant._id} className="p-4">
                <CardContent className="p-0">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center space-x-3">
                      <Avatar className="h-12 w-12">
                        <AvatarFallback className="bg-gradient-to-br from-electric-purple to-neon-blue text-white">
                          {applicant.creator.name.charAt(0)}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <h4 className="font-semibold text-gray-900">{applicant.creator.name}</h4>
                        <p className="text-sm text-gray-600">{applicant.creator.email}</p>
                        <div className="flex items-center mt-1">
                          <Star className="h-4 w-4 text-yellow-400 mr-1" />
                          <span className="text-sm text-gray-600">4.8 rating</span>
                        </div>
                      </div>
                    </div>
                    <Badge 
                      variant={applicant.status === "pending" ? "secondary" : 
                               applicant.status === "accepted" ? "default" : "destructive"}
                    >
                      {applicant.status}
                    </Badge>
                  </div>

                  <div className="space-y-3">
                    <div>
                      <h5 className="font-medium text-gray-900 mb-1">Application Message:</h5>
                      <p className="text-gray-700 text-sm bg-gray-50 p-3 rounded-md">
                        {applicant.message}
                      </p>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        {applicant.proposedPrice && (
                          <div className="flex items-center text-green-600">
                            <DollarSign className="h-4 w-4 mr-1" />
                            <span className="font-semibold">${applicant.proposedPrice}</span>
                            {applicant.proposedPrice !== gig.budget && (
                              <span className="text-sm text-gray-500 ml-1">
                                (Original: ${gig.budget})
                              </span>
                            )}
                          </div>
                        )}
                        {applicant.portfolioLink && (
                          <a 
                            href={applicant.portfolioLink} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="flex items-center text-electric-purple hover:text-electric-purple/80 text-sm"
                          >
                            <ExternalLink className="h-4 w-4 mr-1" />
                            View Portfolio
                          </a>
                        )}
                      </div>

                      {applicant.status === "pending" && (
                        <div className="flex space-x-2">
                          <Button 
                            size="sm" 
                            variant="outline"
                            className="flex items-center"
                          >
                            <MessageCircle className="h-4 w-4 mr-1" />
                            Chat
                          </Button>
                          <Button 
                            size="sm" 
                            className="bg-electric-purple hover:bg-electric-purple/90 text-white"
                            onClick={() => handleAcceptApplicant(applicant.creatorId)}
                            disabled={acceptApplicantMutation.isPending}
                          >
                            {acceptApplicantMutation.isPending ? "Assigning..." : "Accept & Hire"}
                          </Button>
                        </div>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          ) : (
            <div className="text-center py-8">
              <div className="text-gray-400 mb-2">No applicants yet</div>
              <p className="text-gray-600 text-sm">
                Creators will see your gig and can apply. Check back soon!
              </p>
            </div>
          )}
        </div>

        <div className="flex justify-end">
          <Button variant="outline" onClick={onClose}>
            Close
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}