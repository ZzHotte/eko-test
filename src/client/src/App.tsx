import * as React from "react";
import { Switch, Route, useLocation } from "wouter";
import { Toaster } from "@/components/ui/toaster";
import { Nav } from "@/components/nav";
import Home from "@/pages/home";
import Profile from "@/pages/profile";
import Leaderboard from "@/pages/leaderboard";
import Communities from "@/pages/communities";
import Challenges from "@/pages/challenges";
import ProgressTracking from "@/pages/progress";
import Rewards from "@/pages/rewards";
import Products from "@/pages/products";
import Partners from "@/pages/partners";
import PartnerDashboard from "@/pages/partner-dashboard";
import Checkout from "@/pages/checkout";
import ApplePage from "@/pages/partners/apple";
import UberPage from "@/pages/partners/uber";
import WalmartPage from "@/pages/partners/walmart";
import AmazonPage from "@/pages/partners/amazon";
import Dashboard from "@/pages/dashboard";
import IndividualDashboard from "@/pages/indv-dashboard";
import BusinessDashboard from "@/pages/bus-dashboard";
import GovernmentDashboard from "@/pages/gov-dashboard";
import EducationDashboardPage from "@/pages/edu-dashboard";
import NotFound from "@/pages/not-found";
import { LeafyChat } from "@/components/leafy-chat";
import { EcoMirror } from "@/components/eco-mirror/EcoMirror";
import { CarbonCalculator } from "@/components/carbon-calculator/CarbonCalculator";
import Marketplace from "@/pages/marketplace";
import { OnboardingModal } from "@/components/onboarding-modal";
import { UserProvider } from "@/context/UserContext";
import EkoLearn from "@/pages/ekolearn";
import ResetPage from "@/pages/reset"

// Auth plumbing
import { AuthProvider } from "@/context/AuthContext";
import AuthGuard from "@/components/AuthGuard";
import AdminGuard from "@/components/AdminGuard";
import RoleGuard from "@/components/RoleGuard";

// New public pages
import LoginPage from "@/pages/login";
import SignupPage from "@/pages/signup";
import ForgotPage from "@/pages/forgot";
import ContactAdmin from "@/pages/contact-admin";
import AccountSettings from "@/pages/account-settings";

// Admin pages
import AdminUsers from "@/pages/admin/users";
import AdminInstitutions from "@/pages/admin/institutions";
import AdminAuditLogs from "@/pages/admin/audit-logs";

// Set password page
import SetPassword from "@/pages/set-password";

// Utils
import { getDashboardRouteByType } from "@/utils/dashboardRouteSelector";

const Router: React.FC = () => {
  return (
    <Switch>
      {/* Public routes */}
      <Route path="/" component={Home} />
      <Route path="/login" component={LoginPage} />
      <Route path="/signup" component={SignupPage} />
      <Route path="/forgot" component={ForgotPage} />
      <Route path="/contact-admin" component={ContactAdmin} />
      <Route path="/ekolearn" component={EkoLearn} />
      <Route path="/reset" component={ResetPage} />

      {/* Protected user routes */}
      <AuthGuard>
        <RoleGuard>
          <Route path="/dashboard" component={Dashboard} />
          <Route path="/indv-dashboard" component={IndividualDashboard} />
          <Route path="/bus-dashboard" component={BusinessDashboard} />
          <Route path="/gov-dashboard" component={GovernmentDashboard} />
          <Route path="/edu-dashboard" component={EducationDashboardPage} />
          <Route path="/education" component={Dashboard} />
        </RoleGuard>
        <Route path="/account-settings" component={AccountSettings} />
        <Route path="/set-password" component={SetPassword} />
        <Route path="/profile" component={Profile} />
        <Route path="/leaderboard" component={Leaderboard} />
        <Route path="/communities" component={Communities} />
        <Route path="/challenges" component={Challenges} />
        <Route path="/progress" component={ProgressTracking} />
        <Route path="/rewards" component={Rewards} />
        <Route path="/products/:sdgGoal" component={Products} />
        <Route path="/marketplace" component={Marketplace} />
        <Route path="/checkout" component={Checkout} />
        <Route path="/partners" component={Partners} />
        <Route path="/partner-dashboard" component={PartnerDashboard} />
        <Route path="/partners/apple" component={ApplePage} />
        <Route path="/partners/uber" component={UberPage} />
        <Route path="/partners/walmart" component={WalmartPage} />
        <Route path="/partners/amazon" component={AmazonPage} />

        {/* Admin-only routes */}
        <AdminGuard>
          <Route path="/admin/users" component={AdminUsers} />
          <Route path="/admin/institutions" component={AdminInstitutions} />
          <Route path="/admin/audit-logs" component={AdminAuditLogs} />
        </AdminGuard>
      </AuthGuard>

      <Route component={NotFound} />
    </Switch>
  );
};

