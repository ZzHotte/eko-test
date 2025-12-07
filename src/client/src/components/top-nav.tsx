import React, { useContext } from "react";
import { useLocation } from "wouter";
import { Leaf, UserIcon, ChevronDown, Settings, Shield, LogOut } from "lucide-react";
import { AuthContext } from "@/context/AuthContext";
import { getDashboardRoute } from "@/utils/dashboardRouteSelector";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

export function TopNav() {
  const [location, navigate] = useLocation();
  const { user, setUser } = useContext(AuthContext);

  const handleLogoClick = () => {
    if (location === "/") {
      // If already on home page, navigate to user's dashboard
      const dashboardRoute = getDashboardRoute(user);
      navigate(dashboardRoute);
    } else {
      // If not on home page, navigate to home
      navigate("/");
    }
  };

  const handleLogout = async () => {
    try {
      const response = await fetch(`/api/auth/logout`, {
        method: 'POST',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
        }
      });

      if (response.ok) {
        localStorage.removeItem('demoUser');
        setUser(null);
        navigate('/');
      } else {
        console.error('Logout failed');
      }
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  return (
    <nav className="w-full bg-white/80 backdrop-blur-sm border-b border-gray-200/50 sticky top-0 z-40">
      <div className="max-w-screen-xl mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div 
            className="flex items-center cursor-pointer hover:opacity-80 transition-opacity duration-200"
            onClick={handleLogoClick}
          >
            <Leaf className="h-8 w-8 text-primary mr-2" />
            <span className="text-xl font-bold bg-gradient-to-r from-green-600 to-blue-600 text-transparent bg-clip-text">
              EkoEarn
            </span>
          </div>

          {/* Navigation Links */}
          <div className="flex items-center space-x-6">
            {user ? (
              <>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <button className="flex items-center gap-2 text-gray-700 hover:text-green-600 font-medium transition-colors duration-200">
                      <UserIcon className="h-4 w-4" />
                      Account
                      <ChevronDown className="h-3 w-3" />
                    </button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-56">
                    <DropdownMenuItem onClick={() => navigate('/account-settings')}>
                      <Settings className="h-4 w-4 mr-2" />
                      Account Settings
                    </DropdownMenuItem>
                    {user.role === 'ADMIN' && (
                      <DropdownMenuItem onClick={() => navigate('/admin/users')}>
                        <Shield className="h-4 w-4 mr-2" />
                        Admin Console
                      </DropdownMenuItem>
                    )}
                  </DropdownMenuContent>
                </DropdownMenu>
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-2 text-gray-700 hover:text-red-600 font-medium transition-colors duration-200"
                >
                  <LogOut className="h-4 w-4" />
                  Logout
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={() => navigate('/login')}
                  className="text-gray-700 hover:text-green-600 font-medium transition-colors duration-200"
                >
                  Login
                </button>
                <button
                  onClick={() => navigate('/signup')}
                  className="text-gray-700 hover:text-green-600 font-medium transition-colors duration-200"
                >
                  Sign Up
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
