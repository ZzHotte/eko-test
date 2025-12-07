import React, { createContext, useContext } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import type { User } from "@shared/schema";

interface UserContextType {
  user: User | undefined;
  isLoading: boolean;
  error: Error | null;
  updateUserPreferences: (preferences: Record<string, any>) => Promise<void>;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

// Mock user ID for development
const MOCK_USER_ID = 1;

// Mock initial user data
const mockUser: User = {
  id: MOCK_USER_ID,
  username: "testuser",
  passwordHash: null,
  role: "STUDENT",
  organizationName: null,
  organizationSize: null,
  points: 100,
  totalCo2Saved: 150,
  totalPlasticReduced: 75,
  totalEnergySaved: 500,
  totalDistance: 0,
  totalWaterSaved: 1000,
  jurisdiction: null,
  educationalLevel: null,
  industryType: null,
  preferences: null,
  email: "testuser@example.com",
  ecoCoins: "0",
  organizationId: null,
  institutionId: null,
  institutionType: "UNIVERSITY",
  statusActive: true,
  failedAttempts: 0,
  lockUntil: null,
  createdAt: new Date(),
  updatedAt: new Date(),
};

export function UserProvider({ children }: { children: React.ReactNode }) {
  const queryClient = useQueryClient();
  const { data: user, isLoading, error } = useQuery<User>({ 
    queryKey: ["/api/users", MOCK_USER_ID],
    initialData: mockUser, // Provide initial mock data
  });

  const updateUserPreferences = async (preferences: Record<string, any>) => {
    try {
      // For development, directly update the cached user data
      const currentUser = queryClient.getQueryData<User>(["/api/users", MOCK_USER_ID]);
      const updatedUser = {
        ...currentUser,
        ...preferences,
      };

      // Update the cache with the new user data
      queryClient.setQueryData(["/api/users", MOCK_USER_ID], updatedUser);

      return Promise.resolve();
    } catch (error) {
      console.error('Error updating preferences:', error);
      throw error;
    }
  };

  return (
    <UserContext.Provider
      value={{
        user,
        isLoading,
        error: error as Error | null,
        updateUserPreferences,
      }}
    >
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error("useUser must be used within a UserProvider");
  }
  return context;
}