const App: React.FC = () => {
  const [isChatOpen, setIsChatOpen] = React.useState(false);
  const [isEcoMirrorOpen, setIsEcoMirrorOpen] = React.useState(false);
  const [isCalculatorOpen, setIsCalculatorOpen] = React.useState(false);
  const [isOnboardingOpen, setIsOnboardingOpen] = React.useState(false);
  const [userPoints, setUserPoints] = React.useState(0);
  const [path, setLocation] = useLocation();
  const previousPathRef = React.useRef<string | undefined>(undefined);

  // hide nav & overlays on auth-related public pages
  const hideChrome = ["/login", "/signup", "/forgot", "/contact-admin", "/set-password"].includes(path);

  React.useEffect(() => {
    const previousPath = previousPathRef.current;
    if (path === '/') {
      // Check if this is a navigation from another internal page
      const wasInternalNavigation = previousPath !== undefined && previousPath !== '/';
      
      if (wasInternalNavigation) {
        // We navigated from another page to home
        // Check if onboarding has been completed in this session
        const onboardingCompleted = sessionStorage.getItem('onboardingCompleted');
        setIsOnboardingOpen(!onboardingCompleted);
      } else {
        // This is either initial load or refresh on home page
        // Clear completion status and show modal
        sessionStorage.removeItem('onboardingCompleted');
        setIsOnboardingOpen(true);
      }
    } else {
      setIsOnboardingOpen(false);
    }
    previousPathRef.current = path;
  }, [path]);

  React.useEffect(() => {
    const handleOpenCalculator = () => {
      setIsCalculatorOpen(true);
    };
    window.addEventListener('openCalculator', handleOpenCalculator);
    return () => {
      window.removeEventListener('openCalculator', handleOpenCalculator);
    };
  }, []);

  const handleOnboardingComplete = (userType?: string) => {
    setIsOnboardingOpen(false);
    setUserPoints(prev => prev + 50);
    sessionStorage.setItem('onboardingCompleted', 'true');
    
    // Redirect to appropriate dashboard based on user type
    const dashboardRoute = getDashboardRouteByType(userType);
    setLocation(dashboardRoute);
  };

  return (
    <AuthProvider>
      <UserProvider>
        <div className="min-h-screen bg-gray-50">
          {!hideChrome && (
            <OnboardingModal
              isOpen={isOnboardingOpen}
              onClose={() => setIsOnboardingOpen(false)}
              onComplete={handleOnboardingComplete}
            />
          )}
          <main className="pb-16 md:pb-0">
            <Router />
          </main>
          {!hideChrome && (
            <>
              <Nav 
                onChatToggle={() => setIsChatOpen(!isChatOpen)} 
                onEcoMirrorToggle={() => setIsEcoMirrorOpen(!isEcoMirrorOpen)}
                onCalculatorToggle={() => setIsCalculatorOpen(!isCalculatorOpen)}
              />
              <LeafyChat isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} />
              <EcoMirror isOpen={isEcoMirrorOpen} onClose={() => setIsEcoMirrorOpen(false)} />
              <CarbonCalculator isOpen={isCalculatorOpen} onClose={() => setIsCalculatorOpen(false)} />
            </>
          )}
          <Toaster />
        </div>
      </UserProvider>
    </AuthProvider>
  );
};

export default App;
