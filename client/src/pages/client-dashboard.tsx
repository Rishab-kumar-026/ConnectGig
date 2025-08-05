import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useLocation } from "wouter";
import { ViewApplicantsModal } from "@/components/ViewApplicantsModal";
import { CreatorProfileModal } from "@/components/CreatorProfileModal";
import { ChatModal } from "@/components/ChatModal";
import { GigDetailsModal } from "@/components/GigDetailsModal";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { 
  Plus, 
  Briefcase, 
  MessageCircle, 
  Users, 
  Star, 
  MapPin, 
  DollarSign,
  LogOut,
  Clock,
  User,
  CheckCircle,
  Eye,
  Calendar
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { gigSchema, type GigData, type Gig, type CreatorProfile } from "../../../shared/schema";
import { apiRequest } from "@/lib/queryClient";

const GIG_CATEGORIES = [
  "Photography",
  "Videography", 
  "Video/Photo Editing",
  "Music Production",
  "Graphic Design",
  "Web Development"
];

export default function ClientDashboard() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [user, setUser] = useState<any>(null);
  const [showNewGigForm, setShowNewGigForm] = useState(false);
  const [selectedGig, setSelectedGig] = useState<Gig | null>(null);
  const [showApplicantsModal, setShowApplicantsModal] = useState(false);
  const [showCreatorProfile, setShowCreatorProfile] = useState(false);
  const [selectedCreator, setSelectedCreator] = useState<any>(null);
  const [showChatModal, setShowChatModal] = useState(false);
  const [chatPartner, setChatPartner] = useState<any>(null);
  const [showGigDetails, setShowGigDetails] = useState(false);

  useEffect(() => {
    // Check current route - if accessing via /client (temp route), bypass auth
    const currentPath = window.location.pathname;
    if (currentPath === "/client") {
      // Set demo user for temporary access
      setUser({
        id: "demo-client-id",
        name: "Demo Client",
        email: "client@demo.com",
        role: "client"
      });
      return;
    }

    // Original auth check for /client-dashboard route
    const token = localStorage.getItem("token");
    const userData = localStorage.getItem("user");
    
    if (!token || !userData) {
      setLocation("/login");
      return;
    }

    const parsedUser = JSON.parse(userData);
    if (parsedUser.role !== "client") {
      toast({
        title: "Access denied",
        description: "This dashboard is for clients only",
        variant: "destructive"
      });
      setLocation("/");
      return;
    }

    setUser(parsedUser);
  }, [setLocation, toast]);

  // Get client's gigs
  const { data: gigsData, isLoading: gigsLoading } = useQuery<{
    success: boolean;
    gigs: Gig[];
  }>({
    queryKey: ["/api/client/gigs"],
    enabled: !!user,
    retry: 1
  });

  // Get available creators
  const { data: creatorsData, isLoading: creatorsLoading } = useQuery<{
    success: boolean;
    creators: (CreatorProfile & { user: { name: string; email: string } })[];
  }>({
    queryKey: ["/api/client/creators"],
    enabled: !!user,
    retry: 1
  });

  const form = useForm<Omit<GigData, "clientId">>({
    resolver: zodResolver(gigSchema.omit({ clientId: true })),
    defaultValues: {
      title: "",
      description: "",
      location: "",
      budget: 0,
      category: ""
    }
  });

  // Create gig mutation
  const createGigMutation = useMutation({
    mutationFn: async (data: Omit<GigData, "clientId">) => {
      return apiRequest("/api/client/gigs", {
        method: "POST",
        body: JSON.stringify(data)
      });
    },
    onSuccess: () => {
      toast({
        title: "Gig posted successfully!",
        description: "Your gig is now live and visible to creators"
      });
      queryClient.invalidateQueries({ queryKey: ["/api/client/gigs"] });
      form.reset();
      setShowNewGigForm(false);
    },
    onError: (error: any) => {
      toast({
        title: "Failed to post gig",
        description: error.message || "Please try again",
        variant: "destructive"
      });
    }
  });

  const onSubmit = (data: Omit<GigData, "clientId">) => {
    createGigMutation.mutate(data);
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

  const getStatusColor = (status: string) => {
    switch (status) {
      case "open": return "text-green-600 bg-green-100";
      case "assigned": return "text-blue-600 bg-blue-100";
      case "completed": return "text-gray-600 bg-gray-100";
      default: return "text-gray-600 bg-gray-100";
    }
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
              <span className="ml-2 sm:ml-4 px-2 sm:px-3 py-1 bg-neon-blue text-white text-xs sm:text-sm rounded-full">
                Client Dashboard
              </span>
            </div>
            <div className="flex items-center space-x-2 sm:space-x-4">
              <div className="flex items-center space-x-2 sm:space-x-3">
                <Avatar className="h-8 w-8 sm:h-10 sm:w-10">
                  <AvatarImage src={`https://i.pravatar.cc/150?img=${user.id?.slice(-1) || '2'}`} />
                  <AvatarFallback className="bg-gradient-to-br from-neon-blue to-electric-purple text-white font-bold text-xs sm:text-sm">
                    {user.name?.charAt(0) || 'C'}
                  </AvatarFallback>
                </Avatar>
                <div className="text-right hidden sm:block">
                  <div className="text-sm font-medium text-gray-900">Welcome, {user.name}!</div>
                  <div className="text-xs text-gray-500">Client • 12 gigs posted</div>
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
          {/* Post New Gig Section */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Plus className="h-5 w-5 mr-2" />
                    Post a New Gig
                  </CardTitle>
                  <CardDescription>
                    Find the perfect creator for your project
                  </CardDescription>
                </CardHeader>
                <CardContent className="px-3 sm:px-6">
                  {!showNewGigForm ? (
                    <Button 
                      onClick={() => setShowNewGigForm(true)}
                      className="w-full gradient-bg text-white text-sm sm:text-base"
                    >
                      <Plus className="h-3 w-3 sm:h-4 sm:w-4 mr-2" />
                      Create New Gig
                    </Button>
                  ) : (
                    <Form {...form}>
                      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                        <FormField
                          control={form.control}
                          name="title"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Gig Title</FormLabel>
                              <FormControl>
                                <Input
                                  placeholder="e.g., Product Photography Session"
                                  {...field}
                                  className="focus:border-electric-purple focus:ring-electric-purple"
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <FormField
                          control={form.control}
                          name="description"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Description</FormLabel>
                              <FormControl>
                                <Textarea
                                  placeholder="Describe what you need..."
                                  rows={3}
                                  {...field}
                                  className="focus:border-electric-purple focus:ring-electric-purple"
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <FormField
                          control={form.control}
                          name="location"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Location</FormLabel>
                              <FormControl>
                                <Input
                                  placeholder="e.g., Downtown NYC"
                                  {...field}
                                  className="focus:border-electric-purple focus:ring-electric-purple"
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <FormField
                          control={form.control}
                          name="category"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Category</FormLabel>
                              <Select onValueChange={field.onChange} value={field.value}>
                                <FormControl>
                                  <SelectTrigger>
                                    <SelectValue placeholder="Select category" />
                                  </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                  {GIG_CATEGORIES.map((category) => (
                                    <SelectItem key={category} value={category.toLowerCase().replace(/\s+/g, '')}>
                                      {category}
                                    </SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <FormField
                          control={form.control}
                          name="budget"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Budget ($)</FormLabel>
                              <FormControl>
                                <Input
                                  type="number"
                                  placeholder="100"
                                  {...field}
                                  onChange={(e) => field.onChange(parseInt(e.target.value) || 0)}
                                  className="focus:border-electric-purple focus:ring-electric-purple"
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <div className="flex space-x-2">
                          <Button
                            type="submit"
                            className="flex-1 gradient-bg text-white"
                            disabled={createGigMutation.isPending}
                          >
                            {createGigMutation.isPending ? "Posting..." : "Post Gig"}
                          </Button>
                          <Button
                            type="button"
                            variant="outline"
                            onClick={() => setShowNewGigForm(false)}
                          >
                            Cancel
                          </Button>
                        </div>
                      </form>
                    </Form>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          </div>

          {/* My Gigs Section */}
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
                    My Posted Gigs
                  </CardTitle>
                  <CardDescription>
                    Manage your active and completed gigs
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
                          className="p-6 border rounded-lg hover:shadow-md transition-all"
                        >
                          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-3 gap-2">
                            <div className="flex-1">
                              <h3 className="text-base sm:text-lg font-semibold text-gray-900 leading-tight">{gig.title}</h3>
                              <span className={`inline-block px-2 py-1 text-xs font-medium rounded-full mt-1 ${getStatusColor(gig.status)}`}>
                                {gig.status.charAt(0).toUpperCase() + gig.status.slice(1)}
                              </span>
                            </div>
                            <span className="text-xl sm:text-2xl font-bold text-green-600">${gig.budget}</span>
                          </div>
                          <p className="text-gray-600 mb-3 text-sm sm:text-base line-clamp-2">{gig.description}</p>
                          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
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
                            <div className="flex flex-col sm:flex-row gap-2 sm:space-x-2">
                              <Button 
                                size="sm" 
                                variant="outline"
                                onClick={() => {
                                  setSelectedGig(gig);
                                  setShowGigDetails(true);
                                }}
                                className="w-full text-xs sm:text-sm"
                              >
                                <Eye className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2" />
                                <span className="hidden sm:inline">View Details</span>
                                <span className="sm:hidden">Details</span>
                              </Button>
                              {gig.status === 'open' && (
                                <Button 
                                  size="sm" 
                                  className="w-full bg-electric-purple hover:bg-electric-purple/90 text-white text-xs sm:text-sm"
                                  onClick={() => {
                                    setSelectedGig(gig);
                                    setShowApplicantsModal(true);
                                  }}
                                >
                                  <Users className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2" />
                                  <span className="hidden sm:inline">View Applicants</span>
                                  <span className="sm:hidden">Applicants</span>
                                </Button>
                              )}
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-12">
                      <Briefcase className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                      <h3 className="text-lg font-medium text-gray-900 mb-2">No gigs posted yet</h3>
                      <p className="text-gray-600">
                        Post your first gig to start connecting with talented creators!
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </motion.div>

            {/* Available Creators Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mt-8"
            >
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Users className="h-5 w-5 mr-2" />
                    Available Creators
                  </CardTitle>
                  <CardDescription>
                    Browse talented creators in your area
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {creatorsLoading ? (
                    <div className="grid md:grid-cols-2 gap-4">
                      {[1, 2, 3, 4].map(i => (
                        <div key={i} className="p-4 border rounded-lg">
                          <div className="h-4 bg-gray-200 rounded animate-pulse mb-2"></div>
                          <div className="h-3 bg-gray-200 rounded animate-pulse mb-2"></div>
                          <div className="h-3 bg-gray-200 rounded animate-pulse w-1/2"></div>
                        </div>
                      ))}
                    </div>
                  ) : creatorsData?.creators && creatorsData.creators.length > 0 ? (
                    <div className="grid md:grid-cols-2 gap-4">
                      {creatorsData?.creators?.map((creator: any) => (
                        <motion.div
                          key={creator._id}
                          initial={{ opacity: 0, scale: 0.95 }}
                          animate={{ opacity: 1, scale: 1 }}
                          whileHover={{ scale: 1.02 }}
                          className="p-4 border rounded-lg hover:shadow-md transition-all cursor-pointer"
                        >
                          <div className="flex items-center mb-3">
                            <Avatar className="h-12 w-12 mr-3">
                              <AvatarImage src={`https://i.pravatar.cc/150?img=${creator._id?.slice(-1) || '1'}`} />
                              <AvatarFallback className="bg-gradient-to-br from-electric-purple to-neon-blue text-white font-bold">
                                {creator.user?.name?.charAt(0) || 'C'}
                              </AvatarFallback>
                            </Avatar>
                            <div className="ml-3 flex-1">
                              <div className="flex items-center justify-between">
                                <h4 className="font-semibold text-gray-900">{creator.userId?.name}</h4>
                                <span className={`px-2 py-1 text-xs rounded-full ${
                                  creator.availability === 'available' 
                                    ? 'bg-green-100 text-green-800' 
                                    : creator.availability === 'busy'
                                    ? 'bg-yellow-100 text-yellow-800'
                                    : 'bg-red-100 text-red-800'
                                }`}>
                                  {creator.availability || 'Available'}
                                </span>
                              </div>
                              <div className="flex items-center">
                                <Star className="h-4 w-4 text-yellow-400 mr-1" />
                                <span className="text-sm text-gray-600">{creator.rating || 0} rating</span>
                              </div>
                            </div>
                          </div>
                          <div className="space-y-3">
                            <p className="text-sm text-gray-600">
                              <strong>Skills:</strong> {creator.categories?.join(", ") || "Photography, Editing"}
                            </p>
                            <p className="text-sm text-gray-600">
                              <strong>Completed Gigs:</strong> {creator.completedGigs || 15}
                            </p>
                            <div className="flex space-x-2">
                              <Button 
                                size="sm" 
                                variant="outline"
                                onClick={() => {
                                  setSelectedCreator(creator);
                                  setShowCreatorProfile(true);
                                }}
                                className="text-xs sm:text-sm flex-1"
                              >
                                <span className="hidden sm:inline">View Profile</span>
                                <span className="sm:hidden">Profile</span>
                              </Button>
                              <Button 
                                size="sm" 
                                variant="outline"
                                onClick={() => {
                                  setChatPartner({
                                    id: creator._id,
                                    name: creator.user?.name || "Creator",
                                    role: "creator"
                                  });
                                  setShowChatModal(true);
                                }}
                                className="text-xs sm:text-sm flex-1"
                              >
                                <MessageCircle className="h-3 w-3 sm:h-4 sm:w-4 mr-1" />
                                Chat
                              </Button>
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-8">
                      <Users className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                      <h3 className="text-lg font-medium text-gray-900 mb-2">No creators available</h3>
                      <p className="text-gray-600">
                        Check back later to see available creators in your area
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </div>

      {/* View Applicants Modal */}
      <ViewApplicantsModal
        gig={selectedGig}
        isOpen={showApplicantsModal}
        onClose={() => {
          setShowApplicantsModal(false);
          setSelectedGig(null);
        }}
      />

      {/* Gig Details Modal */}
      <GigDetailsModal
        isOpen={showGigDetails}
        onClose={() => {
          setShowGigDetails(false);
          setSelectedGig(null);
        }}
        gig={selectedGig}
        onViewApplicants={() => {
          setShowGigDetails(false);
          setShowApplicantsModal(true);
        }}
        canViewApplicants={true}
      />

      {/* Creator Profile Modal */}
      <CreatorProfileModal
        isOpen={showCreatorProfile}
        onClose={() => {
          setShowCreatorProfile(false);
          setSelectedCreator(null);
        }}
        creatorId={selectedCreator?._id || ""}
        onChatClick={(creator) => {
          setShowCreatorProfile(false);
          setChatPartner({
            id: creator._id,
            name: creator.name,
            role: "creator"
          });
          setShowChatModal(true);
        }}
        onBookClick={(creator) => {
          toast({
            title: "Book Creator",
            description: `Booking functionality for ${creator.name} coming soon!`
          });
        }}
      />

      {/* Chat Modal */}
      <ChatModal
        isOpen={showChatModal && !!chatPartner}
        onClose={() => {
          setShowChatModal(false);
          setChatPartner(null);
        }}
        chatPartner={chatPartner}
        currentUser={{
          id: user?.id || "demo-client-id",
          name: user?.name || "Demo Client",
          role: "client"
        }}
      />
    </div>
  );
}