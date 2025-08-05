import { useQuery } from "@tanstack/react-query";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Star, MapPin, Clock, ExternalLink, MessageCircle, Calendar } from "lucide-react";

interface CreatorProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  creatorId: string;
  onChatClick: (creator: any) => void;
  onBookClick: (creator: any) => void;
}

interface CreatorProfileData {
  _id: string;
  name: string;
  email: string;
  avatar?: string;
  skills: string[];
  experience: string;
  rating: number;
  completedGigs: number;
  hourlyRate: number;
  location: string;
  availability: "available" | "busy" | "offline";
  portfolio: string[];
  bio: string;
  joinedDate: string;
}

export function CreatorProfileModal({ isOpen, onClose, creatorId, onChatClick, onBookClick }: CreatorProfileModalProps) {
  const { data: profileData, isLoading } = useQuery<{
    success: boolean;
    profile: CreatorProfileData;
  }>({
    queryKey: ["/api/creators", creatorId, "profile"],
    enabled: isOpen && !!creatorId,
    retry: 1
  });

  const creator = profileData?.profile;

  if (!creator && !isLoading) {
    return null;
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-2xl max-h-[80vh] overflow-y-auto">
        {isLoading ? (
          <div className="space-y-4">
            <div className="h-6 bg-gray-200 rounded animate-pulse"></div>
            <div className="h-32 bg-gray-200 rounded animate-pulse"></div>
            <div className="h-20 bg-gray-200 rounded animate-pulse"></div>
          </div>
        ) : creator ? (
          <>
            <DialogHeader>
              <div className="flex items-start space-x-4">
                <Avatar className="h-20 w-20">
                  <AvatarImage src={`https://i.pravatar.cc/150?img=${creatorId.slice(-1)}`} />
                  <AvatarFallback className="bg-gradient-to-br from-electric-purple to-neon-blue text-white text-xl">
                    {creator.name.charAt(0)}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <DialogTitle className="text-2xl">{creator.name}</DialogTitle>
                  <DialogDescription className="mt-1">
                    Professional Creator
                  </DialogDescription>
                  <div className="flex items-center space-x-4 mt-2">
                    <div className="flex items-center">
                      <Star className="h-4 w-4 text-yellow-400 mr-1" />
                      <span className="font-semibold">{creator.rating}</span>
                      <span className="text-gray-500 ml-1">({creator.completedGigs} gigs)</span>
                    </div>
                    <Badge 
                      variant={creator.availability === "available" ? "default" : "secondary"}
                      className={creator.availability === "available" ? "bg-green-500" : ""}
                    >
                      {creator.availability}
                    </Badge>
                  </div>
                </div>
              </div>
            </DialogHeader>

            <div className="space-y-6">
              {/* Bio */}
              <Card>
                <CardContent className="p-4">
                  <h3 className="font-semibold mb-2">About</h3>
                  <p className="text-gray-700">
                    {creator.bio || "Passionate creator with expertise in multiple creative fields. Dedicated to delivering high-quality work that exceeds client expectations."}
                  </p>
                </CardContent>
              </Card>

              {/* Skills & Experience */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Card>
                  <CardContent className="p-4">
                    <h3 className="font-semibold mb-3">Skills</h3>
                    <div className="flex flex-wrap gap-2">
                      {creator.skills?.map((skill, index) => (
                        <Badge key={index} variant="outline">
                          {skill}
                        </Badge>
                      )) || [
                        <Badge key="photography" variant="outline">Photography</Badge>,
                        <Badge key="editing" variant="outline">Photo Editing</Badge>,
                        <Badge key="videography" variant="outline">Videography</Badge>
                      ]}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-4">
                    <h3 className="font-semibold mb-3">Details</h3>
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center">
                        <MapPin className="h-4 w-4 text-gray-400 mr-2" />
                        <span>{creator.location || "New York, NY"}</span>
                      </div>
                      <div className="flex items-center">
                        <Clock className="h-4 w-4 text-gray-400 mr-2" />
                        <span>{creator.experience || "5+ years experience"}</span>
                      </div>
                      <div className="flex items-center">
                        <Calendar className="h-4 w-4 text-gray-400 mr-2" />
                        <span>Joined {creator.joinedDate || "2021"}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Portfolio */}
              <Card>
                <CardContent className="p-4">
                  <h3 className="font-semibold mb-3">Portfolio</h3>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {creator.portfolio?.slice(0, 6).map((item, index) => (
                      <div key={index} className="aspect-square bg-gray-100 rounded-lg flex items-center justify-center group cursor-pointer hover:bg-gray-200 transition-colors">
                        <ExternalLink className="h-6 w-6 text-gray-400 group-hover:text-gray-600" />
                      </div>
                    )) || [1, 2, 3, 4, 5, 6].map(i => (
                      <div key={i} className="aspect-square bg-gradient-to-br from-electric-purple/20 to-neon-blue/20 rounded-lg flex items-center justify-center">
                        <ExternalLink className="h-6 w-6 text-gray-400" />
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Pricing */}
              <Card>
                <CardContent className="p-4">
                  <h3 className="font-semibold mb-2">Pricing</h3>
                  <div className="text-2xl font-bold text-electric-purple">
                    ${creator.hourlyRate || 75}/hour
                  </div>
                  <p className="text-sm text-gray-600 mt-1">
                    Starting rate • Final price negotiable based on project scope
                  </p>
                </CardContent>
              </Card>

              {/* Action Buttons */}
              <div className="flex space-x-3">
                <Button 
                  onClick={() => onChatClick(creator)}
                  variant="outline" 
                  className="flex-1"
                >
                  <MessageCircle className="h-4 w-4 mr-2" />
                  Chat Now
                </Button>
                <Button 
                  onClick={() => onBookClick(creator)}
                  className="flex-1 bg-electric-purple hover:bg-electric-purple/90 text-white"
                >
                  Book for Gig
                </Button>
              </div>
            </div>
          </>
        ) : null}
      </DialogContent>
    </Dialog>
  );
}