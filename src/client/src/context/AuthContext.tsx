import React from "react";
import { getDashboardRouteByType } from "@/utils/dashboardRouteSelector";

type User = { 
  id: string; 
  email: string; 
  username?: string;
  role?: string;
  institutionType?: string | null;
  institutionId?: string | null;
  institutionName?: string | null;
} | null;


type Ctx = { 
  user: User; 
  setUser: (u: User) => void; 
  loading: boolean;
  createDemoUser: (userType: string) => void;
  clearDemoUser: () => void;
};
export const AuthContext = React.createContext<Ctx>({ 
  user: null, 
  setUser: () => {}, 
  loading: true,
  createDemoUser: () => {},
  clearDemoUser: () => {}
});


export function AuthProvider({ children }: { children: React.ReactNode }) {
const [user, setUser] = React.useState<User>(null);
const [loading, setLoading] = React.useState(true);

const createDemoUser = React.useCallback((userType: string) => {
  const demoUsers = {
    INDIVIDUAL: {
      id: '11',
      email: 'demo.individual@ekolearn.com',
      username: 'Demo Individual',
      role: 'ADMIN',
      institutionType: 'INDIVIDUAL',
      institutionId: '1000',
      isDemo: true
    },
    BUSINESS: {
      id: '12',
      email: 'demo.business@ekolearn.com',
      username: 'Demo Business',
      role: 'ADMIN',
      institutionType: 'BUSINESS',
      institutionId: '1001',
      isDemo: true
    },
    GOVERNMENT: {
      id: '13',
      email: 'demo.government@ekolearn.com',
      username: 'Demo Government',
      role: 'ADMIN',
      institutionType: 'GOVERNMENT',
      institutionId: '1002',
      isDemo: true
    },
    EDUCATION: {
      id: '14',
      email: 'demo.university@ekolearn.com',
      username: 'University of Sustainability',
      role: 'ADMIN',
      institutionType: 'EDUCATION',
      institutionId: '1003',
      isDemo: true
    }
  };

  const demoUser = demoUsers[userType as keyof typeof demoUsers];
  if (demoUser) {
    setUser(demoUser);
    localStorage.setItem('demoUser', JSON.stringify(demoUser));
    
    (async () => {
      try {
        const response = await fetch('/api/auth/demo-login', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          credentials: 'include',
          body: JSON.stringify({
            email: demoUser.email
          })
        });
        
        if (response.ok) {
          const userData = await response.json();
          if (userData.user) {
            setUser(userData.user);
          }
        }
      } catch (error) {
        console.error('Demo user session creation error:', error);
      }
    })();
  }
}, []);

const clearDemoUser = React.useCallback(() => {
  setUser(null);
  localStorage.removeItem('demoUser');
}, []);


React.useEffect(() => {
(async () => {
try {
const demoUserData = localStorage.getItem('demoUser');
if (demoUserData) {
  try {
    const demoUser = JSON.parse(demoUserData);
    setUser(demoUser);
    setLoading(false);
    return; // Skip normal auth check for demo users
  } catch (error) {
    console.error('Error parsing demo user from localStorage:', error);
    localStorage.removeItem('demoUser');
  }
}

// Check if there's a token in URL (from Google OAuth redirect)
const urlParams = new URLSearchParams(window.location.search);
const tokenFromUrl = urlParams.get('token');

if (tokenFromUrl) {
  try {
    const response = await fetch(`/api/auth/set-session`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      credentials: 'include',
      body: JSON.stringify({ token: tokenFromUrl })
    });
    
    if (response.ok) {
      const newUrl = window.location.pathname;
      window.history.replaceState({}, document.title, newUrl);
      
      await new Promise(resolve => setTimeout(resolve, 100));
      
      const authRes = await fetch(`/api/auth/me`, { 
        credentials: "include",
        headers: {
          'Content-Type': 'application/json',
        }
      });
      
      if (authRes.ok) {
        const userData = await authRes.json();
        localStorage.removeItem('demoUser');
        setUser(userData);
        setLoading(false);
        return;
      }
    }
  } catch (error) {
    console.error('Error setting session:', error);
  }
}


const res = await fetch('/api/auth/me', { 
  credentials: "include",
  headers: {
    'Content-Type': 'application/json',
  }
});

if (res.ok) {
  const userData = await res.json();
  localStorage.removeItem('demoUser');
  setUser(userData);
  
  if (window.location.pathname === '/login') {
    const userType = userData?.institutionType;
    const dashboardRoute = getDashboardRouteByType(userType);
    window.location.href = dashboardRoute;
  }
} else {
  setUser(null);
}
} catch (error) {
console.error('Network error:', error);
setUser(null);
} finally {
setLoading(false);
}
})();
}, []);


return (
<AuthContext.Provider value={{ user, setUser, loading, createDemoUser, clearDemoUser }}>
{children}
</AuthContext.Provider>
);
}