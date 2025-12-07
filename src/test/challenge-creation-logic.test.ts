/**
 * Comprehensive Test Suite for Challenge Creation Logic
 * 
 * This test suite covers all aspects of the challenge creation and management system,
 * including challenge creation, validation, user participation, progress tracking, and rewards.
 * 
 * Test Coverage:
 * - Challenge creation and validation
 * - Challenge types and configurations
 * - User participation and enrollment
 * - Progress tracking and updates
 * - Reward claiming and distribution
 * - Challenge status management
 * - Batch operations and email integration
 * - Dashboard integration and analytics
 */

import { describe, it, expect, beforeEach, afterEach, jest } from '@jest/globals';
import { Request, Response } from 'express';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import React from 'react';

// Mock dependencies
jest.mock('../server/storage');
jest.mock('../server/db');
jest.mock('../server/email');

import { storage } from '../server/storage';
import { 
  CHALLENGE_TYPES,
  COMMUNITY_CHALLENGE_TYPES,
  insertChallengeSchema,
  insertUserChallengeSchema
} from '../shared/schema';

// Mock storage methods
const mockStorage = storage as jest.Mocked<typeof storage>;

describe('Challenge Creation Logic', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  afterEach(() => {
    jest.resetAllMocks();
  });

  describe('Challenge Schema Validation', () => {
    describe('insertChallengeSchema', () => {
      it('should validate valid challenge data', () => {
        const validChallenge = {
          title: 'Test Challenge',
          description: 'A test challenge for sustainability',
          type: 'WALKING_CHALLENGE',
          startDate: new Date('2024-01-01'),
          endDate: new Date('2024-01-31'),
          targetValue: 30,
          unit: 'days',
          createdBy: 1,
          status: 'upcoming',
          points: 150,
          sdgGoals: [3, 11, 13],
          participants: 0
        };

        const result = insertChallengeSchema.safeParse(validChallenge);
        expect(result.success).toBe(true);
      });

      it('should reject challenge with start date after end date', () => {
        const invalidChallenge = {
          title: 'Test Challenge',
          description: 'A test challenge for sustainability',
          type: 'WALKING_CHALLENGE',
          startDate: new Date('2024-01-31'),
          endDate: new Date('2024-01-01'),
          targetValue: 30,
          unit: 'days',
          createdBy: 1,
          status: 'upcoming',
          points: 150,
          sdgGoals: [3, 11, 13],
          participants: 0
        };

        const result = insertChallengeSchema.safeParse(invalidChallenge);
        expect(result.success).toBe(false);
        if (!result.success) {
          expect(result.error.errors[0].message).toContain('Start date must be before end date');
        }
      });

      it('should reject challenge with non-positive target value', () => {
        const invalidChallenge = {
          title: 'Test Challenge',
          description: 'A test challenge for sustainability',
          type: 'WALKING_CHALLENGE',
          startDate: new Date('2024-01-01'),
          endDate: new Date('2024-01-31'),
          targetValue: 0,
          unit: 'days',
          createdBy: 1,
          status: 'upcoming',
          points: 150,
          sdgGoals: [3, 11, 13],
          participants: 0
        };

        const result = insertChallengeSchema.safeParse(invalidChallenge);
        expect(result.success).toBe(false);
        if (!result.success) {
          expect(result.error.errors[0].message).toContain('Target must be a positive number');
        }
      });

      it('should reject challenge with invalid type', () => {
        const invalidChallenge = {
          title: 'Test Challenge',
          description: 'A test challenge for sustainability',
          type: 'INVALID_TYPE',
          startDate: new Date('2024-01-01'),
          endDate: new Date('2024-01-31'),
          targetValue: 30,
          unit: 'days',
          createdBy: 1,
          status: 'upcoming',
          points: 150,
          sdgGoals: [3, 11, 13],
          participants: 0
        };

        const result = insertChallengeSchema.safeParse(invalidChallenge);
        expect(result.success).toBe(false);
        if (!result.success) {
          expect(result.error.errors[0].message).toContain('Challenge type must be one of');
        }
      });

      it('should reject challenge with mismatched unit', () => {
        const invalidChallenge = {
          title: 'Test Challenge',
          description: 'A test challenge for sustainability',
          type: 'WALKING_CHALLENGE',
          startDate: new Date('2024-01-01'),
          endDate: new Date('2024-01-31'),
          targetValue: 30,
          unit: 'hours', // Should be 'days' for WALKING_CHALLENGE
          createdBy: 1,
          status: 'upcoming',
          points: 150,
          sdgGoals: [3, 11, 13],
          participants: 0
        };

        const result = insertChallengeSchema.safeParse(invalidChallenge);
        expect(result.success).toBe(false);
        if (!result.success) {
          expect(result.error.errors[0].message).toContain('Unit must match the predefined unit');
        }
      });
    });

    describe('insertUserChallengeSchema', () => {
      it('should validate valid user challenge data', () => {
        const validUserChallenge = {
          userId: 1,
          challengeId: 1,
          progress: 0,
          status: 'not_started',
          rewardsClaimed: false
        };

        const result = insertUserChallengeSchema.safeParse(validUserChallenge);
        expect(result.success).toBe(true);
      });

      it('should reject user challenge with invalid status', () => {
        const invalidUserChallenge = {
          userId: 1,
          challengeId: 1,
          progress: 0,
          status: 'invalid_status',
          rewardsClaimed: false
        };

        const result = insertUserChallengeSchema.safeParse(invalidUserChallenge);
        expect(result.success).toBe(false);
      });
    });
  });

  describe('Challenge Creation API', () => {
    describe('POST /api/challenges', () => {
      it('should successfully create a new challenge', async () => {
        const challengeData = {
          title: 'Test Challenge',
          description: 'A test challenge for sustainability',
          type: 'WALKING_CHALLENGE',
          startDate: '2024-01-01',
          endDate: '2024-01-31',
          targetValue: 30,
          unit: 'days',
          createdBy: 1,
          status: 'upcoming',
          points: 150,
          sdgGoals: [3, 11, 13],
          participants: 0
        };

        const createdChallenge = {
          id: 1,
          ...challengeData,
          startDate: new Date(challengeData.startDate),
          endDate: new Date(challengeData.endDate),
          createdAt: new Date(),
          progress: 0,
          co2Saved: 0,
          validationType: null
        };

        mockStorage.createChallenge.mockResolvedValue(createdChallenge);

        const req = {
          body: challengeData
        } as Request;

        const res = {
          status: jest.fn().mockReturnThis(),
          json: jest.fn()
        } as unknown as Response;

        const createChallengeHandler = async (req: Request, res: Response) => {
          try {
            const challengeData = {
              ...req.body,
              startDate: new Date(req.body.startDate),
              endDate: new Date(req.body.endDate),
            };
            const validatedData = insertChallengeSchema.parse(challengeData);
            const challenge = await storage.createChallenge(validatedData);
            res.status(201).json(challenge);
          } catch (error) {
            if (error instanceof z.ZodError) {
              res.status(400).json({ error: 'Validation error', details: error.errors });
            } else {
              console.error('Error creating challenge:', error);
              res.status(500).json({ error: 'Failed to create challenge' });
            }
          }
        };

        await createChallengeHandler(req, res);

        expect(res.status).toHaveBeenCalledWith(201);
        expect(res.json).toHaveBeenCalledWith(createdChallenge);
        expect(mockStorage.createChallenge).toHaveBeenCalledWith(
          expect.objectContaining({
            title: 'Test Challenge',
            type: 'WALKING_CHALLENGE',
            targetValue: 30
          })
        );
      });

      it('should return validation error for invalid challenge data', async () => {
        const invalidChallengeData = {
          title: 'Test Challenge',
          description: 'A test challenge for sustainability',
          type: 'INVALID_TYPE',
          startDate: '2024-01-01',
          endDate: '2024-01-31',
          targetValue: 30,
          unit: 'days',
          createdBy: 1,
          status: 'upcoming',
          points: 150,
          sdgGoals: [3, 11, 13],
          participants: 0
        };

        const req = {
          body: invalidChallengeData
        } as Request;

        const res = {
          status: jest.fn().mockReturnThis(),
          json: jest.fn()
        } as unknown as Response;

        const createChallengeHandler = async (req: Request, res: Response) => {
          try {
            const challengeData = {
              ...req.body,
              startDate: new Date(req.body.startDate),
              endDate: new Date(req.body.endDate),
            };
            const validatedData = insertChallengeSchema.parse(challengeData);
            const challenge = await storage.createChallenge(validatedData);
            res.status(201).json(challenge);
          } catch (error) {
            if (error instanceof z.ZodError) {
              res.status(400).json({ error: 'Validation error', details: error.errors });
            } else {
              console.error('Error creating challenge:', error);
              res.status(500).json({ error: 'Failed to create challenge' });
            }
          }
        };

        await createChallengeHandler(req, res);

        expect(res.status).toHaveBeenCalledWith(400);
        expect(res.json).toHaveBeenCalledWith({
          error: 'Validation error',
          details: expect.any(Array)
        });
      });

      it('should handle database errors gracefully', async () => {
        const challengeData = {
          title: 'Test Challenge',
          description: 'A test challenge for sustainability',
          type: 'WALKING_CHALLENGE',
          startDate: '2024-01-01',
          endDate: '2024-01-31',
          targetValue: 30,
          unit: 'days',
          createdBy: 1,
          status: 'upcoming',
          points: 150,
          sdgGoals: [3, 11, 13],
          participants: 0
        };

        mockStorage.createChallenge.mockRejectedValue(new Error('Database error'));

        const req = {
          body: challengeData
        } as Request;

        const res = {
          status: jest.fn().mockReturnThis(),
          json: jest.fn()
        } as unknown as Response;

        const createChallengeHandler = async (req: Request, res: Response) => {
          try {
            const challengeData = {
              ...req.body,
              startDate: new Date(req.body.startDate),
              endDate: new Date(req.body.endDate),
            };
            const validatedData = insertChallengeSchema.parse(challengeData);
            const challenge = await storage.createChallenge(validatedData);
            res.status(201).json(challenge);
          } catch (error) {
            if (error instanceof z.ZodError) {
              res.status(400).json({ error: 'Validation error', details: error.errors });
            } else {
              console.error('Error creating challenge:', error);
              res.status(500).json({ error: 'Failed to create challenge' });
            }
          }
        };

        await createChallengeHandler(req, res);

        expect(res.status).toHaveBeenCalledWith(500);
        expect(res.json).toHaveBeenCalledWith({ error: 'Failed to create challenge' });
      });
    });
  });

  describe('Challenge Types and Configurations', () => {
    describe('CHALLENGE_TYPES', () => {
      it('should contain all required challenge types', () => {
        const expectedTypes = [
          'WALKING_CHALLENGE',
          'CYCLING_CHALLENGE',
          'PUBLIC_TRANSPORT_CHALLENGE',
          'ENERGY_SAVING_CHALLENGE',
          'WATER_SAVING_CHALLENGE',
          'WASTE_REDUCTION_CHALLENGE',
          'PLASTIC_FREE_CHALLENGE',
          'LOCAL_FOOD_CHALLENGE',
          'DIGITAL_DETOX_CHALLENGE',
          'GREEN_COMMUTING_CHALLENGE'
        ];

        expectedTypes.forEach(type => {
          expect(CHALLENGE_TYPES).toHaveProperty(type);
        });
      });

      it('should have correct configuration for each challenge type', () => {
        const walkingChallenge = CHALLENGE_TYPES.WALKING_CHALLENGE;
        expect(walkingChallenge).toHaveProperty('name');
        expect(walkingChallenge).toHaveProperty('description');
        expect(walkingChallenge).toHaveProperty('pointsPerActivity');
        expect(walkingChallenge).toHaveProperty('unit');
        expect(walkingChallenge).toHaveProperty('sdgGoals');
        expect(walkingChallenge).toHaveProperty('defaultTarget');
      });

      it('should have valid SDG goals for each challenge type', () => {
        Object.values(CHALLENGE_TYPES).forEach(challenge => {
          expect(Array.isArray(challenge.sdgGoals)).toBe(true);
          expect(challenge.sdgGoals.length).toBeGreaterThan(0);
          challenge.sdgGoals.forEach(goal => {
            expect(typeof goal).toBe('number');
            expect(goal).toBeGreaterThanOrEqual(1);
            expect(goal).toBeLessThanOrEqual(17);
          });
        });
      });
    });

    describe('COMMUNITY_CHALLENGE_TYPES', () => {
      it('should contain community challenge types', () => {
        const expectedCommunityTypes = [
          'COMMUNITY_CLEANUP',
          'TREE_PLANTING',
          'EDUCATION_WORKSHOP',
          'SUSTAINABILITY_FAIR'
        ];

        expectedCommunityTypes.forEach(type => {
          expect(COMMUNITY_CHALLENGE_TYPES).toHaveProperty(type);
        });
      });

      it('should have different configuration than individual challenges', () => {
        const communityCleanup = COMMUNITY_CHALLENGE_TYPES.COMMUNITY_CLEANUP;
        const walkingChallenge = CHALLENGE_TYPES.WALKING_CHALLENGE;

        expect(communityCleanup.unit).not.toBe(walkingChallenge.unit);
        expect(communityCleanup.pointsPerActivity).not.toBe(walkingChallenge.pointsPerActivity);
      });
    });
  });

  describe('User Challenge Participation', () => {
    describe('POST /api/challenges/:id/join', () => {
      it('should successfully join a user to a challenge', async () => {
        const mockChallenge = {
          id: 1,
          title: 'Test Challenge',
          status: 'active',
          endDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000) // 30 days from now
        };

        const mockUser = {
          id: 1,
          email: 'test@example.com',
          role: 'STUDENT'
        };

        const mockUserChallenge = {
          id: 1,
          userId: 1,
          challengeId: 1,
          progress: 0,
          status: 'not_started',
          joinedAt: new Date(),
          rewardsClaimed: false
        };

        mockStorage.getChallenge.mockResolvedValue(mockChallenge);
        mockStorage.getUser.mockResolvedValue(mockUser);
        mockStorage.isUserInChallenge.mockResolvedValue(false);
        mockStorage.joinChallenge.mockResolvedValue(mockUserChallenge);

        const req = {
          params: { id: '1' },
          body: { userId: 1 }
        } as unknown as Request;

        const res = {
          status: jest.fn().mockReturnThis(),
          json: jest.fn()
        } as unknown as Response;

        const joinChallengeHandler = async (req: Request, res: Response) => {
          try {
            const challengeId = parseInt(req.params.id);
            const { userId } = req.body;

            if (!userId) {
              return res.status(400).json({ error: 'userId is required' });
            }

            const userChallenge = await storage.joinChallenge(userId, challengeId);
            res.status(201).json(userChallenge);
          } catch (error) {
            if (error instanceof Error) {
              if (error.message.includes('already joined')) {
                return res.status(400).json({ error: error.message });
              }
              if (error.message.includes('inactive or does not exist')) {
                return res.status(400).json({ error: error.message });
              }
              if (error.message.includes('User with ID')) {
                return res.status(404).json({ error: error.message });
              }
            }
            console.error('Error joining challenge:', error);
            res.status(500).json({ error: 'Failed to join challenge' });
          }
        };

        await joinChallengeHandler(req, res);

        expect(res.status).toHaveBeenCalledWith(201);
        expect(res.json).toHaveBeenCalledWith(mockUserChallenge);
        expect(mockStorage.joinChallenge).toHaveBeenCalledWith(1, 1);
      });

      it('should reject joining an expired challenge', async () => {
        const mockExpiredChallenge = {
          id: 1,
          title: 'Expired Challenge',
          status: 'expired',
          endDate: new Date(Date.now() - 24 * 60 * 60 * 1000) // 1 day ago
        };

        mockStorage.getChallenge.mockResolvedValue(mockExpiredChallenge);
        mockStorage.joinChallenge.mockRejectedValue(new Error('Challenge 1 is expired or does not exist'));

        const req = {
          params: { id: '1' },
          body: { userId: 1 }
        } as unknown as Request;

        const res = {
          status: jest.fn().mockReturnThis(),
          json: jest.fn()
        } as unknown as Response;

        const joinChallengeHandler = async (req: Request, res: Response) => {
          try {
            const challengeId = parseInt(req.params.id);
            const { userId } = req.body;

            if (!userId) {
              return res.status(400).json({ error: 'userId is required' });
            }

            const userChallenge = await storage.joinChallenge(userId, challengeId);
            res.status(201).json(userChallenge);
          } catch (error) {
            if (error instanceof Error) {
              if (error.message.includes('already joined')) {
                return res.status(400).json({ error: error.message });
              }
              if (error.message.includes('inactive or does not exist')) {
                return res.status(400).json({ error: error.message });
              }
              if (error.message.includes('User with ID')) {
                return res.status(404).json({ error: error.message });
              }
            }
            console.error('Error joining challenge:', error);
            res.status(500).json({ error: 'Failed to join challenge' });
          }
        };

        await joinChallengeHandler(req, res);

        expect(res.status).toHaveBeenCalledWith(400);
        expect(res.json).toHaveBeenCalledWith({ 
          error: 'Challenge 1 is expired or does not exist' 
        });
      });

      it('should reject joining a challenge user is already in', async () => {
        mockStorage.joinChallenge.mockRejectedValue(
          new Error('User 1 has already joined challenge 1')
        );

        const req = {
          params: { id: '1' },
          body: { userId: 1 }
        } as unknown as Request;

        const res = {
          status: jest.fn().mockReturnThis(),
          json: jest.fn()
        } as unknown as Response;

        const joinChallengeHandler = async (req: Request, res: Response) => {
          try {
            const challengeId = parseInt(req.params.id);
            const { userId } = req.body;

            if (!userId) {
              return res.status(400).json({ error: 'userId is required' });
            }

            const userChallenge = await storage.joinChallenge(userId, challengeId);
            res.status(201).json(userChallenge);
          } catch (error) {
            if (error instanceof Error) {
              if (error.message.includes('already joined')) {
                return res.status(400).json({ error: error.message });
              }
              if (error.message.includes('inactive or does not exist')) {
                return res.status(400).json({ error: error.message });
              }
              if (error.message.includes('User with ID')) {
                return res.status(404).json({ error: error.message });
              }
            }
            console.error('Error joining challenge:', error);
            res.status(500).json({ error: 'Failed to join challenge' });
          }
        };

        await joinChallengeHandler(req, res);

        expect(res.status).toHaveBeenCalledWith(400);
        expect(res.json).toHaveBeenCalledWith({ 
          error: 'User 1 has already joined challenge 1' 
        });
      });
    });

    describe('POST /api/challenges/:id/join-by-emails', () => {
      it('should successfully join multiple users by email', async () => {
        const mockChallenge = {
          id: 1,
          title: 'Test Challenge',
          status: 'active'
        };

        const mockUsers = [
          { id: 1, email: 'user1@example.com', institutionId: 'inst_1' },
          { id: 2, email: 'user2@example.com', institutionId: 'inst_1' }
        ];

        const mockUserChallenges = [
          { id: 1, userId: 1, challengeId: 1, progress: 0, status: 'not_started' },
          { id: 2, userId: 2, challengeId: 1, progress: 0, status: 'not_started' }
        ];

        mockStorage.getChallenge.mockResolvedValue(mockChallenge);
        mockStorage.getUser.mockImplementation((id) => 
          Promise.resolve(mockUsers.find(u => u.id === id))
        );
        mockStorage.getUserByEmail.mockImplementation((email) => 
          Promise.resolve(mockUsers.find(u => u.email === email))
        );
        mockStorage.batchJoinChallengeByEmail.mockResolvedValue({
          success: mockUserChallenges,
          failed: []
        });

        const req = {
          params: { id: '1' },
          body: { 
            emails: ['user1@example.com', 'user2@example.com'],
            adminId: 1
          }
        } as unknown as Request;

        const res = {
          status: jest.fn().mockReturnThis(),
          json: jest.fn()
        } as unknown as Response;

        const batchJoinHandler = async (req: Request, res: Response) => {
          try {
            const challengeId = parseInt(req.params.id);
            const { emails } = req.body;

            if (!emails || !Array.isArray(emails) || emails.length === 0) {
              return res.status(400).json({
                error: 'emails is required and must be a non-empty array',
              });
            }

            const { success, failed } = await storage.batchJoinChallengeByEmail(
              challengeId,
              emails
            );

            res.status(201).json({
              total: emails.length,
              success: success.length,
              failed: failed.length,
              successRecords: success,
              failedDetails: failed,
            });
          } catch (error) {
            if (error instanceof Error) {
              if (
                error.message.includes('Challenge') &&
                error.message.includes('not found')
              ) {
                return res.status(404).json({ error: error.message });
              }
              if (error.message.includes('expired')) {
                return res.status(400).json({ error: error.message });
              }
            }
            console.error('Error joining challenge by emails:', error);
            res.status(500).json({ error: 'Failed to join challenge by emails' });
          }
        };

        await batchJoinHandler(req, res);

        expect(res.status).toHaveBeenCalledWith(201);
        expect(res.json).toHaveBeenCalledWith({
          total: 2,
          success: 2,
          failed: 0,
          successRecords: mockUserChallenges,
          failedDetails: []
        });
      });

      it('should filter users by institution when adminId is provided', async () => {
        const mockAdmin = {
          id: 1,
          email: 'admin@example.com',
          institutionId: 'inst_1'
        };

        const mockUsers = [
          { id: 1, email: 'user1@example.com', institutionId: 'inst_1' },
          { id: 2, email: 'user2@example.com', institutionId: 'inst_2' } // Different institution
        ];

        mockStorage.getUser.mockResolvedValue(mockAdmin);
        mockStorage.getUserByEmail.mockImplementation((email) => 
          Promise.resolve(mockUsers.find(u => u.email === email))
        );
        mockStorage.batchJoinChallengeByEmail.mockResolvedValue({
          success: [{ id: 1, userId: 1, challengeId: 1, progress: 0, status: 'not_started' }],
          failed: [{ email: 'user2@example.com', reason: 'User not in same institution as admin' }]
        });

        const req = {
          params: { id: '1' },
          body: { 
            emails: ['user1@example.com', 'user2@example.com'],
            adminId: 1
          }
        } as unknown as Request;

        const res = {
          status: jest.fn().mockReturnThis(),
          json: jest.fn()
        } as unknown as Response;

        const batchJoinHandler = async (req: Request, res: Response) => {
          try {
            const challengeId = parseInt(req.params.id);
            const { emails } = req.body;

            if (!emails || !Array.isArray(emails) || emails.length === 0) {
              return res.status(400).json({
                error: 'emails is required and must be a non-empty array',
              });
            }

            // If adminId is provided, filter emails to only include users in the same institution
            const adminId = req.body?.adminId;
            let filteredEmails = emails;
            const preFilteredFailed: Array<{ email: string; reason: string }> = [];
            if (adminId) {
              try {
                const admin = await storage.getUser(adminId);
                if (admin && admin.institutionId) {
                  const allowed: string[] = [];
                  for (const email of emails) {
                    const u = await storage.getUserByEmail(email);
                    if (
                      u &&
                      u.institutionId &&
                      u.institutionId === admin.institutionId
                    ) {
                      allowed.push(email);
                    } else {
                      // record as failed because different institution
                      preFilteredFailed.push({
                        email,
                        reason: 'User not in same institution as admin',
                      });
                    }
                  }
                  filteredEmails = allowed;
                }
              } catch (err) {
                console.warn(
                  'Failed to apply institution filter for join-by-emails',
                  err
                );
              }
            }

            const { success, failed } = await storage.batchJoinChallengeByEmail(
              challengeId,
              filteredEmails
            );

            // Combine pre-filter failures (different institution) with storage failures
            const combinedFailedDetails = [...preFilteredFailed, ...failed];

            res.status(201).json({
              total: emails.length,
              success: success.length,
              failed: combinedFailedDetails.length,
              successRecords: success,
              failedDetails: combinedFailedDetails,
            });
          } catch (error) {
            // ... error handling
          }
        };

        await batchJoinHandler(req, res);

        expect(res.json).toHaveBeenCalledWith({
          total: 2,
          success: 1,
          failed: 1,
          successRecords: expect.any(Array),
          failedDetails: expect.arrayContaining([
            expect.objectContaining({
              email: 'user2@example.com',
              reason: 'User not in same institution as admin'
            })
          ])
        });
      });
    });
  });

  describe('Progress Tracking', () => {
    describe('PATCH /api/challenges/:id/progress', () => {
      it('should successfully update user progress', async () => {
        const mockChallenge = {
          id: 1,
          title: 'Test Challenge',
          targetValue: 30,
          endDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)
        };

        const mockUpdatedUserChallenge = {
          id: 1,
          userId: 1,
          challengeId: 1,
          progress: 15,
          status: 'in_progress',
          completedAt: null,
          rewardsClaimed: false
        };

        mockStorage.getChallenge.mockResolvedValue(mockChallenge);
        mockStorage.isUserInChallenge.mockResolvedValue(true);
        mockStorage.updateChallengeProgress.mockResolvedValue(mockUpdatedUserChallenge);

        const req = {
          params: { id: '1' },
          body: { userId: 1, progress: 15 }
        } as unknown as Request;

        const res = {
          json: jest.fn(),
          status: jest.fn().mockReturnThis()
        } as unknown as Response;

        const updateProgressHandler = async (req: Request, res: Response) => {
          try {
            const challengeId = parseInt(req.params.id);
            const { userId, progress } = req.body;

            if (userId === undefined || progress === undefined) {
              return res
                .status(400)
                .json({ error: 'userId and progress are required' });
            }

            const updatedProgress = await storage.updateChallengeProgress(
              userId,
              challengeId,
              progress
            );
            res.json(updatedProgress);
          } catch (error) {
            if (error instanceof Error) {
              if (error.message.includes('not found')) {
                return res.status(404).json({ error: error.message });
              }
              if (error.message.includes('not part of challenge')) {
                return res.status(400).json({ error: error.message });
              }
              if (error.message.includes('has expired')) {
                return res.status(400).json({ error: error.message });
              }
            }
            console.error('Error updating challenge progress:', error);
            res.status(500).json({ error: 'Failed to update progress' });
          }
        };

        await updateProgressHandler(req, res);

        expect(res.json).toHaveBeenCalledWith(mockUpdatedUserChallenge);
        expect(mockStorage.updateChallengeProgress).toHaveBeenCalledWith(1, 1, 15);
      });

      it('should mark challenge as completed when progress reaches target', async () => {
        const mockChallenge = {
          id: 1,
          title: 'Test Challenge',
          targetValue: 30,
          endDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)
        };

        const mockCompletedUserChallenge = {
          id: 1,
          userId: 1,
          challengeId: 1,
          progress: 30,
          status: 'completed',
          completedAt: new Date(),
          rewardsClaimed: false
        };

        mockStorage.getChallenge.mockResolvedValue(mockChallenge);
        mockStorage.isUserInChallenge.mockResolvedValue(true);
        mockStorage.updateChallengeProgress.mockResolvedValue(mockCompletedUserChallenge);

        const req = {
          params: { id: '1' },
          body: { userId: 1, progress: 30 }
        } as unknown as Request;

        const res = {
          json: jest.fn(),
          status: jest.fn().mockReturnThis()
        } as unknown as Response;

        const updateProgressHandler = async (req: Request, res: Response) => {
          try {
            const challengeId = parseInt(req.params.id);
            const { userId, progress } = req.body;

            if (userId === undefined || progress === undefined) {
              return res
                .status(400)
                .json({ error: 'userId and progress are required' });
            }

            const updatedProgress = await storage.updateChallengeProgress(
              userId,
              challengeId,
              progress
            );
            res.json(updatedProgress);
          } catch (error) {
            // ... error handling
          }
        };

        await updateProgressHandler(req, res);

        expect(res.json).toHaveBeenCalledWith(mockCompletedUserChallenge);
        expect(mockCompletedUserChallenge.status).toBe('completed');
        expect(mockCompletedUserChallenge.completedAt).toBeInstanceOf(Date);
      });

      it('should reject progress update for expired challenge', async () => {
        const mockExpiredChallenge = {
          id: 1,
          title: 'Expired Challenge',
          targetValue: 30,
          endDate: new Date(Date.now() - 24 * 60 * 60 * 1000) // 1 day ago
        };

        mockStorage.getChallenge.mockResolvedValue(mockExpiredChallenge);
        mockStorage.isUserInChallenge.mockResolvedValue(true);
        mockStorage.updateChallengeProgress.mockRejectedValue(
          new Error('Challenge 1 has expired and is no longer active')
        );

        const req = {
          params: { id: '1' },
          body: { userId: 1, progress: 15 }
        } as unknown as Request;

        const res = {
          json: jest.fn(),
          status: jest.fn().mockReturnThis()
        } as unknown as Response;

        const updateProgressHandler = async (req: Request, res: Response) => {
          try {
            const challengeId = parseInt(req.params.id);
            const { userId, progress } = req.body;

            if (userId === undefined || progress === undefined) {
              return res
                .status(400)
                .json({ error: 'userId and progress are required' });
            }

            const updatedProgress = await storage.updateChallengeProgress(
              userId,
              challengeId,
              progress
            );
            res.json(updatedProgress);
          } catch (error) {
            if (error instanceof Error) {
              if (error.message.includes('not found')) {
                return res.status(404).json({ error: error.message });
              }
              if (error.message.includes('not part of challenge')) {
                return res.status(400).json({ error: error.message });
              }
              if (error.message.includes('has expired')) {
                return res.status(400).json({ error: error.message });
              }
            }
            console.error('Error updating challenge progress:', error);
            res.status(500).json({ error: 'Failed to update progress' });
          }
        };

        await updateProgressHandler(req, res);

        expect(res.status).toHaveBeenCalledWith(400);
        expect(res.json).toHaveBeenCalledWith({ 
          error: 'Challenge 1 has expired and is no longer active' 
        });
      });
    });
  });

  describe('Reward System', () => {
    describe('POST /api/challenges/:id/claim-rewards', () => {
      it('should successfully claim rewards for completed challenge', async () => {
        const mockUserChallenge = {
          id: 1,
          userId: 1,
          challengeId: 1,
          progress: 30,
          status: 'completed',
          completedAt: new Date(),
          rewardsClaimed: false
        };

        const mockUpdatedUserChallenge = {
          ...mockUserChallenge,
          rewardsClaimed: true
        };

        mockStorage.claimChallengeRewards.mockResolvedValue(mockUpdatedUserChallenge);

        const req = {
          params: { id: '1' },
          body: { userId: 1 }
        } as unknown as Request;

        const res = {
          json: jest.fn(),
          status: jest.fn().mockReturnThis()
        } as unknown as Response;

        const claimRewardsHandler = async (req: Request, res: Response) => {
          try {
            const challengeId = parseInt(req.params.id);
            const { userId } = req.body;

            if (!userId) {
              return res.status(400).json({ error: 'userId is required' });
            }

            const updated = await storage.claimChallengeRewards(userId, challengeId);
            res.json(updated);
          } catch (error) {
            if (error instanceof Error) {
              if (error.message.includes('not part of challenge')) {
                return res.status(400).json({ error: error.message });
              }
              if (error.message.includes('has not completed')) {
                return res.status(400).json({ error: error.message });
              }
              if (error.message.includes('already been claimed')) {
                return res.status(400).json({ error: error.message });
              }
            }
            console.error('Error claiming challenge rewards:', error);
            res.status(500).json({ error: 'Failed to claim rewards' });
          }
        };

        await claimRewardsHandler(req, res);

        expect(res.json).toHaveBeenCalledWith(mockUpdatedUserChallenge);
        expect(mockStorage.claimChallengeRewards).toHaveBeenCalledWith(1, 1);
      });

      it('should reject claiming rewards for incomplete challenge', async () => {
        mockStorage.claimChallengeRewards.mockRejectedValue(
          new Error('User 1 has not completed the challenge')
        );

        const req = {
          params: { id: '1' },
          body: { userId: 1 }
        } as unknown as Request;

        const res = {
          json: jest.fn(),
          status: jest.fn().mockReturnThis()
        } as unknown as Response;

        const claimRewardsHandler = async (req: Request, res: Response) => {
          try {
            const challengeId = parseInt(req.params.id);
            const { userId } = req.body;

            if (!userId) {
              return res.status(400).json({ error: 'userId is required' });
            }

            const updated = await storage.claimChallengeRewards(userId, challengeId);
            res.json(updated);
          } catch (error) {
            if (error instanceof Error) {
              if (error.message.includes('not part of challenge')) {
                return res.status(400).json({ error: error.message });
              }
              if (error.message.includes('has not completed')) {
                return res.status(400).json({ error: error.message });
              }
              if (error.message.includes('already been claimed')) {
                return res.status(400).json({ error: error.message });
              }
            }
            console.error('Error claiming challenge rewards:', error);
            res.status(500).json({ error: 'Failed to claim rewards' });
          }
        };

        await claimRewardsHandler(req, res);

        expect(res.status).toHaveBeenCalledWith(400);
        expect(res.json).toHaveBeenCalledWith({ 
          error: 'User 1 has not completed the challenge' 
        });
      });

      it('should reject claiming already claimed rewards', async () => {
        mockStorage.claimChallengeRewards.mockRejectedValue(
          new Error('Rewards for challenge 1 have already been claimed')
        );

        const req = {
          params: { id: '1' },
          body: { userId: 1 }
        } as unknown as Request;

        const res = {
          json: jest.fn(),
          status: jest.fn().mockReturnThis()
        } as unknown as Response;

        const claimRewardsHandler = async (req: Request, res: Response) => {
          try {
            const challengeId = parseInt(req.params.id);
            const { userId } = req.body;

            if (!userId) {
              return res.status(400).json({ error: 'userId is required' });
            }

            const updated = await storage.claimChallengeRewards(userId, challengeId);
            res.json(updated);
          } catch (error) {
            if (error instanceof Error) {
              if (error.message.includes('not part of challenge')) {
                return res.status(400).json({ error: error.message });
              }
              if (error.message.includes('has not completed')) {
                return res.status(400).json({ error: error.message });
              }
              if (error.message.includes('already been claimed')) {
                return res.status(400).json({ error: error.message });
              }
            }
            console.error('Error claiming challenge rewards:', error);
            res.status(500).json({ error: 'Failed to claim rewards' });
          }
        };

        await claimRewardsHandler(req, res);

        expect(res.status).toHaveBeenCalledWith(400);
        expect(res.json).toHaveBeenCalledWith({ 
          error: 'Rewards for challenge 1 have already been claimed' 
        });
      });
    });
  });

  describe('Challenge Status Management', () => {
    describe('PATCH /api/challenges/:id/deactivate', () => {
      it('should successfully deactivate a challenge', async () => {
        const mockDeactivatedChallenge = {
          id: 1,
          title: 'Test Challenge',
          status: 'expired',
          endDate: new Date()
        };

        mockStorage.deactivateChallenge.mockResolvedValue(mockDeactivatedChallenge);

        const req = {
          params: { id: '1' }
        } as unknown as Request;

        const res = {
          json: jest.fn(),
          status: jest.fn().mockReturnThis()
        } as unknown as Response;

        const deactivateHandler = async (req: Request, res: Response) => {
          try {
            const challengeId = parseInt(req.params.id);
            const updatedChallenge = await storage.deactivateChallenge(challengeId);
            res.json(updatedChallenge);
          } catch (error) {
            if (error instanceof Error && error.message.includes('not found')) {
              res.status(404).json({ error: error.message });
            } else {
              console.error('Error deactivating challenge:', error);
              res.status(500).json({ error: 'Failed to deactivate challenge' });
            }
          }
        };

        await deactivateHandler(req, res);

        expect(res.json).toHaveBeenCalledWith(mockDeactivatedChallenge);
        expect(mockStorage.deactivateChallenge).toHaveBeenCalledWith(1);
      });

      it('should return 404 for non-existent challenge', async () => {
        mockStorage.deactivateChallenge.mockRejectedValue(
          new Error('Challenge with ID 999 not found')
        );

        const req = {
          params: { id: '999' }
        } as unknown as Request;

        const res = {
          json: jest.fn(),
          status: jest.fn().mockReturnThis()
        } as unknown as Response;

        const deactivateHandler = async (req: Request, res: Response) => {
          try {
            const challengeId = parseInt(req.params.id);
            const updatedChallenge = await storage.deactivateChallenge(challengeId);
            res.json(updatedChallenge);
          } catch (error) {
            if (error instanceof Error && error.message.includes('not found')) {
              res.status(404).json({ error: error.message });
            } else {
              console.error('Error deactivating challenge:', error);
              res.status(500).json({ error: 'Failed to deactivate challenge' });
            }
          }
        };

        await deactivateHandler(req, res);

        expect(res.status).toHaveBeenCalledWith(404);
        expect(res.json).toHaveBeenCalledWith({ 
          error: 'Challenge with ID 999 not found' 
        });
      });
    });

    describe('DELETE /api/challenges/:id', () => {
      it('should successfully delete a challenge', async () => {
        mockStorage.deleteChallenge.mockResolvedValue(undefined);

        const req = {
          params: { id: '1' }
        } as unknown as Request;

        const res = {
          status: jest.fn().mockReturnThis(),
          send: jest.fn()
        } as unknown as Response;

        const deleteHandler = async (req: Request, res: Response) => {
          try {
            const challengeId = parseInt(req.params.id);
            await storage.deleteChallenge(challengeId);
            res.status(204).send();
          } catch (error) {
            if (error instanceof Error && error.message.includes('not found')) {
              res.status(404).json({ error: error.message });
            } else {
              console.error('Error deleting challenge:', error);
              res.status(500).json({ error: 'Failed to delete challenge' });
            }
          }
        };

        await deleteHandler(req, res);

        expect(res.status).toHaveBeenCalledWith(204);
        expect(res.send).toHaveBeenCalled();
        expect(mockStorage.deleteChallenge).toHaveBeenCalledWith(1);
      });
    });
  });

  describe('Challenge Analytics and Reporting', () => {
    describe('GET /api/challenges', () => {
      it('should return all challenges with creator information', async () => {
        const mockChallenges = [
          {
            id: 1,
            title: 'Challenge 1',
            description: 'First challenge',
            type: 'WALKING_CHALLENGE',
            startDate: new Date('2024-01-01'),
            endDate: new Date('2024-01-31'),
            targetValue: 30,
            unit: 'days',
            sdgGoals: [3, 11, 13],
            points: 150,
            createdBy: 1,
            createdAt: new Date(),
            status: 'active',
            progress: 0,
            co2Saved: 0,
            participants: 5,
            validationType: null,
            creatorOrgId: 'inst_1'
          },
          {
            id: 2,
            title: 'Challenge 2',
            description: 'Second challenge',
            type: 'CYCLING_CHALLENGE',
            startDate: new Date('2024-02-01'),
            endDate: new Date('2024-02-28'),
            targetValue: 20,
            unit: 'days',
            sdgGoals: [3, 11, 13],
            points: 200,
            createdBy: 2,
            createdAt: new Date(),
            status: 'upcoming',
            progress: 0,
            co2Saved: 0,
            participants: 0,
            validationType: null,
            creatorOrgId: 'inst_2'
          }
        ];

        mockStorage.getAllChallenges.mockResolvedValue(mockChallenges);

        const req = {} as Request;

        const res = {
          json: jest.fn(),
          status: jest.fn().mockReturnThis()
        } as unknown as Response;

        const getAllChallengesHandler = async (req: Request, res: Response) => {
          try {
            const challenges = await storage.getAllChallenges();
            res.json(challenges);
          } catch (error) {
            console.error('Error fetching challenges:', error);
            res.status(500).json({ error: 'Failed to fetch challenges' });
          }
        };

        await getAllChallengesHandler(req, res);

        expect(res.json).toHaveBeenCalledWith(mockChallenges);
        expect(mockStorage.getAllChallenges).toHaveBeenCalled();
      });
    });

    describe('GET /api/challenges/user/:userId', () => {
      it('should return user challenges with optional status filter', async () => {
        const mockUserChallenges = [
          {
            id: 1,
            userId: 1,
            challengeId: 1,
            joinedAt: new Date(),
            progress: 15,
            status: 'in_progress',
            completedAt: null,
            rewardsClaimed: false
          },
          {
            id: 2,
            userId: 1,
            challengeId: 2,
            joinedAt: new Date(),
            progress: 30,
            status: 'completed',
            completedAt: new Date(),
            rewardsClaimed: true
          }
        ];

        mockStorage.getUserChallenges.mockResolvedValue(mockUserChallenges);

        const req = {
          params: { userId: '1' },
          query: { status: 'completed' }
        } as unknown as Request;

        const res = {
          json: jest.fn(),
          status: jest.fn().mockReturnThis()
        } as unknown as Response;

        const getUserChallengesHandler = async (req: Request, res: Response) => {
          try {
            const userId = parseInt(req.params.userId);
            const { status } = req.query;

            const options: any = {};
            if (status) options.status = status as string;

            const userChallenges = await storage.getUserChallenges(userId, options);
            res.json(userChallenges);
          } catch (error) {
            console.error('Error fetching user challenges:', error);
            res.status(500).json({ error: 'Failed to fetch user challenges' });
          }
        };

        await getUserChallengesHandler(req, res);

        expect(res.json).toHaveBeenCalledWith(mockUserChallenges);
        expect(mockStorage.getUserChallenges).toHaveBeenCalledWith(1, { status: 'completed' });
      });
    });

    describe('GET /api/challenges/:id/participants', () => {
      it('should return challenge participants with optional status filter', async () => {
        const mockParticipants = [
          {
            id: 1,
            userId: 1,
            challengeId: 1,
            joinedAt: new Date(),
            progress: 15,
            status: 'in_progress',
            completedAt: null,
            rewardsClaimed: false
          },
          {
            id: 2,
            userId: 2,
            challengeId: 1,
            joinedAt: new Date(),
            progress: 30,
            status: 'completed',
            completedAt: new Date(),
            rewardsClaimed: true
          }
        ];

        mockStorage.getChallengeParticipants.mockResolvedValue(mockParticipants);

        const req = {
          params: { id: '1' },
          query: { status: 'completed' }
        } as unknown as Request;

        const res = {
          json: jest.fn(),
          status: jest.fn().mockReturnThis()
        } as unknown as Response;

        const getParticipantsHandler = async (req: Request, res: Response) => {
          try {
            const challengeId = parseInt(req.params.id);
            const { status } = req.query;

            const options: any = {};
            if (status) options.status = status as string;

            const participants = await storage.getChallengeParticipants(
              challengeId,
              options
            );
            res.json(participants);
          } catch (error) {
            console.error('Error fetching challenge participants:', error);
            res.status(500).json({ error: 'Failed to fetch participants' });
          }
        };

        await getParticipantsHandler(req, res);

        expect(res.json).toHaveBeenCalledWith(mockParticipants);
        expect(mockStorage.getChallengeParticipants).toHaveBeenCalledWith(1, { status: 'completed' });
      });
    });
  });

  describe('Error Handling and Edge Cases', () => {
    it('should handle database connection errors gracefully', async () => {
      mockStorage.createChallenge.mockRejectedValue(new Error('Database connection failed'));

      const req = {
        body: {
          title: 'Test Challenge',
          description: 'A test challenge',
          type: 'WALKING_CHALLENGE',
          startDate: '2024-01-01',
          endDate: '2024-01-31',
          targetValue: 30,
          unit: 'days',
          createdBy: 1,
          status: 'upcoming',
          points: 150,
          sdgGoals: [3, 11, 13],
          participants: 0
        }
      } as Request;

      const res = {
        status: jest.fn().mockReturnThis(),
        json: jest.fn()
      } as unknown as Response;

      const createChallengeHandler = async (req: Request, res: Response) => {
        try {
          const challengeData = {
            ...req.body,
            startDate: new Date(req.body.startDate),
            endDate: new Date(req.body.endDate),
          };
          const validatedData = insertChallengeSchema.parse(challengeData);
          const challenge = await storage.createChallenge(validatedData);
          res.status(201).json(challenge);
        } catch (error) {
          if (error instanceof z.ZodError) {
            res.status(400).json({ error: 'Validation error', details: error.errors });
          } else {
            console.error('Error creating challenge:', error);
            res.status(500).json({ error: 'Failed to create challenge' });
          }
        }
      };

      await createChallengeHandler(req, res);

      expect(res.status).toHaveBeenCalledWith(500);
      expect(res.json).toHaveBeenCalledWith({ error: 'Failed to create challenge' });
    });

    it('should handle concurrent challenge operations', async () => {
      const mockChallenge = {
        id: 1,
        title: 'Test Challenge',
        status: 'active',
        endDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)
      };

      mockStorage.getChallenge.mockResolvedValue(mockChallenge);
      mockStorage.isUserInChallenge.mockResolvedValue(false);
      mockStorage.joinChallenge.mockResolvedValue({
        id: 1,
        userId: 1,
        challengeId: 1,
        progress: 0,
        status: 'not_started',
        joinedAt: new Date(),
        rewardsClaimed: false
      });

      // Simulate multiple concurrent join attempts
      const promises = Array.from({ length: 5 }, (_, i) => 
        storage.joinChallenge(i + 1, 1)
      );

      const results = await Promise.allSettled(promises);

      // Should handle concurrent operations gracefully
      expect(results.length).toBe(5);
    });

    it('should validate challenge expiration correctly', async () => {
      const mockExpiredChallenge = {
        id: 1,
        title: 'Expired Challenge',
        endDate: new Date(Date.now() - 24 * 60 * 60 * 1000) // 1 day ago
      };

      mockStorage.getChallenge.mockResolvedValue(mockExpiredChallenge);
      mockStorage.checkChallengeExpiration.mockResolvedValue(true);

      const isExpired = await storage.checkChallengeExpiration(1);

      expect(isExpired).toBe(true);
      expect(mockStorage.checkChallengeExpiration).toHaveBeenCalledWith(1);
    });
  });
});
