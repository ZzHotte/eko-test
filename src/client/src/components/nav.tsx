import { Link, useLocation } from "wouter";
import { Home, Trophy, User, Building, MessageSquare, Camera, Calculator, Menu, X, BookOpen, LogOut, User as UserIcon, ChevronDown, Settings, Shield, LayoutDashboard } from "lucide-react";
import { EcoBalance } from "@/components/eco-balance";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import React, { useState, useEffect, useContext } from "react";
import { EcoWalletModal } from "@/components/eco-wallet-modal";
import { AuthContext } from "@/context/AuthContext";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { getDashboardRoute } from "@/utils/dashboardRouteSelector";

interface NavProps {
  onChatToggle: () => void;
  onEcoMirrorToggle: () => void;
  onCalculatorToggle: () => void;
}

export function Nav({ onChatToggle, onEcoMirrorToggle, onCalculatorToggle }: NavProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isWalletOpen, setIsWalletOpen] = useState(false);
  const { user, setUser } = useContext(AuthContext);
  const [, navigate] = useLocation();

  // Add event listener for custom wallet open event
  useEffect(() => {
    const handleOpenWallet = () => {
      setIsWalletOpen(true);
    };
    
    window.addEventListener('openWallet', handleOpenWallet);
    
    return () => {
      window.removeEventListener('openWallet', handleOpenWallet);
    };
  }, []);

  const closeSheet = () => setIsOpen(false);

  const handleChatClick = () => {
    closeSheet();
    onChatToggle();
  };

  const handleEcoMirrorClick = () => {
    closeSheet();
    onEcoMirrorToggle();
  };

  const handleCalculatorClick = () => {
    closeSheet();
    onCalculatorToggle();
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
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 py-2 px-4 md:relative md:border-t-0">
      <div className="max-w-screen-xl mx-auto flex items-center justify-between">
        {/* Mobile Menu */}
        <div className="md:hidden">
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-[80vw] sm:w-[350px]">
              <SheetHeader>
                <SheetTitle>Menu</SheetTitle>
              </SheetHeader>
              <div className="flex flex-col gap-4 mt-6">
                <Link href="/" onClick={closeSheet}>
                  <button className="flex items-center gap-3 w-full p-2 text-left text-gray-600 hover:text-primary hover:bg-primary/10 rounded-lg">
                    <Home size={24} />
                    <span>Home</span>
                  </button>
                </Link>
                <Link href={getDashboardRoute(user)} onClick={closeSheet}>
                  <button className="flex items-center gap-3 w-full p-2 text-left text-gray-600 hover:text-primary hover:bg-primary/10 rounded-lg">
                    <LayoutDashboard size={24} />
                    <span>Dashboard</span>
                  </button>
                </Link>
                <Link href="/ekolearn" onClick={closeSheet}>
                  <button className="flex items-center gap-3 w-full p-2 text-left text-gray-600 hover:text-primary hover:bg-primary/10 rounded-lg">
                    <BookOpen size={24} />
                    <span>EkoLearn</span>
                  </button>
                </Link>
                <Link href="/leaderboard" onClick={closeSheet}>
                  <button className="flex items-center gap-3 w-full p-2 text-left text-gray-600 hover:text-primary hover:bg-primary/10 rounded-lg">
                    <Trophy size={24} />
                    <span>Leaderboard</span>
                  </button>
                </Link>
                <Link href="/partners" onClick={closeSheet}>
                  <button className="flex items-center gap-3 w-full p-2 text-left text-gray-600 hover:text-primary hover:bg-primary/10 rounded-lg">
                    <Building size={24} />
                    <span>Partners</span>
                  </button>
                </Link>
                <button
                  onClick={handleCalculatorClick}
                  className="flex items-center gap-3 w-full p-2 text-left text-gray-600 hover:text-primary hover:bg-primary/10 rounded-lg"
                >
                  <Calculator size={24} />
                  <span>Carbon Calculator</span>
                </button>
                <button
                  onClick={handleEcoMirrorClick}
                  className="flex items-center gap-3 w-full p-2 text-left text-gray-600 hover:text-primary hover:bg-primary/10 rounded-lg"
                >
                  <Camera size={24} />
                  <span>EcoMirror</span>
                </button>
                <button
                  onClick={handleChatClick}
                  className="flex items-center gap-3 w-full p-2 text-left text-gray-600 hover:text-primary hover:bg-primary/10 rounded-lg"
                >
                  <MessageSquare size={24} />
                  <span>Chat</span>
                </button>
                
                {user ? (
                  <>
                    <button
                      onClick={() => {
                        closeSheet();
                        navigate('/account-settings');
                      }}
                      className="flex items-center gap-3 w-full p-2 text-left text-gray-600 hover:text-primary hover:bg-primary/10 rounded-lg"
                    >
                      <Settings size={24} />
                      <span>Account Settings</span>
                    </button>
                    {user.role === 'ADMIN' && (
                      <button
                        onClick={() => {
                          closeSheet();
                          navigate('/admin/users');
                        }}
                        className="flex items-center gap-3 w-full p-2 text-left text-gray-600 hover:text-primary hover:bg-primary/10 rounded-lg"
                      >
                        <Shield size={24} />
                        <span>Admin Console</span>
                      </button>
                    )}
                    <button
                      onClick={() => {
                        closeSheet();
                        handleLogout();
                      }}
                      className="flex items-center gap-3 w-full p-2 text-left text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-lg"
                    >
                      <LogOut size={24} />
                      <span>Logout</span>
                    </button>
                  </>
                ) : null}
              </div>
            </SheetContent>
          </Sheet>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-4">
          <Link href="/">
            <button className="flex flex-col items-center text-sm text-gray-600 hover:text-primary">
              <Home size={24} />
              <span>Home</span>
            </button>
          </Link>
          <Link href={getDashboardRoute(user)}>
            <button className="flex flex-col items-center text-sm text-gray-600 hover:text-primary">
              <LayoutDashboard size={24} />
              <span>Dashboard</span>
            </button>
          </Link>
          <Link href="/ekolearn">
            <button className="flex flex-col items-center text-sm text-gray-600 hover:text-primary">
              <BookOpen size={24} />
              <span>EkoLearn</span>
            </button>
          </Link>
          <Link href="/leaderboard">
            <button className="flex flex-col items-center text-sm text-gray-600 hover:text-primary">
              <Trophy size={24} />
              <span>Leaderboard</span>
            </button>
          </Link>
          <Link href="/partners">
            <button className="flex flex-col items-center text-sm text-gray-600 hover:text-primary">
              <Building size={24} />
              <span>Partners</span>
            </button>
          </Link>
        </div>

        {/* Eco Balance - Always Visible */}
        <div onClick={() => setIsWalletOpen(true)} className="cursor-pointer">
          <EcoBalance />
        </div>

        {/* Desktop Action Buttons */}
        <div className="hidden md:flex items-center gap-4">
          <button
            onClick={onCalculatorToggle}
            className="flex flex-col items-center text-sm text-gray-600 hover:text-primary"
          >
            <Calculator size={24} />
            <span>Calculator</span>
          </button>
          <button
            onClick={onEcoMirrorToggle}
            className="flex flex-col items-center text-sm text-gray-600 hover:text-primary"
          >
            <Camera size={24} />
            <span>EcoMirror</span>
          </button>
          <button
            onClick={onChatToggle}
            className="flex flex-col items-center text-sm text-gray-600 hover:text-primary"
          >
            <MessageSquare size={24} />
            <span>Chat</span>
          </button>
        </div>
      </div>

      {/* Eco Wallet Modal */}
      <EcoWalletModal
        isOpen={isWalletOpen}
        onClose={() => setIsWalletOpen(false)}
      />
    </nav>
  );
}