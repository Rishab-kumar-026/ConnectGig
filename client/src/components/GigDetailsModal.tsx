import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { MapPin, Clock, DollarSign, Calendar, Briefcase, X, Users } from "lucide-react";
import { type Gig } from "../../../shared/schema";

interface GigDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  gig: Gig | null;
  onViewApplicants?: () => void;
  canViewApplicants?: boolean;
}

export function GigDetailsModal({ 
  isOpen, 
  onClose, 
  gig, 
  onViewApplicants,
  canViewApplicants = false
}: GigDetailsModalProps) {
  if (!gig) return null;

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'open':
        return 'bg-green-100 text-green-800';
      case 'in_progress':
        return 'bg-blue-100 text-blue-800';
      case 'completed':
        return 'bg-gray-100 text-gray-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="w-[95vw] sm:max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-xl sm:text-2xl font-bold text-gray-900 pr-8">
            {gig.title}
          </DialogTitle>
          <Button
            variant="ghost"
            size="sm"
            onClick={onClose}
            className="absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100"
          >
            <X className="h-4 w-4" />
          </Button>
        </DialogHeader>

        <div className="space-y-6">
          {/* Status and Budget */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <Badge className={`w-fit ${getStatusColor(gig.status)}`}>
              {gig.status.charAt(0).toUpperCase() + gig.status.slice(1)}
            </Badge>
            <div className="text-2xl sm:text-3xl font-bold text-green-600">
              ${gig.budget}
            </div>
          </div>

          {/* Gig Details Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <MapPin className="h-4 w-4" />
                  <span className="font-medium">Location</span>
                </div>
                <p className="mt-1 text-base font-semibold">{gig.location}</p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <Briefcase className="h-4 w-4" />
                  <span className="font-medium">Category</span>
                </div>
                <p className="mt-1 text-base font-semibold">{gig.category}</p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <Calendar className="h-4 w-4" />
                  <span className="font-medium">Posted Date</span>
                </div>
                <p className="mt-1 text-base font-semibold">
                  {gig.createdAt ? new Date(gig.createdAt).toLocaleDateString() : 'Recently'}
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <Clock className="h-4 w-4" />
                  <span className="font-medium">Duration</span>
                </div>
                <p className="mt-1 text-base font-semibold">
                  To be discussed
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Description */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Description</h3>
            <div className="bg-gray-50 rounded-lg p-4">
              <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">
                {gig.description}
              </p>
            </div>
          </div>

          {/* Additional Notes */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Additional Information</h3>
            <div className="bg-blue-50 rounded-lg p-4">
              <p className="text-blue-800 leading-relaxed">
                Please contact the client for specific requirements and additional details about this gig.
              </p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t">
            {canViewApplicants && gig.status === 'open' && (
              <Button 
                onClick={onViewApplicants}
                className="flex-1 bg-electric-purple hover:bg-electric-purple/90 text-white"
              >
                <Users className="h-4 w-4 mr-2" />
                View Applicants
              </Button>
            )}
            <Button 
              variant="outline" 
              onClick={onClose}
              className="flex-1"
            >
              Close
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}