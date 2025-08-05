import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { 
  Camera, 
  Video, 
  Plus, 
  UserPlus, 
  Users, 
  MessageCircle, 
  Zap, 
  MapPin, 
  Star, 
  MousePointer, 
  BarChart3,
  Briefcase,
  Mail,
  Phone,
  Twitter,
  Instagram,
  Linkedin,
  Facebook,
  Menu,
  X
} from "lucide-react";

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-off-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-white/90 backdrop-blur-md border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <div className="text-2xl font-bold gradient-bg bg-clip-text text-transparent">
                ConnectGig
              </div>
            </div>
            
            {/* Desktop Navigation */}
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-8">
                <button 
                  onClick={() => scrollToSection('hero')}
                  className="text-gray-700 hover:text-electric-purple transition-colors duration-300"
                >
                  Home
                </button>
                <button 
                  onClick={() => scrollToSection('how-it-works')}
                  className="text-gray-700 hover:text-electric-purple transition-colors duration-300"
                >
                  How It Works
                </button>
                <button 
                  onClick={() => scrollToSection('features')}
                  className="text-gray-700 hover:text-electric-purple transition-colors duration-300"
                >
                  Features
                </button>
                <button 
                  onClick={() => scrollToSection('testimonials')}
                  className="text-gray-700 hover:text-electric-purple transition-colors duration-300"
                >
                  Reviews
                </button>
              </div>
            </div>
            
            {/* Desktop Navigation Links */}
            <div className="hidden md:flex items-center space-x-4">
              <Link href="/creator-dashboard">
                <Button variant="ghost" className="text-gray-700 hover:text-electric-purple">
                  Creator
                </Button>
              </Link>
              <Link href="/client-dashboard">
                <Button variant="ghost" className="text-gray-700 hover:text-electric-purple">
                  Client
                </Button>
              </Link>
              <Link href="/login">
                <Button variant="ghost" className="text-gray-700 hover:text-electric-purple">
                  Login
                </Button>
              </Link>
              <Link href="/signup">
                <Button className="gradient-bg text-white hover:opacity-90">
                  Sign Up
                </Button>
              </Link>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
              >
                {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </Button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden bg-white border-t border-gray-200"
          >
            <div className="px-2 pt-2 pb-3 space-y-1">
              <button 
                onClick={() => scrollToSection('hero')}
                className="block px-3 py-2 text-gray-700 hover:text-electric-purple w-full text-left"
              >
                Home
              </button>
              <button 
                onClick={() => scrollToSection('how-it-works')}
                className="block px-3 py-2 text-gray-700 hover:text-electric-purple w-full text-left"
              >
                How It Works
              </button>
              <button 
                onClick={() => scrollToSection('features')}
                className="block px-3 py-2 text-gray-700 hover:text-electric-purple w-full text-left"
              >
                Features
              </button>
              <button 
                onClick={() => scrollToSection('testimonials')}
                className="block px-3 py-2 text-gray-700 hover:text-electric-purple w-full text-left"
              >
                Reviews
              </button>
              <Link href="/creator-dashboard">
                <Button variant="ghost" className="text-gray-700 hover:text-electric-purple justify-start w-full">
                  Creator
                </Button>
              </Link>
              <Link href="/client-dashboard">
                <Button variant="ghost" className="text-gray-700 hover:text-electric-purple justify-start w-full">
                  Client
                </Button>
              </Link>
              <div className="flex flex-col space-y-2 px-3 pt-2">
                <Link href="/login">
                  <Button variant="ghost" className="text-gray-700 hover:text-electric-purple justify-start">
                    Login
                  </Button>
                </Link>
                <Link href="/signup">
                  <Button className="gradient-bg text-white justify-start">
                    Sign Up
                  </Button>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="hero" className="relative min-h-screen flex items-center overflow-hidden pt-16">
        <div className="absolute inset-0 mesh-bg opacity-20"></div>
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="absolute top-20 right-10 w-32 h-32 blob-bg opacity-30"
        />
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="absolute bottom-20 left-10 w-48 h-48 blob-bg opacity-20"
        />
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-left">
              <motion.h1 
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="text-5xl lg:text-7xl font-bold leading-tight mb-6"
              >
                Find Local Gigs{" "}
                <span className="gradient-bg bg-clip-text text-transparent">Instantly</span>
              </motion.h1>
              <motion.h2 
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="text-2xl lg:text-3xl font-semibold text-gray-700 mb-8"
              >
                Hire Creators on the Go.
              </motion.h2>
              <motion.p 
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="text-xl text-gray-600 mb-10 max-w-2xl"
              >
                Connect freelancers with real-time short-term gigs near them using maps, chat, and instant matching.
              </motion.p>
              
              <motion.div 
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
              >
                <Link href="/signup">
                  <Button 
                    size="lg" 
                    className="gradient-bg text-white px-8 py-4 text-lg font-semibold hover:scale-105 transition-transform duration-300 shadow-lg"
                  >
                    <Plus className="mr-2 h-5 w-5" />
                    Post a Gig
                  </Button>
                </Link>
                <Link href="/signup">
                  <Button 
                    size="lg" 
                    variant="outline" 
                    className="border-2 border-electric-purple text-electric-purple px-8 py-4 text-lg font-semibold hover:bg-electric-purple hover:text-white hover:scale-105 transition-all duration-300 shadow-lg"
                  >
                    <UserPlus className="mr-2 h-5 w-5" />
                    Join as Creator
                  </Button>
                </Link>
              </motion.div>
            </div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="relative"
            >
              <img 
                src="https://images.unsplash.com/photo-1542038784456-1ea8e935640e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600" 
                alt="Professional photographer working with client" 
                className="rounded-3xl shadow-2xl w-full h-auto hover:scale-105 transition-transform duration-300" 
              />
              
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute -top-4 -right-4 bg-sunset-orange text-white p-4 rounded-2xl shadow-lg"
              >
                <Camera className="h-6 w-6" />
              </motion.div>
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity, delay: 1 }}
                className="absolute -bottom-4 -left-4 bg-sky-blue text-white p-4 rounded-2xl shadow-lg"
              >
                <Video className="h-6 w-6" />
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              How <span className="gradient-bg bg-clip-text text-transparent">It Works</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Get your creative projects done in three simple steps
            </p>
          </motion.div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Plus,
                step: "STEP 1",
                title: "Post a Gig Request",
                description: "Describe your project, set your budget, and specify your location. Our platform instantly notifies nearby creators.",
                colors: "from-electric-purple to-neon-blue"
              },
              {
                icon: Users,
                step: "STEP 2", 
                title: "Nearby Creators Accept",
                description: "Qualified freelancers in your area receive instant notifications and can accept your gig with one tap.",
                colors: "from-sunset-orange to-sky-blue"
              },
              {
                icon: MessageCircle,
                step: "STEP 3",
                title: "Chat, Track, and Get It Done",
                description: "Communicate directly, track progress in real-time, and receive your completed project quickly.",
                colors: "from-neon-blue to-sky-blue"
              }
            ].map((item, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="text-center group"
              >
                <div className={`bg-gradient-to-br ${item.colors} w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <item.icon className="h-8 w-8 text-white" />
                </div>
                <div className="bg-electric-purple text-white text-sm font-bold px-3 py-1 rounded-full inline-block mb-4">
                  {item.step}
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{item.title}</h3>
                <p className="text-gray-600 text-lg">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Powerful <span className="gradient-bg bg-clip-text text-transparent">Features</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Everything you need to connect, collaborate, and complete projects seamlessly
            </p>
          </motion.div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Zap,
                title: "Real-time Gig Matching",
                description: "Advanced algorithms instantly match you with the perfect creators based on skills, location, and availability.",
                bgColor: "bg-electric-purple"
              },
              {
                icon: MapPin,
                title: "Geolocation Tracking", 
                description: "Find creators within your preferred radius and track project progress with integrated GPS functionality.",
                bgColor: "bg-neon-blue"
              },
              {
                icon: MessageCircle,
                title: "Secure In-app Chat",
                description: "Communicate safely with encrypted messaging, file sharing, and project milestone tracking.",
                bgColor: "bg-sunset-orange"
              },
              {
                icon: Star,
                title: "Profile & Ratings",
                description: "Detailed profiles with portfolios, verified reviews, and rating systems ensure quality connections.",
                bgColor: "bg-sky-blue"
              },
              {
                icon: MousePointer,
                title: "One-Click Accept or Decline",
                description: "Streamlined decision-making with instant acceptance or decline options for maximum efficiency.",
                bgColor: "bg-electric-purple"
              },
              {
                icon: BarChart3,
                title: "Creator & Client Dashboard",
                description: "Comprehensive dashboards with analytics, earnings tracking, and project management tools.",
                bgColor: "bg-neon-blue"
              }
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -5, boxShadow: "0 20px 40px rgba(168, 85, 247, 0.2)" }}
                className="bg-white p-8 rounded-2xl shadow-lg transition-all duration-300 cursor-pointer"
              >
                <div className={`${feature.bgColor} w-16 h-16 rounded-xl flex items-center justify-center mb-6`}>
                  <feature.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              What Our <span className="gradient-bg bg-clip-text text-transparent">Community</span> Says
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Real stories from creators and clients who've found success on ConnectGig
            </p>
          </motion.div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                rating: 5,
                text: "ConnectGig transformed my freelance photography business. I get local gigs within hours of posting, and the clients are amazing!",
                author: "Sarah Chen",
                role: "Photographer",
                avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=100&h=100"
              },
              {
                rating: 5,
                text: "As a startup founder, I needed quick video content. ConnectGig connected me with a talented editor in my area within minutes!",
                author: "Marcus Johnson", 
                role: "Startup Founder",
                avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=100&h=100"
              },
              {
                rating: 5,
                text: "The real-time matching is incredible. I've tripled my income doing video editing gigs through ConnectGig's platform.",
                author: "Alex Rivera",
                role: "Video Editor", 
                avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=100&h=100"
              }
            ].map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05 }}
                className="bg-gray-50 p-8 rounded-2xl shadow-lg cursor-pointer"
              >
                <div className="flex items-center mb-4">
                  <div className="flex text-sunset-orange text-xl">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 fill-current" />
                    ))}
                  </div>
                  <span className="ml-2 text-gray-600 font-medium">5.0</span>
                </div>
                <p className="text-gray-700 mb-6 italic">"{testimonial.text}"</p>
                <div className="flex items-center">
                  <img 
                    src={testimonial.avatar} 
                    alt={testimonial.author} 
                    className="w-12 h-12 rounded-full object-cover mr-4" 
                  />
                  <div>
                    <div className="font-semibold text-gray-900">{testimonial.author}</div>
                    <div className="text-gray-600 text-sm">{testimonial.role}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="cta" className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 gradient-bg"></div>
        <div className="absolute inset-0 mesh-bg opacity-30"></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h2 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-4xl lg:text-6xl font-bold text-white mb-8"
          >
            Ready to Get Started?
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-xl text-white/90 mb-12 max-w-3xl mx-auto"
          >
            Join thousands of creators and clients who are already making magic happen on ConnectGig
          </motion.p>
          
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05 }}
              className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-8 cursor-pointer"
            >
              <div className="text-6xl mb-6">
                <Camera className="h-16 w-16 text-white mx-auto" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">For Creators</h3>
              <p className="text-white/80 mb-8">
                Turn your skills into income. Find local gigs that match your expertise and schedule.
              </p>
              <Button className="bg-white text-electric-purple hover:bg-gray-100 w-full">
                <MapPin className="mr-2 h-5 w-5" />
                I want to find gigs
              </Button>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05 }}
              className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-8 cursor-pointer"
            >
              <div className="text-6xl mb-6">
                <Briefcase className="h-16 w-16 text-white mx-auto" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">For Clients</h3>
              <p className="text-white/80 mb-8">
                Get your projects done fast. Connect with talented creators in your area instantly.
              </p>
              <Button className="bg-sunset-orange text-white hover:bg-orange-600 w-full">
                <Plus className="mr-2 h-5 w-5" />
                I want to hire talent
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-8">
              About <span className="gradient-bg bg-clip-text text-transparent">ConnectGig</span>
            </h2>
            <p className="text-xl text-gray-600 leading-relaxed">
              ConnectGig is revolutionizing the gig economy by creating instant connections between talented creators and clients who need their skills. Our mission is simple:{" "}
              <span className="font-semibold text-electric-purple">empowering creators to earn</span> while{" "}
              <span className="font-semibold text-neon-blue">helping clients get things done fast</span>. 
              With real-time matching, location-based discovery, and seamless communication tools, we're building the future of freelance work.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer id="footer" className="bg-deep-charcoal text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="md:col-span-2">
              <div className="text-3xl font-bold gradient-bg bg-clip-text text-transparent mb-4">
                ConnectGig
              </div>
              <p className="text-gray-300 mb-6 max-w-md">
                The future of freelance work. Connect, collaborate, and create amazing projects together.
              </p>
              <div className="flex space-x-4">
                <Button variant="ghost" size="sm" className="text-gray-300 hover:text-white p-2">
                  <Twitter className="h-5 w-5" />
                </Button>
                <Button variant="ghost" size="sm" className="text-gray-300 hover:text-white p-2">
                  <Instagram className="h-5 w-5" />
                </Button>
                <Button variant="ghost" size="sm" className="text-gray-300 hover:text-white p-2">
                  <Linkedin className="h-5 w-5" />
                </Button>
                <Button variant="ghost" size="sm" className="text-gray-300 hover:text-white p-2">
                  <Facebook className="h-5 w-5" />
                </Button>
              </div>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
              <ul className="space-y-2">
                <li>
                  <button 
                    onClick={() => scrollToSection('hero')}
                    className="text-gray-300 hover:text-white transition-colors duration-300"
                  >
                    Home
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => scrollToSection('features')}
                    className="text-gray-300 hover:text-white transition-colors duration-300"
                  >
                    Features
                  </button>
                </li>
                <li>
                  <Button variant="ghost" className="text-gray-300 hover:text-white p-0 h-auto font-normal">
                    Login
                  </Button>
                </li>
                <li>
                  <Button variant="ghost" className="text-gray-300 hover:text-white p-0 h-auto font-normal">
                    Signup
                  </Button>
                </li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold mb-4">Contact</h3>
              <div className="space-y-2 text-gray-300">
                <p className="flex items-center">
                  <Mail className="mr-2 h-4 w-4" />
                  hello@connectgig.com
                </p>
                <p className="flex items-center">
                  <Phone className="mr-2 h-4 w-4" />
                  +1 (555) 123-4567
                </p>
              </div>
            </div>
          </div>
          
          <div className="border-t border-gray-700 mt-12 pt-8 text-center text-gray-400">
            <p>&copy; 2024 ConnectGig. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
