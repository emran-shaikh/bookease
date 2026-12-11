import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { AuthProvider } from "@/lib/auth";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { RoleProtectedRoute } from "@/components/RoleProtectedRoute";
import Index from "./pages/Index";
import Auth from "./pages/Auth";
import AuthCallback from "./pages/AuthCallback";
import Courts from "./pages/Courts";
import CourtDetail from "./pages/CourtDetail";
import Venues from "./pages/Venues";
import VenueDetail from "./pages/VenueDetail";
import Sports from "./pages/Sports";
import SportDetail from "./pages/SportDetail";
import MatchFinder from "./pages/MatchFinder";
import BookCourt from "./pages/BookCourt";
import Dashboard from "./pages/Dashboard";
import OwnerDashboard from "./pages/OwnerDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import CompleteProfile from "./pages/CompleteProfile";
import ReviewPage from "./pages/ReviewPage";
import Favorites from "./pages/Favorites";
import NotFound from "./pages/NotFound";
import ChatBot from "./components/ChatBot";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import TermsConditions from "./pages/TermsConditions";
import RefundPolicy from "./pages/RefundPolicy";
import ServicePolicy from "./pages/ServicePolicy";
import WhatsAppSimulator from "./pages/WhatsAppSimulator";
import BookingGuide from "./pages/BookingGuide";

const queryClient = new QueryClient();

const App = () => (
  <HelmetProvider>
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <AuthProvider>
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/auth" element={<Auth />} />
              <Route path="/auth/callback" element={<AuthCallback />} />
              <Route path="/courts" element={<Courts />} />
              <Route path="/courts/:slug" element={<CourtDetail />} />
              <Route path="/venues" element={<Venues />} />
              <Route path="/venues/:venueSlug" element={<VenueDetail />} />
              <Route path="/sports" element={<Sports />} />
              <Route path="/sports/:sportType" element={<SportDetail />} />
              <Route path="/matches" element={<MatchFinder />} />
              <Route
                path="/book/:slug"
                element={
                  <ProtectedRoute>
                    <BookCourt />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/dashboard"
                element={
                  <RoleProtectedRoute allowedRole="customer">
                    <Dashboard />
                  </RoleProtectedRoute>
                }
              />
              <Route
                path="/owner"
                element={
                  <RoleProtectedRoute allowedRole="court_owner">
                    <OwnerDashboard />
                  </RoleProtectedRoute>
                }
              />
              <Route
                path="/admin"
                element={
                  <RoleProtectedRoute allowedRole="admin">
                    <AdminDashboard />
                  </RoleProtectedRoute>
                }
              />
              <Route
                path="/complete-profile"
                element={
                  <ProtectedRoute>
                    <CompleteProfile />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/review/:bookingId"
                element={
                  <ProtectedRoute>
                    <ReviewPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/favorites"
                element={
                  <ProtectedRoute>
                    <Favorites />
                  </ProtectedRoute>
                }
              />
              <Route path="/privacy-policy" element={<PrivacyPolicy />} />
              <Route path="/terms-conditions" element={<TermsConditions />} />
              <Route path="/refund-policy" element={<RefundPolicy />} />
              <Route path="/service-policy" element={<ServicePolicy />} />
              <Route path="/booking-guide" element={<BookingGuide />} />
              <Route path="/whatsapp-test" element={<WhatsAppSimulator />} />
              {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
              <Route path="*" element={<NotFound />} />
            </Routes>
            <ChatBot />
          </AuthProvider>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  </HelmetProvider>
);

export default App;
