import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useLocation } from "wouter";
import { ApplyGigModal } from "@/components/ApplyGigModal";
import { ChatModal } from "@/components/ChatModal";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { 
  User, 
  Settings, 
  Briefcase, 
  MessageCircle, 
  Star, 
  MapPin, 
  Clock, 
  DollarSign,
  LogOut,
  Globe,
  Camera,
  Video,
  Edit,
  Music,
  Palette,
  Code
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage, FormDescription } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";
import { creatorProfileSchema, type CreatorProfileData, type CreatorProfile, type Gig } from "../../../shared/schema";
import { apiRequest } from "@/lib/queryClient";

const GIG_CATEGORIES = [
  { id: "photography", label: "Photography", icon: Camera },
  { id: "videography", label: "Videography", icon: Video },
  { id: "editing", label: "Video/Photo Editing", icon: Edit },
  { id: "music", label: "Music Production", icon: Music },
  { id: "design", label: "Graphic Design", icon: Palette },
  { id: "web", label: "Web Development", icon: Code }
];

export default function CreatorDashboard() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [user, setUser] = useState<any>(null);
  const [selectedGig, setSelectedGig] = useState<Gig | null>(null);
  const [showApplyModal, setShowApplyModal] = useState(false);
  const [showChatModal, setShowChatModal] = useState(false);
  const [chatPartner, setChatPartner] = useState<any>(null);

  useEffect(() => {
    // Check current route - if accessing via /creator (temp route), bypass auth
    const currentPath = window.location.pathname;
    if (currentPath === "/creator") {
      // Set demo user for temporary access
      setUser({
        id: "demo-creator-id",
        name: "Demo Creator",
        email: "creator@demo.com",
        role: "creator"
      });
      return;
    }

    // Original auth check for /creator-dashboard route
    const token = localStorage.getItem("token");
    const userData = localStorage.getItem("user");
    
    if (!token || !userData) {
      setLocation("/login");
      return;
    }

    const parsedUser = JSON.parse(userData);
    if (parsedUser.role !== "creator") {
      toast({
        title: "Access denied",
        description: "This dashboard is for creators only",
        variant: "destructive"
      });
      setLocation("/");
      return;
    }

    setUser(parsedUser);
  }, [setLocation, toast]);

  // Get creator profile
  const { data: profileData, isLoading: profileLoading } = useQuery<{
    success: boolean;
    profile: CreatorProfile;
  }>({
    queryKey: ["/api/creator/profile"],
    enabled: !!user,
    retry: 1
  });

  // Get available gigs
  const { data: gigsData, isLoading: gigsLoading } = useQuery<{
    success: boolean;
    gigs: Gig[];
  }>({
    queryKey: ["/api/creator/gigs"],
    enabled: !!user,
    retry: 1
  });

  const form = useForm<Omit<CreatorProfileData, "userId">>({
    resolver: zodResolver(creatorProfileSchema.omit({ userId: true })),
    defaultValues: {
      portfolio: "",
      availability: "available",
      categories: []
    }
  });

  // Update form when profile data loads
  useEffect(() => {
    if (profileData?.profile) {
      form.reset({
        portfolio: profileData.profile.portfolio || "",
        availability: profileData.profile.availability || "available",
        categories: profileData.profile.categories || []
      });
    }
  }, [profileData, form]);

  // Update profile mutation
  const updateProfileMutation = useMutation({
    mutationFn: async (data: Omit<CreatorProfileData, "userId">) => {
      return apiRequest("/api/creator/profile", {
        method: "PUT",
        body: JSON.stringify(data)
      });
    },
    onSuccess: () => {
      toast({
        title: "Profile updated!",
        description: "Your creator profile has been saved successfully"
      });
      queryClient.invalidateQueries({ queryKey: ["/api/creator/profile"] });
    },
    onError: (error: any) => {
      toast({
        title: "Update failed",
        description: error.message || "Failed to update profile",
        variant: "destructive"
      });
    }
  });

  const onSubmit = (data: Omit<CreatorProfileData, "userId">) => {
    updateProfileMutation.mutate(data);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    toast({
      title: "Logged out",
      description: "You have been successfully logged out"
    });
    setLocation("/");
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-electric-purple"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-2 sm:px-4 lg:px-8">
          <div className="flex justify-between items-center h-auto sm:h-16 py-2 sm:py-0">
            <div className="flex items-center">
              <h1 className="text-xl sm:text-2xl font-bold gradient-bg bg-clip-text text-transparent">
                ConnectGig
              </h1>
              <span className="ml-2 sm:ml-4 px-2 sm:px-3 py-1 bg-electric-purple text-white text-xs sm:text-sm rounded-full">
                Creator Dashboard
              </span>
            </div>
            <div className="flex items-center space-x-2 sm:space-x-4">
              <div className="flex items-center space-x-2 sm:space-x-3">
                <Avatar className="h-8 w-8 sm:h-10 sm:w-10">
                  <AvatarImage src={`https://i.pravatar.cc/150?img=${user.id?.slice(-1) || '1'}`} />
                  <AvatarFallback className="bg-gradient-to-br from-electric-purple to-neon-blue text-white font-bold text-xs sm:text-sm">
                    {user.name?.charAt(0) || 'C'}
                  </AvatarFallback>
                </Avatar>
                <div className="text-right hidden sm:block">
                  <div className="text-sm font-medium text-gray-900">Welcome, {user.name}!</div>
                  <div className="text-xs text-gray-500">Creator • 4.8★ rating</div>
                </div>
              </div>
              <Button onClick={handleLogout} variant="outline" size="sm" className="text-xs sm:text-sm">
                <LogOut className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2" />
                <span className="hidden sm:inline">Logout</span>
                <span className="sm:hidden">Exit</span>
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-2 sm:px-4 lg:px-8 py-4 sm:py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-3 sm:gap-4 lg:gap-8">
          {/* Profile Section */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Card>
                <CardHeader className="pb-3 sm:pb-6">
                  <CardTitle className="flex items-center text-base sm:text-lg">
                    <User className="h-4 w-4 sm:h-5 sm:w-5 mr-2" />
                    Creator Profile
                  </CardTitle>
                  <CardDescription className="text-sm">
                    Update your portfolio and availability
                  </CardDescription>
                </CardHeader>
                <CardContent className="px-3 sm:px-6">
                  {profileLoading ? (
                    <div className="space-y-3 sm:space-y-4">
                      <div className="h-3 sm:h-4 bg-gray-200 rounded animate-pulse"></div>
                      <div className="h-3 sm:h-4 bg-gray-200 rounded animate-pulse"></div>
                      <div className="h-3 sm:h-4 bg-gray-200 rounded animate-pulse"></div>
                    </div>
                  ) : (
                    <Form {...form}>
                      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-3 sm:space-y-4">
                        <FormField
                          control={form.control}
                          name="portfolio"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="text-sm font-medium">Portfolio URL</FormLabel>
                              <FormControl>
                                <Input
                                  placeholder="https://your-portfolio.com"
                                  {...field}
                                  className="focus:border-electric-purple focus:ring-electric-purple text-sm"
                                />
                              </FormControl>
                              <FormDescription className="text-xs sm:text-sm">
                                Add links to your work
                              </FormDescription>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <FormField
                          control={form.control}
                          name="bio"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Bio</FormLabel>
                              <FormControl>
                                <textarea
                                  placeholder="Tell clients about your experience and style..."
                                  {...field}
                                  className="w-full p-2 border rounded-md focus:border-electric-purple focus:ring-electric-purple min-h-[80px] resize-none"
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <FormField
                          control={form.control}
                          name="availability"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Availability Status</FormLabel>
                              <Select onValueChange={field.onChange} value={field.value}>
                                <FormControl>
                                  <SelectTrigger>
                                    <SelectValue placeholder="Select availability" />
                                  </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                  <SelectItem value="available">Available</SelectItem>
                                  <SelectItem value="busy">Busy</SelectItem>
                                  <SelectItem value="unavailable">Unavailable</SelectItem>
                                </SelectContent>
                              </Select>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <FormField
                          control={form.control}
                          name="categories"
                          render={() => (
                            <FormItem>
                              <FormLabel>Gig Categories</FormLabel>
                              <div className="grid grid-cols-1 gap-3 mt-2">
                                {GIG_CATEGORIES.map((category) => (
                                  <FormField
                                    key={category.id}
                                    control={form.control}
                                    name="categories"
                                    render={({ field }) => {
                                      const IconComponent = category.icon;
                                      return (
                                        <FormItem className="flex flex-row items-center space-x-3 space-y-0">
                                          <FormControl>
                                            <Checkbox
                                              checked={field.value?.includes(category.id)}
                                              onCheckedChange={(checked) => {
                                                return checked
                                                  ? field.onChange([...field.value, category.id])
                                                  : field.onChange(
                                                      field.value?.filter(
                                                        (value) => value !== category.id
                                                      )
                                                    );
                                              }}
                                            />
                                          </FormControl>
                                          <div className="flex items-center space-x-2">
                                            <IconComponent className="h-4 w-4 text-gray-600" />
                                            <FormLabel className="text-sm font-medium">
                                              {category.label}
                                            </FormLabel>
                                          </div>
                                        </FormItem>
                                      );
                                    }}
                                  />
                                ))}
                              </div>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <Button
                          type="submit"
                          className="w-full gradient-bg text-white"
                          disabled={updateProfileMutation.isPending}
                        >
                          {updateProfileMutation.isPending ? "Updating..." : "Update Profile"}
                        </Button>
                      </form>
                    </Form>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          </div>

          {/* Gigs Section */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Briefcase className="h-5 w-5 mr-2" />
                    Available Gigs Near You
                  </CardTitle>
                  <CardDescription>
                    Browse and accept gigs that match your skills
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {gigsLoading ? (
                    <div className="space-y-4">
                      {[1, 2, 3].map(i => (
                        <div key={i} className="p-4 border rounded-lg">
                          <div className="h-4 bg-gray-200 rounded animate-pulse mb-2"></div>
                          <div className="h-3 bg-gray-200 rounded animate-pulse mb-2"></div>
                          <div className="h-3 bg-gray-200 rounded animate-pulse w-2/3"></div>
                        </div>
                      ))}
                    </div>
                  ) : gigsData?.gigs && gigsData.gigs.length > 0 ? (
                    <div className="space-y-4">
                      {gigsData?.gigs?.map((gig: Gig) => (
                        <motion.div
                          key={gig._id}
                          initial={{ opacity: 0, scale: 0.95 }}
                          animate={{ opacity: 1, scale: 1 }}
                          whileHover={{ scale: 1.02 }}
                          className="p-6 border rounded-lg hover:shadow-md transition-all cursor-pointer"
                        >
                          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-3 gap-2">
                            <div className="flex-1">
                              <h3 className="text-base sm:text-lg font-semibold text-gray-900 leading-tight">{gig.title}</h3>
                            </div>
                            <span className="text-xl sm:text-2xl font-bold text-green-600">${gig.budget}</span>
                          </div>
                          <p className="text-gray-600 mb-3 text-sm sm:text-base">{gig.description}</p>
                          <div className="flex flex-col gap-3">
                            <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:space-x-4">
                              <span className="flex items-center text-xs sm:text-sm text-gray-500">
                                <MapPin className="h-3 w-3 sm:h-4 sm:w-4 mr-1" />
                                {gig.location}
                              </span>
                              <span className="flex items-center text-xs sm:text-sm text-gray-500">
                                <Clock className="h-3 w-3 sm:h-4 sm:w-4 mr-1" />
                                {gig.category}
                              </span>
                            </div>
                            <div className="flex flex-col sm:flex-row gap-2">
                              <Button 
                                size="sm" 
                                className="w-full bg-electric-purple hover:bg-electric-purple/90 text-white text-xs sm:text-sm"
                                onClick={() => {
                                  setSelectedGig(gig);
                                  setShowApplyModal(true);
                                }}
                              >
                                <span className="hidden sm:inline">Apply to Gig</span>
                                <span className="sm:hidden">Apply</span>
                              </Button>
                              <Button 
                                size="sm" 
                                variant="outline"
                                onClick={() => {
                                  setChatPartner({
                                    id: gig.clientId,
                                    name: "Client User",
                                    role: "client"
                                  });
                                  setSelectedGig(gig);
                                  setShowChatModal(true);
                                }}
                                className="w-full text-xs sm:text-sm"
                              >
                                <MessageCircle className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2" />
                                <span className="hidden sm:inline">Chat with Client</span>
                                <span className="sm:hidden">Chat</span>
                              </Button>
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-12">
                      <Briefcase className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                      <h3 className="text-lg font-medium text-gray-900 mb-2">No gigs available</h3>
                      <p className="text-gray-600">
                        Check back later for new opportunities that match your skills!
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </motion.div>

            {/* Chat/Messages Placeholder */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mt-8"
            >
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <MessageCircle className="h-5 w-5 mr-2" />
                    Messages
                  </CardTitle>
                  <CardDescription>
                    Chat with clients about your active gigs
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-center py-8">
                    <MessageCircle className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-gray-900 mb-2">No messages yet</h3>
                    <p className="text-gray-600">
                      Messages from clients will appear here once you accept a gig
                    </p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Apply Gig Modal */}
      <ApplyGigModal
        gig={selectedGig}
        isOpen={showApplyModal}
        onClose={() => {
          setShowApplyModal(false);
          setSelectedGig(null);
        }}
        creatorId={user?.id || "demo-creator-id"}
      />

      {/* Chat Modal */}
      <ChatModal
        isOpen={showChatModal && !!chatPartner}
        onClose={() => {
          setShowChatModal(false);
          setChatPartner(null);
          setSelectedGig(null);
        }}
        chatPartner={chatPartner}
        currentUser={{
          id: user?.id || "demo-creator-id",
          name: user?.name || "Demo Creator",
          role: "creator"
        }}
        gigTitle={selectedGig?.title}
      />
    </div>
  );
}