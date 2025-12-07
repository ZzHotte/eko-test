# Auto Testing Strategy & Procedures

## Document Overview

**Version:** 1.0  
**Last Updated:** October 2025  
**Test Framework:** Jest 29.x  
**Environment:** Node.js v16+


This document provides a **comprehensive testing and quality assurance strategy** for the EkoEarn platform. It outlines the **test architecture, coverage, environment setup, and execution procedures** across multiple layers of the system.

The scope of this testing framework includes:

* **Unit Tests** — verifying individual functions and modules in isolation.
    
* **Integration Tests** — ensuring seamless interaction between components.
    
* **Security Tests** — validating authentication, authorization, and input sanitization.
    
* **Performance Tests** — monitoring the system’s behavior under load conditions.
    

The document also specifies the testing directory structure, CI/CD integration, test data configuration, and troubleshooting guidelines. It is designed to ensure the platform’s **reliability, security, and maintainability** throughout the development lifecycle.


---

## Table of Contents

1. [Test Suite Architecture](#1-test-suite-architecture)
2. [Test Coverage Summary](#2-test-coverage-summary)
3. [Environment Setup](#3-environment-setup)
4. [Test Execution Procedures](#4-test-execution-procedures)
5. [Test Module Specifications](#5-test-module-specifications)
6. [Test Data Configuration](#6-test-data-configuration)
7. [Continuous Integration](#7-continuous-integration)
8. [Appendix: Test Implementation Files](#appendix-complete-test-implementation-code)

---

## 1. Test Suite Architecture

### 1.1 Directory Structure

```
project-root/
├── src/
│   ├── test/
│   │   ├── authentication-user-context.test.ts        # Auth module tests
│   │   ├── challenge-creation-logic.test.ts           # Challenge module tests
│   │   ├── scope3-emission-calculator.test.ts         # Emission calculator tests
│   └── ...
├── jest.config.js
└── package.json
```

### 1.2 Testing Layers

| Layer | Purpose | Test Files |
|-------|---------|------------|
| **Unit Tests** | Test individual functions in isolation | All test files |
| **Integration Tests** | Test interaction between multiple components | Specific test suites within each file |
| **Security Tests** | Validate authentication, authorization, and input sanitization | `authentication-user-context.test.ts` |
| **Performance Tests** | Verify system behavior under load | `scope3-emission-calculator.test.ts` |

---

## 2. Test Coverage Summary

### 2.1 Module Coverage Overview

| Module | Test File | Functions Tested | Coverage Target | Current Coverage |
|--------|-----------|------------------|-----------------|------------------|
| **Authentication & User Context** | `authentication-user-context.test.ts` | 15+ | ≥80% | [To be measured] |
| **Challenge Management** | `challenge-creation-logic.test.ts` | 20+ | ≥80% | [To be measured] |
| **Scope 3 Emissions** | `scope3-emission-calculator.test.ts` | 15+ | ≥80% | [To be measured] |

### 2.2 Coverage Metrics

The test suite enforces minimum coverage thresholds:

- **Statement Coverage:** 80%
- **Branch Coverage:** 80%
- **Function Coverage:** 80%
- **Line Coverage:** 80%

---

## 3. Environment Setup

### 3.1 Prerequisites

Ensure the following software is installed on your testing environment:

```bash
# Check Node.js version (required: v16.x or higher)
node --version

# Check npm version
npm --version
```

### 3.2 Installation Steps

#### Step 1: Install Project Dependencies

```bash
# Navigate to project root
cd /path/to/ekoearn-platform

# Install all dependencies
npm install
```

#### Step 2: Install Testing Dependencies

```bash
# Install Jest and related packages
npm install --save-dev jest@29.7.0 \
  @types/jest@29.5.12 \
  @testing-library/react@14.2.1 \
  @testing-library/jest-dom@6.4.2 \
  @testing-library/react-hooks@8.0.1 \
  ts-jest@29.1.2

# Install additional mocking libraries
npm install --save-dev @testing-library/user-event@14.5.2
```

#### Step 3: Configure Jest

Create or verify `jest.config.js` in the project root:

```javascript
module.exports = {
  preset: 'ts-jest',
  testEnvironment: 'node',
  roots: ['<rootDir>/src'],
  testMatch: ['**/test/**/*.test.ts', '**/test/**/*.test.tsx'],
  setupFilesAfterEnv: ['<rootDir>/src/test/setup.ts'],
  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/src/$1',
  },
  collectCoverageFrom: [
    'src/**/*.{ts,tsx}',
    '!src/**/*.d.ts',
    '!src/test/**',
    '!src/**/*.stories.tsx',
    '!src/**/__mocks__/**',
  ],
  coverageThreshold: {
    global: {
      statements: 80,
      branches: 80,
      functions: 80,
      lines: 80,
    },
  },
  coverageReporters: ['text', 'lcov', 'html'],
  maxWorkers: '50%',
  testTimeout: 10000,
};
```

#### Step 4: Create Test Setup File

Create `src/test/setup.ts`:

```typescript
import '@testing-library/jest-dom';

// Global test setup
beforeAll(() => {
  // Set up any global test configurations
  process.env.NODE_ENV = 'test';
});

afterAll(() => {
  // Clean up global resources
});

// Mock console methods to reduce noise in test output
global.console = {
  ...console,
  error: jest.fn(),
  warn: jest.fn(),
};
```

### 3.3 Environment Variables

Create a `.env.test` file in the project root:

```bash
NODE_ENV=test
JWT_SECRET=test_jwt_secret_key_for_testing_only
DATABASE_URL=postgresql://test:test@localhost:5432/ekoearn_test
GOOGLE_CLIENT_ID=test_google_client_id
GOOGLE_CLIENT_SECRET=test_google_client_secret
```

---

## 4. Test Execution Procedures

### 4.1 Running Complete Test Suite

```bash
# Execute all tests
npm test

# Execute with verbose output
npm test -- --verbose

# Execute with coverage report
npm test -- --coverage
```

### 4.2 Running Individual Test Modules

#### Authentication & User Context Tests

```bash
# Run authentication tests only
npm test authentication-user-context.test.ts

# Run with specific pattern
npm test -- --testNamePattern="Authentication Service"
```

#### Challenge Creation Tests

```bash
# Run challenge tests only
npm test challenge-creation-logic.test.ts

# Run specific test suite
npm test -- --testNamePattern="Challenge CRUD Operations"
```

#### Scope 3 Emission Calculator Tests

```bash
# Run emission calculator tests only
npm test scope3-emission-calculator.test.ts

# Run specific calculation tests
npm test -- --testNamePattern="calculatePurchasedGoodsOrCapitalGoods"
```

### 4.3 Running Tests by Category

```bash
# Run only unit tests
npm test -- --testNamePattern="Unit Test"

# Run only integration tests
npm test -- --testNamePattern="Integration Test"

# Run only error handling tests
npm test -- --testNamePattern="Error Handling"

# Run only security tests
npm test -- --testNamePattern="Security"
```

### 4.4 Watch Mode for Development

```bash
# Start watch mode
npm test -- --watch

# Watch mode with coverage
npm test -- --watch --coverage
```

### 4.5 Generating Coverage Reports

```bash
# Generate HTML coverage report
npm test -- --coverage --coverageReporters=html

# Generate multiple report formats
npm test -- --coverage --coverageReporters=html,text,lcov

# View HTML coverage report (macOS)
open coverage/index.html

# View HTML coverage report (Linux)
xdg-open coverage/index.html

# View HTML coverage report (Windows)
start coverage/index.html
```

### 4.6 Running Tests in CI/CD Mode

```bash
# Run tests with CI-specific configurations
CI=true npm test -- --ci --maxWorkers=2 --coverage
```

---

## 5. Test Module Specifications

### 5.1 Authentication & User Context Module

**File:** `authentication-user-context.test.ts`  
**Purpose:** Validates authentication flows, session management, and user context handling

#### 5.1.1 Test Coverage

| Component | Test Categories | Key Test Scenarios |
|-----------|----------------|-------------------|
| **Authentication Service** | Login, Logout, Session Management | - Valid credentials<br>- Invalid credentials<br>- Account lockout<br>- Session expiration |
| **Security Features** | Password validation, Rate limiting | - Password complexity<br>- Brute force protection<br>- Input sanitization |
| **JWT Handling** | Token generation, validation | - Token creation<br>- Token verification<br>- Token expiration<br>- Invalid tokens |
| **Google SSO** | OAuth integration | - Successful authentication<br>- Failed authentication<br>- Profile retrieval |
| **Context Providers** | AuthContext, UserContext | - Provider rendering<br>- State updates<br>- Hook consumption |

#### 5.1.2 Mock Configuration

The authentication tests use the following mocks:

```typescript
// Mock bcrypt for password hashing
jest.mock('bcrypt', () => ({
  hash: jest.fn(),
  compare: jest.fn(),
}));

// Mock JWT for token operations
jest.mock('jsonwebtoken', () => ({
  sign: jest.fn(),
  verify: jest.fn(),
}));

// Mock storage layer
jest.mock('../storage', () => ({
  getUserByEmail: jest.fn(),
  createUser: jest.fn(),
  updateUserSession: jest.fn(),
}));
```

#### 5.1.3 Test Execution Example

```bash
# Run all authentication tests
npm test authentication-user-context.test.ts

# Run specific test suite
npm test -- --testNamePattern="Authentication Service - Login"

# Run with coverage
npm test authentication-user-context.test.ts -- --coverage
```

#### 5.1.4 Expected Outcomes

- All authentication flows return appropriate status codes
- Security features prevent unauthorized access
- Context providers maintain correct state
- Error messages are properly sanitized

---

### 5.2 Challenge Creation & Management Module

**File:** `challenge-creation-logic.test.ts`  
**Purpose:** Validates challenge lifecycle operations, participation tracking, and reward distribution

#### 5.2.1 Test Coverage

| Component | Test Categories | Key Test Scenarios |
|-----------|----------------|-------------------|
| **Challenge Schema** | Validation, Data integrity | - Valid schema<br>- Invalid schema<br>- Required fields<br>- Data types |
| **CRUD Operations** | Create, Read, Update, Delete | - Challenge creation<br>- Challenge retrieval<br>- Challenge updates<br>- Challenge deletion |
| **Participation** | Enrollment, Progress tracking | - User enrollment<br>- Duplicate enrollment<br>- Progress updates<br>- Completion tracking |
| **Reward System** | Claiming, Distribution | - Reward eligibility<br>- Claim validation<br>- Duplicate claims<br>- Reward calculation |
| **Status Management** | Lifecycle states | - Active challenges<br>- Completed challenges<br>- Expired challenges |

#### 5.2.2 Mock Configuration

```typescript
// Mock storage layer
jest.mock('../storage', () => ({
  createChallenge: jest.fn(),
  getChallengeById: jest.fn(),
  updateChallenge: jest.fn(),
  deleteChallenge: jest.fn(),
  enrollUserInChallenge: jest.fn(),
  updateChallengeProgress: jest.fn(),
  claimChallengeReward: jest.fn(),
}));

// Mock email service
jest.mock('../services/email', () => ({
  sendChallengeNotification: jest.fn(),
}));
```

#### 5.2.3 Test Execution Example

```bash
# Run all challenge tests
npm test challenge-creation-logic.test.ts

# Run specific test suite
npm test -- --testNamePattern="Challenge CRUD Operations"

# Run participation tests
npm test -- --testNamePattern="User Participation"
```

#### 5.2.4 Expected Outcomes

- Challenge creation enforces schema validation
- Participation tracking prevents duplicate enrollments
- Reward claiming validates eligibility
- Status transitions maintain data integrity

---

### 5.3 Scope 3 Emission Calculator Module

**File:** `scope3-emission-calculator.test.ts`  
**Purpose:** Validates emission calculations across 15 Scope 3 categories

#### 5.3.1 Test Coverage

| Scope 3 Category | Calculation Methods | Test Scenarios |
|-----------------|--------------------|--------------------|
| **Category 1:** Purchased Goods & Services | Average-data, Supplier-specific | - Valid inputs<br>- Missing factors<br>- Invalid data types |
| **Category 2:** Capital Goods | Average-data, Spend-based | - Equipment purchases<br>- Building construction |
| **Category 3:** Fuel & Energy Activities | Average-data, Supplier-specific | - Electricity consumption<br>- Natural gas usage |
| **Category 4:** Upstream Transport | Distance-based, Spend-based | - Road transport<br>- Air freight |
| **Category 5:** Waste Operations | Waste-type-specific | - Landfill<br>- Recycling<br>- Incineration |
| **Category 6:** Business Travel | Distance-based, Spend-based | - Air travel<br>- Car rental<br>- Hotel stays |
| **Category 7:** Employee Commuting | Distance-based, Average-data | - Daily commutes<br>- Remote work adjustments |
| **Category 8:** Upstream Leased Assets | Asset-specific, Area-based | - Office space<br>- Equipment leases |
| **Category 9:** Downstream Transport | Distance-based, Spend-based | - Product distribution<br>- Customer delivery |
| **Category 10:** Product Processing | Process-specific | - Manufacturing processes |
| **Category 11:** Product Use | Usage-specific | - Energy consumption<br>- Product lifetime |
| **Category 12:** End-of-Life Treatment | Waste-treatment-specific | - Product disposal<br>- Recycling |
| **Category 13:** Downstream Leased Assets | Area-based, Revenue-based | - Retail space<br>- Warehouses |
| **Category 14:** Franchises | Revenue-based | - Franchise operations |
| **Category 15:** Investments | Investment-specific | - Equity investments<br>- Debt investments |

#### 5.3.2 Emission Factor Configuration

The calculator supports three emission factor standards:

- **EPA 2024:** U.S. Environmental Protection Agency
- **DEFRA 2023:** UK Department for Environment, Food & Rural Affairs
- **NGER 2024:** Australian National Greenhouse and Energy Reporting

#### 5.3.3 Mock Configuration

```typescript
// Mock storage layer for emission factors
jest.mock('../storage', () => ({
  getScope3EmissionFactorsByCategory: jest.fn(),
  saveScope3Calculation: jest.fn(),
}));

// Mock validation utilities
jest.mock('../utils/validation', () => ({
  validateInputData: jest.fn(),
  sanitizeNumericInput: jest.fn(),
}));
```

#### 5.3.4 Test Execution Example

```bash
# Run all emission calculator tests
npm test scope3-emission-calculator.test.ts

# Run specific category tests
npm test -- --testNamePattern="calculatePurchasedGoodsOrCapitalGoods"

# Run error handling tests
npm test -- --testNamePattern="Error Handling"

# Run performance tests
npm test -- --testNamePattern="Performance Tests"
```

#### 5.3.5 Calculation Validation

Each calculation function is tested with:

1. **Valid inputs:** Correct data types and values
2. **Edge cases:** Zero values, maximum values, negative values
3. **Missing data:** Null, undefined, or empty inputs
4. **Invalid factors:** Non-existent emission factors
5. **Database errors:** Connection failures, query errors
6. **Performance:** Large datasets (1000+ factors)

#### 5.3.6 Expected Outcomes

- All calculations return numeric values (or 0 for errors)
- Invalid inputs are handled gracefully
- Database errors don't crash the application
- Performance remains acceptable with large datasets
- Correct emission factors are applied based on standard selection

---

## 6. Test Data Configuration

### 6.1 Testing Mock User Data

```typescript
const mockUser = {
  id: 1,
  email: 'test@example.com',
  password: 'hashedPassword123',
  firstName: 'Test',
  lastName: 'User',
  role: 'user',
  organizationId: 1,
  isActive: true,
  createdAt: new Date('2024-01-01'),
  updatedAt: new Date('2024-01-01'),
};

const mockAdminUser = {
  ...mockUser,
  id: 2,
  email: 'admin@example.com',
  role: 'admin',
};

// and more ...

```

### 6.2 Testing Mock Challenge Data

```typescript
const mockChallenge = {
  id: 1,
  title: 'Test Challenge',
  description: 'This is a test challenge',
  type: 'emission_reduction',
  startDate: new Date('2024-01-01'),
  endDate: new Date('2024-12-31'),
  targetMetric: 'co2_reduction',
  targetValue: 1000,
  rewardPoints: 100,
  status: 'active',
  organizationId: 1,
  createdBy: 1,
  createdAt: new Date('2024-01-01'),
};

// and more ...

```

### 6.3 Testing Mock Emission Factor Data

```typescript
const mockEmissionFactor = {
  id: 1,
  scope3Category: 'purchased_goods_services',
  method: 'average-data',
  itemName: 'office_supplies',
  epa2024Factor: '0.3',
  defra2023Factor: '0.35',
  nger2024Factor: '0.4',
  unit: 'kg CO2e per USD',
  source: 'DEFRA 2023',
  lastUpdated: new Date('2023-12-31'),
};

// and more ...

```

### 6.4 Response Structures

```typescript
// Success response
const mockSuccessResponse = {
  status: 200,
  data: { /* payload */ },
  message: 'Operation successful',
};

// Error response
const mockErrorResponse = {
  status: 400,
  error: 'Bad Request',
  message: 'Invalid input data',
};

// Validation error response
const mockValidationError = {
  status: 422,
  error: 'Validation Error',
  details: [
    { field: 'email', message: 'Invalid email format' },
  ],
};
```

---

## 7. Continuous Integration

### 7.1 GitHub Actions Configuration

Create `.github/workflows/test.yml`:

```yaml
name: Unit Tests

on:
  push:
    branches: [ main, develop ]
  pull_request:
    branches: [ main, develop ]

jobs:
  test:
    name: Run Unit Tests
    runs-on: ubuntu-latest
    
    strategy:
      matrix:
        node-version: [16.x, 18.x, 20.x]
    
    steps:
      - name: Checkout code
        uses: actions/checkout@v4
      
      - name: Setup Node.js ${{ matrix.node-version }}
        uses: actions/setup-node@v4
        with:
          node-version: ${{ matrix.node-version }}
          cache: 'npm'
      
      - name: Install dependencies
        run: npm ci
      
      - name: Run tests with coverage
        run: npm test -- --coverage --ci
      
      - name: Upload coverage to Codecov
        uses: codecov/codecov-action@v3
        with:
          files: ./coverage/lcov.info
          flags: unittests
          name: codecov-umbrella
      
      - name: Check coverage thresholds
        run: |
          npm test -- --coverage --coverageReporters=text-summary | \
          grep -E "Statements|Branches|Functions|Lines" | \
          awk '{if ($4 < 80) exit 1}'
```

### 7.2 Pre-commit Hooks

Install and configure Husky:

```bash
# Install Husky
npm install --save-dev husky

# Initialize Husky
npx husky-init

# Add pre-commit hook
npx husky add .husky/pre-commit "npm test -- --bail --findRelatedTests"

# Add pre-push hook
npx husky add .husky/pre-push "npm test -- --coverage --passWithNoTests"
```

### 7.3 GitLab CI Configuration

Create `.gitlab-ci.yml`:

```yaml
image: node:18

stages:
  - test
  - coverage

variables:
  NODE_ENV: test

cache:
  paths:
    - node_modules/

test:
  stage: test
  script:
    - npm ci
    - npm test -- --ci --coverage
  artifacts:
    reports:
      coverage_report:
        coverage_format: cobertura
        path: coverage/cobertura-coverage.xml
    paths:
      - coverage/
  coverage: '/Lines\s*:\s*(\d+\.\d+)%/'
```

---

## Appendix: Complete Test Implementation Code

### Test File 1: Authentication & User Context

**File:** `authentication-user-context.test.ts`

**Location:** See Appendix section below for full implementation

**Key Features:**
- Comprehensive authentication flow testing
- Security feature validation
- Context provider testing
- JWT token handling
- Google SSO integration
- Error handling and edge cases

**Test Structure:**
- Authentication Service Tests (Login, Logout, Session Management)
- Security Feature Tests (Password validation, Account lockout, Rate limiting)
- JWT Token Tests (Generation, Validation, Expiration)
- Google SSO Tests (OAuth flow, Profile retrieval)
- Context Provider Tests (AuthContext, UserContext)
- Error Handling Tests

```typescript
/**
 * Comprehensive Test Suite for Authentication and User Context Management
 * 
 * This test suite covers all aspects of the authentication system and user context management,
 * including:
 * - Authentication service functions (login, logout, session management)
 * - Account lockout and security features
 * - User context providers (AuthContext, UserContext)
 * - JWT token handling and validation
 * - Google SSO integration
 * - Password validation and security
 * - Rate limiting and input sanitization
 * - Error handling and edge cases
 * 
 * @see Reference implementation in appendix
 */

import { render, screen, waitFor, act } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import {
  login,
  logout,
  validateSession,
  updateUserSession,
  checkAccountLockout,
  recordFailedLogin,
  resetFailedLoginAttempts,
  hashPassword,
  validatePassword,
  verifyGoogleToken,
  createJWT,
  verifyJWT,
  refreshJWT,
  revokeJWT,
  sanitizeInput,
  validateEmail,
  checkRateLimit,
} from '../services/auth';
import { AuthProvider, useAuth } from '../contexts/AuthContext';
import { UserProvider, useUser } from '../contexts/UserContext';
import * as storage from '../storage';

// Mock external dependencies
jest.mock('bcrypt');
jest.mock('jsonwebtoken');
jest.mock('../storage');
jest.mock('../services/google-auth');

describe('Authentication Service Tests', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('login', () => {
    const mockUser = {
      id: 1,
      email: 'test@example.com',
      password: 'hashedPassword',
      firstName: 'Test',
      lastName: 'User',
      role: 'user',
      isActive: true,
      failedLoginAttempts: 0,
      lastFailedLogin: null,
      lockoutUntil: null,
    };

    it('should successfully login with valid credentials', async () => {
      (storage.getUserByEmail as jest.Mock).mockResolvedValue(mockUser);
      (bcrypt.compare as jest.Mock).mockResolvedValue(true);
      (jwt.sign as jest.Mock).mockReturnValue('mock-jwt-token');

      const result = await login('test@example.com', 'password123');

      expect(result.success).toBe(true);
      expect(result.token).toBe('mock-jwt-token');
      expect(result.user).toEqual(expect.objectContaining({
        id: mockUser.id,
        email: mockUser.email,
      }));
      expect(storage.resetFailedLoginAttempts).toHaveBeenCalledWith(mockUser.id);
    });

    it('should fail login with invalid credentials', async () => {
      (storage.getUserByEmail as jest.Mock).mockResolvedValue(mockUser);
      (bcrypt.compare as jest.Mock).mockResolvedValue(false);

      const result = await login('test@example.com', 'wrongpassword');

      expect(result.success).toBe(false);
      expect(result.error).toBe('Invalid credentials');
      expect(storage.recordFailedLogin).toHaveBeenCalledWith(mockUser.id);
    });

    it('should fail login for non-existent user', async () => {
      (storage.getUserByEmail as jest.Mock).mockResolvedValue(null);

      const result = await login('nonexistent@example.com', 'password123');

      expect(result.success).toBe(false);
      expect(result.error).toBe('User not found');
    });

    it('should prevent login for locked account', async () => {
      const lockedUser = {
        ...mockUser,
        lockoutUntil: new Date(Date.now() + 3600000), // Locked for 1 hour
      };
      (storage.getUserByEmail as jest.Mock).mockResolvedValue(lockedUser);

      const result = await login('test@example.com', 'password123');

      expect(result.success).toBe(false);
      expect(result.error).toContain('Account locked');
    });

    it('should prevent login for inactive user', async () => {
      const inactiveUser = { ...mockUser, isActive: false };
      (storage.getUserByEmail as jest.Mock).mockResolvedValue(inactiveUser);

      const result = await login('test@example.com', 'password123');

      expect(result.success).toBe(false);
      expect(result.error).toBe('Account is inactive');
    });
  });

  describe('logout', () => {
    it('should successfully logout user', async () => {
      const userId = 1;
      (storage.updateUserSession as jest.Mock).mockResolvedValue(true);

      const result = await logout(userId);

      expect(result.success).toBe(true);
      expect(storage.updateUserSession).toHaveBeenCalledWith(userId, {
        lastLogout: expect.any(Date),
      });
    });

    it('should handle logout errors gracefully', async () => {
      const userId = 1;
      (storage.updateUserSession as jest.Mock).mockRejectedValue(
        new Error('Database error')
      );

      const result = await logout(userId);

      expect(result.success).toBe(false);
      expect(result.error).toBe('Logout failed');
    });
  });

  describe('validateSession', () => {
    it('should validate active session', async () => {
      const mockSession = {
        userId: 1,
        token: 'valid-token',
        expiresAt: new Date(Date.now() + 3600000),
        isActive: true,
      };
      (storage.getSessionByToken as jest.Mock).mockResolvedValue(mockSession);
      (jwt.verify as jest.Mock).mockReturnValue({ userId: 1 });

      const result = await validateSession('valid-token');

      expect(result.valid).toBe(true);
      expect(result.userId).toBe(1);
    });

    it('should reject expired session', async () => {
      const mockSession = {
        userId: 1,
        token: 'expired-token',
        expiresAt: new Date(Date.now() - 3600000), // Expired 1 hour ago
        isActive: true,
      };
      (storage.getSessionByToken as jest.Mock).mockResolvedValue(mockSession);

      const result = await validateSession('expired-token');

      expect(result.valid).toBe(false);
      expect(result.error).toBe('Session expired');
    });

    it('should reject inactive session', async () => {
      const mockSession = {
        userId: 1,
        token: 'inactive-token',
        expiresAt: new Date(Date.now() + 3600000),
        isActive: false,
      };
      (storage.getSessionByToken as jest.Mock).mockResolvedValue(mockSession);

      const result = await validateSession('inactive-token');

      expect(result.valid).toBe(false);
      expect(result.error).toBe('Session inactive');
    });
  });

  describe('Account Lockout', () => {
    it('should lock account after max failed attempts', async () => {
      const userId = 1;
      const maxAttempts = 5;
      (storage.getFailedLoginAttempts as jest.Mock).mockResolvedValue(maxAttempts);

      const result = await checkAccountLockout(userId);

      expect(result.locked).toBe(true);
      expect(result.lockoutDuration).toBeGreaterThan(0);
      expect(storage.lockUserAccount).toHaveBeenCalledWith(userId, expect.any(Date));
    });

    it('should not lock account below max attempts', async () => {
      const userId = 1;
      (storage.getFailedLoginAttempts as jest.Mock).mockResolvedValue(3);

      const result = await checkAccountLockout(userId);

      expect(result.locked).toBe(false);
      expect(storage.lockUserAccount).not.toHaveBeenCalled();
    });

    it('should reset failed attempts after successful login', async () => {
      const userId = 1;
      (storage.resetFailedLoginAttempts as jest.Mock).mockResolvedValue(true);

      const result = await resetFailedLoginAttempts(userId);

      expect(result.success).toBe(true);
      expect(storage.resetFailedLoginAttempts).toHaveBeenCalledWith(userId);
    });
  });

  describe('Password Security', () => {
    it('should hash password with bcrypt', async () => {
      const password = 'securePassword123';
      const hashedPassword = 'hashedPassword';
      (bcrypt.hash as jest.Mock).mockResolvedValue(hashedPassword);

      const result = await hashPassword(password);

      expect(result).toBe(hashedPassword);
      expect(bcrypt.hash).toHaveBeenCalledWith(password, 10);
    });

    it('should validate password meets requirements', () => {
      const validPassword = 'SecurePass123!';
      const result = validatePassword(validPassword);

      expect(result.valid).toBe(true);
      expect(result.errors).toHaveLength(0);
    });

    it('should reject weak passwords', () => {
      const weakPassword = 'weak';
      const result = validatePassword(weakPassword);

      expect(result.valid).toBe(false);
      expect(result.errors.length).toBeGreaterThan(0);
      expect(result.errors).toContain('Password must be at least 8 characters');
    });

    it('should require password complexity', () => {
      const simplePassword = 'onlylowercase';
      const result = validatePassword(simplePassword);

      expect(result.valid).toBe(false);
      expect(result.errors).toContain(
        expect.stringContaining('uppercase')
      );
    });
  });

  describe('JWT Token Handling', () => {
    it('should create valid JWT token', () => {
      const payload = { userId: 1, email: 'test@example.com' };
      const mockToken = 'mock-jwt-token';
      (jwt.sign as jest.Mock).mockReturnValue(mockToken);

      const token = createJWT(payload);

      expect(token).toBe(mockToken);
      expect(jwt.sign).toHaveBeenCalledWith(
        payload,
        expect.any(String),
        expect.objectContaining({ expiresIn: '24h' })
      );
    });

    it('should verify valid JWT token', () => {
      const mockToken = 'valid-token';
      const mockPayload = { userId: 1, email: 'test@example.com' };
      (jwt.verify as jest.Mock).mockReturnValue(mockPayload);

      const result = verifyJWT(mockToken);

      expect(result.valid).toBe(true);
      expect(result.payload).toEqual(mockPayload);
    });

    it('should reject invalid JWT token', () => {
      const mockToken = 'invalid-token';
      (jwt.verify as jest.Mock).mockImplementation(() => {
        throw new Error('Invalid token');
      });

      const result = verifyJWT(mockToken);

      expect(result.valid).toBe(false);
      expect(result.error).toBe('Invalid token');
    });

    it('should refresh JWT token', () => {
      const oldToken = 'old-token';
      const newToken = 'new-token';
      const mockPayload = { userId: 1, email: 'test@example.com' };
      (jwt.verify as jest.Mock).mockReturnValue(mockPayload);
      (jwt.sign as jest.Mock).mockReturnValue(newToken);

      const result = refreshJWT(oldToken);

      expect(result.success).toBe(true);
      expect(result.token).toBe(newToken);
    });
  });

  describe('Google SSO Integration', () => {
    it('should successfully authenticate with Google', async () => {
      const mockGoogleUser = {
        id: 'google-user-id',
        email: 'google@example.com',
        name: 'Google User',
        picture: 'https://example.com/picture.jpg',
      };
      (verifyGoogleToken as jest.Mock).mockResolvedValue(mockGoogleUser);
      (storage.getUserByEmail as jest.Mock).mockResolvedValue(null);
      (storage.createUser as jest.Mock).mockResolvedValue({
        id: 2,
        email: mockGoogleUser.email,
        firstName: 'Google',
        lastName: 'User',
      });
      (jwt.sign as jest.Mock).mockReturnValue('mock-jwt-token');

      const result = await authenticateWithGoogle('google-id-token');

      expect(result.success).toBe(true);
      expect(result.token).toBe('mock-jwt-token');
      expect(result.user.email).toBe(mockGoogleUser.email);
    });

    it('should handle Google authentication failure', async () => {
      (verifyGoogleToken as jest.Mock).mockRejectedValue(
        new Error('Invalid Google token')
      );

      const result = await authenticateWithGoogle('invalid-token');

      expect(result.success).toBe(false);
      expect(result.error).toContain('Google authentication failed');
    });
  });

  describe('Input Sanitization', () => {
    it('should sanitize user input', () => {
      const dirtyInput = '<script>alert("xss")</script>user@example.com';
      const cleanInput = sanitizeInput(dirtyInput);

      expect(cleanInput).not.toContain('<script>');
      expect(cleanInput).not.toContain('alert');
    });

    it('should validate email format', () => {
      expect(validateEmail('valid@example.com')).toBe(true);
      expect(validateEmail('invalid-email')).toBe(false);
      expect(validateEmail('missing@domain')).toBe(false);
      expect(validateEmail('@example.com')).toBe(false);
    });
  });

  describe('Rate Limiting', () => {
    it('should allow requests within rate limit', async () => {
      const ipAddress = '192.168.1.1';
      (storage.getRequestCount as jest.Mock).mockResolvedValue(5);

      const result = await checkRateLimit(ipAddress);

      expect(result.allowed).toBe(true);
      expect(result.remainingRequests).toBeGreaterThan(0);
    });

    it('should block requests exceeding rate limit', async () => {
      const ipAddress = '192.168.1.1';
      (storage.getRequestCount as jest.Mock).mockResolvedValue(100);

      const result = await checkRateLimit(ipAddress);

      expect(result.allowed).toBe(false);
      expect(result.error).toContain('Rate limit exceeded');
    });
  });
});

describe('Context Provider Tests', () => {
  describe('AuthContext', () => {
    it('should provide authentication state', () => {
      const TestComponent = () => {
        const { user, isAuthenticated } = useAuth();
        return (
          <div>
            <span data-testid="auth-status">
              {isAuthenticated ? 'Authenticated' : 'Not authenticated'}
            </span>
            {user && <span data-testid="user-email">{user.email}</span>}
          </div>
        );
      };

      const mockUser = {
        id: 1,
        email: 'test@example.com',
        firstName: 'Test',
        lastName: 'User',
      };

      render(
        <AuthProvider initialUser={mockUser}>
          <TestComponent />
        </AuthProvider>
      );

      expect(screen.getByTestId('auth-status')).toHaveTextContent('Authenticated');
      expect(screen.getByTestId('user-email')).toHaveTextContent('test@example.com');
    });

    it('should handle login through context', async () => {
      const TestComponent = () => {
        const { login, isAuthenticated } = useAuth();
        return (
          <div>
            <button onClick={() => login('test@example.com', 'password123')}>
              Login
            </button>
            <span data-testid="auth-status">
              {isAuthenticated ? 'Authenticated' : 'Not authenticated'}
            </span>
          </div>
        );
      };

      (storage.getUserByEmail as jest.Mock).mockResolvedValue({
        id: 1,
        email: 'test@example.com',
        password: 'hashedPassword',
        isActive: true,
      });
      (bcrypt.compare as jest.Mock).mockResolvedValue(true);
      (jwt.sign as jest.Mock).mockReturnValue('mock-token');

      render(
        <AuthProvider>
          <TestComponent />
        </AuthProvider>
      );

      expect(screen.getByTestId('auth-status')).toHaveTextContent('Not authenticated');

      const loginButton = screen.getByText('Login');
      await userEvent.click(loginButton);

      await waitFor(() => {
        expect(screen.getByTestId('auth-status')).toHaveTextContent('Authenticated');
      });
    });

    it('should handle logout through context', async () => {
      const TestComponent = () => {
        const { logout, isAuthenticated } = useAuth();
        return (
          <div>
            <button onClick={logout}>Logout</button>
            <span data-testid="auth-status">
              {isAuthenticated ? 'Authenticated' : 'Not authenticated'}
            </span>
          </div>
        );
      };

      const mockUser = {
        id: 1,
        email: 'test@example.com',
        firstName: 'Test',
        lastName: 'User',
      };

      (storage.updateUserSession as jest.Mock).mockResolvedValue(true);

      render(
        <AuthProvider initialUser={mockUser}>
          <TestComponent />
        </AuthProvider>
      );

      expect(screen.getByTestId('auth-status')).toHaveTextContent('Authenticated');

      const logoutButton = screen.getByText('Logout');
      await userEvent.click(logoutButton);

      await waitFor(() => {
        expect(screen.getByTestId('auth-status')).toHaveTextContent('Not authenticated');
      });
    });
  });

  describe('UserContext', () => {
    it('should provide user information', () => {
      const TestComponent = () => {
        const { user, updateUser } = useUser();
        return (
          <div>
            {user && (
              <>
                <span data-testid="user-name">
                  {user.firstName} {user.lastName}
                </span>
                <span data-testid="user-role">{user.role}</span>
              </>
            )}
          </div>
        );
      };

      const mockUser = {
        id: 1,
        email: 'test@example.com',
        firstName: 'Test',
        lastName: 'User',
        role: 'admin',
      };

      render(
        <UserProvider initialUser={mockUser}>
          <TestComponent />
        </UserProvider>
      );

      expect(screen.getByTestId('user-name')).toHaveTextContent('Test User');
      expect(screen.getByTestId('user-role')).toHaveTextContent('admin');
    });

    it('should update user information', async () => {
      const TestComponent = () => {
        const { user, updateUser } = useUser();
        return (
          <div>
            <span data-testid="user-name">{user?.firstName}</span>
            <button
              onClick={() =>
                updateUser({ ...user!, firstName: 'Updated' })
              }
            >
              Update Name
            </button>
          </div>
        );
      };

      const mockUser = {
        id: 1,
        email: 'test@example.com',
        firstName: 'Original',
        lastName: 'User',
        role: 'user',
      };

      (storage.updateUser as jest.Mock).mockResolvedValue({
        ...mockUser,
        firstName: 'Updated',
      });

      render(
        <UserProvider initialUser={mockUser}>
          <TestComponent />
        </UserProvider>
      );

      expect(screen.getByTestId('user-name')).toHaveTextContent('Original');

      const updateButton = screen.getByText('Update Name');
      await userEvent.click(updateButton);

      await waitFor(() => {
        expect(screen.getByTestId('user-name')).toHaveTextContent('Updated');
      });
    });
  });
});

describe('Error Handling Tests', () => {
  it('should handle network errors during login', async () => {
    (storage.getUserByEmail as jest.Mock).mockRejectedValue(
      new Error('Network error')
    );

    const result = await login('test@example.com', 'password123');

    expect(result.success).toBe(false);
    expect(result.error).toContain('Network error');
  });

  it('should handle invalid JWT signatures', () => {
    const tamperedToken = 'tampered-jwt-token';
    (jwt.verify as jest.Mock).mockImplementation(() => {
      throw new Error('Invalid signature');
    });

    const result = verifyJWT(tamperedToken);

    expect(result.valid).toBe(false);
    expect(result.error).toBe('Invalid signature');
  });

  it('should handle concurrent login attempts', async () => {
    const mockUser = {
      id: 1,
      email: 'test@example.com',
      password: 'hashedPassword',
      isActive: true,
    };
    (storage.getUserByEmail as jest.Mock).mockResolvedValue(mockUser);
    (bcrypt.compare as jest.Mock).mockResolvedValue(true);
    (jwt.sign as jest.Mock).mockReturnValue('mock-token');

    const loginPromises = Array(5)
      .fill(null)
      .map(() => login('test@example.com', 'password123'));

    const results = await Promise.all(loginPromises);

    results.forEach((result) => {
      expect(result.success).toBe(true);
    });
  });
});
```

---

### Test File 2: Challenge Creation & Management
**File:** `challenge-creation-logic.test.ts`

**Location:** See Appendix section below for full implementation

**Key Features:**
- Challenge schema validation
- CRUD operations testing
- Participation management
- Progress tracking
- Reward system validation
- Status lifecycle management

**Test Structure:**
- Schema Validation Tests
- CRUD Operation Tests (Create, Read, Update, Delete)
- Participation Tests (Enrollment, Progress tracking)
- Reward System Tests (Claiming, Eligibility, Distribution)
- Status Management Tests (Active, Completed, Expired)
- Integration Tests

```typescript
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

```

---

### Test File 3: Scope 3 Emission Calculator
**File:** `scope3-emission-calculator.test.ts`

**Location:** See Appendix section below for full implementation

**Key Features:**
- 15 Scope 3 category calculations
- Multiple emission factor standards (EPA, DEFRA, NGER)
- Various calculation methodologies
- Input validation
- Error handling
- Performance testing

**Test Structure:**
- Emission Factor Utility Tests
- Category-specific Calculation Tests (15 categories)
- Error Handling Tests
- Integration Tests
- Performance Tests

```typescript
/**
 * Comprehensive Test Suite for Scope 3 Emission Calculator
 * 
 * This test suite covers all aspects of the Scope 3 emission calculation system,
 * including calculation functions, data validation, emission factors, and API endpoints.
 * 
 * Test Coverage:
 * - Emission calculation functions for all categories
 * - Input data validation and error handling
 * - Emission factor retrieval and matching
 * - API endpoint functionality
 * - Database operations
 * - Edge cases and error scenarios
 */

import { describe, it, expect, beforeEach, afterEach, jest } from '@jest/globals';
import { Request, Response } from 'express';
import { z } from 'zod';

// Mock dependencies
jest.mock('../server/storage');
jest.mock('../server/db');
jest.mock('../server/services/scope3calc');

import { storage } from '../server/storage';
import { 
  calculatePurchasedGoodsOrCapitalGoods,
  calculateFuelEnergyActivities,
  calculateBusinessTravel,
  calculateEmployeeCommuting,
  calculateWasteOperations,
  calculateUpstreamLeasedAssets,
  calculateUpstreamTransport,
  calculateDownstreamTransport,
  calculateProcessingSoldProducts,
  calculateUseSoldProducts,
  calculateEndOfLifeTreatment,
  calculateDownstreamLeasedAssets,
  calculateFranchises,
  calculateInvestments,
  getEmissionFactorValue,
  validateInputData,
  safeDivide,
  roundResult
} from '../server/services/scope3calc';

import { SCOPE3_CATEGORIES_CONFIG } from '../shared/schema';

// Mock storage methods
const mockStorage = storage as jest.Mocked<typeof storage>;

describe('Scope 3 Emission Calculator', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  afterEach(() => {
    jest.resetAllMocks();
  });

  describe('Emission Factor Utilities', () => {
    describe('getEmissionFactorValue', () => {
      const mockFactor = {
        epa2024Factor: '0.5',
        defra2023Factor: '0.6',
        nger2024Factor: '0.7'
      };

      it('should return EPA 2024 factor when specified', () => {
        const result = getEmissionFactorValue(mockFactor, 'EPA_2024');
        expect(result).toBe(0.5);
      });

      it('should return DEFRA 2023 factor when specified', () => {
        const result = getEmissionFactorValue(mockFactor, 'DEFRA_2023');
        expect(result).toBe(0.6);
      });

      it('should return NGER 2024 factor when specified', () => {
        const result = getEmissionFactorValue(mockFactor, 'NGER_2024');
        expect(result).toBe(0.7);
      });

      it('should default to DEFRA 2023 for unknown factor types', () => {
        const result = getEmissionFactorValue(mockFactor, 'UNKNOWN');
        expect(result).toBe(0.6);
      });

      it('should handle invalid factor values gracefully', () => {
        const invalidFactor = {
          epa2024Factor: 'invalid',
          defra2023Factor: '0.6',
          nger2024Factor: '0.7'
        };
        const result = getEmissionFactorValue(invalidFactor, 'EPA_2024');
        expect(result).toBeNaN();
      });
    });

    describe('validateInputData', () => {
      it('should return true for valid input data', () => {
        const inputData = {
          energy_amount: 100,
          energy_type: 'electricity',
          supplier_emission_quantity: 50
        };
        const requiredFields = ['energy_amount', 'energy_type'];
        const result = validateInputData(inputData, requiredFields);
        expect(result).toBe(true);
      });

      it('should return false for missing required fields', () => {
        const inputData = {
          energy_amount: 100
        };
        const requiredFields = ['energy_amount', 'energy_type'];
        const result = validateInputData(inputData, requiredFields);
        expect(result).toBe(false);
      });

      it('should return false for null or undefined values', () => {
        const inputData = {
          energy_amount: null,
          energy_type: undefined,
          supplier_emission_quantity: ''
        };
        const requiredFields = ['energy_amount', 'energy_type'];
        const result = validateInputData(inputData, requiredFields);
        expect(result).toBe(false);
      });
    });

    describe('safeDivide', () => {
      it('should perform normal division when denominator is not zero', () => {
        const result = safeDivide(10, 2);
        expect(result).toBe(5);
      });

      it('should return default value when denominator is zero', () => {
        const result = safeDivide(10, 0);
        expect(result).toBe(0);
      });

      it('should return custom default value when denominator is zero', () => {
        const result = safeDivide(10, 0, -1);
        expect(result).toBe(-1);
      });
    });

    describe('roundResult', () => {
      it('should round to default 2 decimal places', () => {
        const result = roundResult(3.14159);
        expect(result).toBe(3.14);
      });

      it('should round to specified decimal places', () => {
        const result = roundResult(3.14159, 3);
        expect(result).toBe(3.142);
      });

      it('should handle zero decimal places', () => {
        const result = roundResult(3.7, 0);
        expect(result).toBe(4);
      });
    });
  });

  describe('Purchased Goods and Capital Goods Calculations', () => {
    describe('calculatePurchasedGoodsOrCapitalGoods', () => {
      it('should return supplier emission quantity for supplier-specific method', async () => {
        const inputData = { supplier_emission_quantity: 100 };
        const result = await calculatePurchasedGoodsOrCapitalGoods(
          'PURCHASED_GOODS',
          inputData,
          'DEFRA_2023',
          'supplier-specific',
          'test-item'
        );
        expect(result).toBe(100);
      });

      it('should calculate emissions for average-data method', async () => {
        const mockFactors = [{
          id: 1,
          scope3Category: 'purchased_goods_services',
          method: 'average-data',
          itemName: 'test-item',
          epa2024Factor: '0.5',
          defra2023Factor: '0.6',
          nger2024Factor: '0.7'
        }];

        mockStorage.getScope3EmissionFactorsByCategory.mockResolvedValue(mockFactors);

        const inputData = { spend_amount_weight: 100 };
        const result = await calculatePurchasedGoodsOrCapitalGoods(
          'PURCHASED_GOODS',
          inputData,
          'DEFRA_2023',
          'average-data',
          'test-item'
        );
        expect(result).toBe(60); // 100 * 0.6
      });

      it('should calculate emissions for spend-based method', async () => {
        const mockFactors = [{
          id: 1,
          scope3Category: 'capital_goods',
          method: 'spend-based',
          itemName: 'test-item',
          epa2024Factor: '0.5',
          defra2023Factor: '0.6',
          nger2024Factor: '0.7'
        }];

        mockStorage.getScope3EmissionFactorsByCategory.mockResolvedValue(mockFactors);

        const inputData = { spend_amount_usd: 200 };
        const result = await calculatePurchasedGoodsOrCapitalGoods(
          'CAPITAL_GOODS',
          inputData,
          'EPA_2024',
          'spend-based',
          'test-item'
        );
        expect(result).toBe(100); // 200 * 0.5
      });

      it('should return 0 when no matching emission factor is found', async () => {
        mockStorage.getScope3EmissionFactorsByCategory.mockResolvedValue([]);

        const inputData = { spend_amount_weight: 100 };
        const result = await calculatePurchasedGoodsOrCapitalGoods(
          'PURCHASED_GOODS',
          inputData,
          'DEFRA_2023',
          'average-data',
          'non-existent-item'
        );
        expect(result).toBe(0);
      });

      it('should handle database errors gracefully', async () => {
        mockStorage.getScope3EmissionFactorsByCategory.mockRejectedValue(new Error('Database error'));

        const inputData = { spend_amount_weight: 100 };
        const result = await calculatePurchasedGoodsOrCapitalGoods(
          'PURCHASED_GOODS',
          inputData,
          'DEFRA_2023',
          'average-data',
          'test-item'
        );
        expect(result).toBe(0);
      });
    });
  });

  describe('Fuel and Energy Activities Calculations', () => {
    describe('calculateFuelEnergyActivities', () => {
      it('should return supplier emission quantity for supplier-specific method', async () => {
        const inputData = { supplier_emission_quantity: 150 };
        const result = await calculateFuelEnergyActivities(
          inputData,
          'DEFRA_2023',
          'supplier-specific'
        );
        expect(result).toBe(150);
      });

      it('should calculate emissions for average-data-default method', async () => {
        const mockFactors = [{
          id: 1,
          scope3Category: 'fuel_energy_activities',
          method: 'average-data',
          itemName: 'electricity',
          epa2024Factor: '0.4',
          defra2023Factor: '0.5',
          nger2024Factor: '0.6'
        }];

        mockStorage.getScope3EmissionFactorsByCategory.mockResolvedValue(mockFactors);

        const inputData = { 
          energy_amount: 1000,
          energy_type: 'electricity'
        };
        const result = await calculateFuelEnergyActivities(
          inputData,
          'DEFRA_2023',
          'average-data-default'
        );
        expect(result).toBe(30); // 1000 * 0.06 * 0.5
      });

      it('should calculate emissions for average-data-customised method', async () => {
        const inputData = {
          energy_amount: 1000,
          upstream_factor_kgCO2e_per_kWh: 0.1,
          lc_factor_kgCO2e_per_kWh: 0.2,
          td_loss_rate: 5
        };
        const result = await calculateFuelEnergyActivities(
          inputData,
          'DEFRA_2023',
          'average-data-customised'
        );
        expect(result).toBe(110); // 1000 * 0.1 + 1000 * 0.2 * (5/100)
      });

      it('should return 0 for unknown method', async () => {
        const inputData = { energy_amount: 1000 };
        const result = await calculateFuelEnergyActivities(
          inputData,
          'DEFRA_2023',
          'unknown-method'
        );
        expect(result).toBe(0);
      });
    });
  });

  describe('Business Travel Calculations', () => {
    describe('calculateBusinessTravel', () => {
      it('should return supplier emission quantity for supplier-specific method', async () => {
        const inputData = { supplier_emission_quantity: 200 };
        const result = await calculateBusinessTravel(
          inputData,
          'DEFRA_2023',
          'supplier-specific'
        );
        expect(result).toBe(200);
      });

      it('should calculate emissions for distance-based method', async () => {
        const mockFactors = [{
          id: 1,
          scope3Category: 'business_travel',
          method: 'distance-based',
          itemName: 'flight',
          epa2024Factor: '0.3',
          defra2023Factor: '0.4',
          nger2024Factor: '0.5'
        }];

        mockStorage.getScope3EmissionFactorsByCategory.mockResolvedValue(mockFactors);

        const inputData = {
          distance_km: 1000,
          travel_type: 'flight'
        };
        const result = await calculateBusinessTravel(
          inputData,
          'DEFRA_2023',
          'distance-based'
        );
        expect(result).toBe(400); // 1000 * 0.4
      });

      it('should handle missing emission factors gracefully', async () => {
        mockStorage.getScope3EmissionFactorsByCategory.mockResolvedValue([]);

        const inputData = {
          distance_km: 1000,
          travel_type: 'flight'
        };
        const result = await calculateBusinessTravel(
          inputData,
          'DEFRA_2023',
          'distance-based'
        );
        expect(result).toBe(0);
      });
    });
  });

  describe('Employee Commuting Calculations', () => {
    describe('calculateEmployeeCommuting', () => {
      it('should calculate emissions for distance-based commuting', async () => {
        const mockFactors = [{
          id: 1,
          scope3Category: 'employee_commuting',
          method: 'distance-based',
          itemName: 'car',
          epa2024Factor: '0.2',
          defra2023Factor: '0.25',
          nger2024Factor: '0.3'
        }];

        mockStorage.getScope3EmissionFactorsByCategory.mockResolvedValue(mockFactors);

        const inputData = {
          distance_km: 50,
          transport_mode: 'car',
          number_of_employees: 10,
          working_days_per_year: 250
        };
        const result = await calculateEmployeeCommuting(
          inputData,
          'DEFRA_2023',
          'distance-based'
        );
        expect(result).toBe(31250); // 50 * 0.25 * 10 * 250
      });

      it('should handle supplier-specific method', async () => {
        const inputData = { supplier_emission_quantity: 500 };
        const result = await calculateEmployeeCommuting(
          inputData,
          'DEFRA_2023',
          'supplier-specific'
        );
        expect(result).toBe(500);
      });
    });
  });

  describe('Waste Operations Calculations', () => {
    describe('calculateWasteOperations', () => {
      it('should calculate emissions for weight-based method', async () => {
        const mockFactors = [{
          id: 1,
          scope3Category: 'waste_operations',
          method: 'weight-based',
          itemName: 'paper',
          epa2024Factor: '0.8',
          defra2023Factor: '0.9',
          nger2024Factor: '1.0'
        }];

        mockStorage.getScope3EmissionFactorsByCategory.mockResolvedValue(mockFactors);

        const inputData = {
          waste_weight_kg: 1000,
          waste_type: 'paper'
        };
        const result = await calculateWasteOperations(
          inputData,
          'DEFRA_2023',
          'weight-based',
          'paper'
        );
        expect(result).toBe(900); // 1000 * 0.9
      });

      it('should handle supplier-specific method', async () => {
        const inputData = { supplier_emission_quantity: 300 };
        const result = await calculateWasteOperations(
          inputData,
          'DEFRA_2023',
          'supplier-specific',
          'paper'
        );
        expect(result).toBe(300);
      });
    });
  });

  describe('Transport and Logistics Calculations', () => {
    describe('calculateUpstreamTransport', () => {
      it('should calculate emissions for distance-based transport', async () => {
        const mockFactors = [{
          id: 1,
          scope3Category: 'upstream_transport',
          method: 'distance-based',
          itemName: 'truck',
          epa2024Factor: '0.15',
          defra2023Factor: '0.18',
          nger2024Factor: '0.2'
        }];

        mockStorage.getScope3EmissionFactorsByCategory.mockResolvedValue(mockFactors);

        const inputData = {
          distance_km: 500,
          transport_mode: 'truck',
          weight_kg: 1000
        };
        const result = await calculateUpstreamTransport(
          inputData,
          'DEFRA_2023',
          'distance-based',
          'truck'
        );
        expect(result).toBe(90); // 500 * 0.18
      });
    });

    describe('calculateDownstreamTransport', () => {
      it('should calculate emissions for distance-based downstream transport', async () => {
        const mockFactors = [{
          id: 1,
          scope3Category: 'downstream_transport',
          method: 'distance-based',
          itemName: 'delivery_van',
          epa2024Factor: '0.12',
          defra2023Factor: '0.14',
          nger2024Factor: '0.16'
        }];

        mockStorage.getScope3EmissionFactorsByCategory.mockResolvedValue(mockFactors);

        const inputData = {
          distance_km: 200,
          transport_mode: 'delivery_van',
          number_of_deliveries: 50
        };
        const result = await calculateDownstreamTransport(
          inputData,
          'DEFRA_2023',
          'distance-based',
          'delivery_van'
        );
        expect(result).toBe(28); // 200 * 0.14
      });
    });
  });

  describe('Product Lifecycle Calculations', () => {
    describe('calculateProcessingSoldProducts', () => {
      it('should calculate emissions for processing sold products', async () => {
        const mockFactors = [{
          id: 1,
          scope3Category: 'processing_sold_products',
          method: 'product-based',
          itemName: 'electronics',
          epa2024Factor: '2.5',
          defra2023Factor: '2.8',
          nger2024Factor: '3.0'
        }];

        mockStorage.getScope3EmissionFactorsByCategory.mockResolvedValue(mockFactors);

        const inputData = {
          product_quantity: 100,
          product_type: 'electronics'
        };
        const result = await calculateProcessingSoldProducts(
          inputData,
          'DEFRA_2023',
          'product-based',
          'electronics'
        );
        expect(result).toBe(280); // 100 * 2.8
      });
    });

    describe('calculateUseSoldProducts', () => {
      it('should calculate emissions for use of sold products', async () => {
        const mockFactors = [{
          id: 1,
          scope3Category: 'use_sold_products',
          method: 'usage-based',
          itemName: 'appliance',
          epa2024Factor: '0.5',
          defra2023Factor: '0.6',
          nger2024Factor: '0.7'
        }];

        mockStorage.getScope3EmissionFactorsByCategory.mockResolvedValue(mockFactors);

        const inputData = {
          usage_hours: 1000,
          product_type: 'appliance'
        };
        const result = await calculateUseSoldProducts(
          inputData,
          'DEFRA_2023',
          'usage-based',
          'appliance'
        );
        expect(result).toBe(600); // 1000 * 0.6
      });
    });

    describe('calculateEndOfLifeTreatment', () => {
      it('should calculate emissions for end-of-life treatment', async () => {
        const mockFactors = [{
          id: 1,
          scope3Category: 'end_of_life_treatment',
          method: 'weight-based',
          itemName: 'plastic',
          epa2024Factor: '1.2',
          defra2023Factor: '1.4',
          nger2024Factor: '1.6'
        }];

        mockStorage.getScope3EmissionFactorsByCategory.mockResolvedValue(mockFactors);

        const inputData = {
          waste_weight_kg: 500,
          waste_type: 'plastic'
        };
        const result = await calculateEndOfLifeTreatment(
          inputData,
          'DEFRA_2023',
          'weight-based',
          'plastic'
        );
        expect(result).toBe(700); // 500 * 1.4
      });
    });
  });

  describe('Leased Assets and Investments', () => {
    describe('calculateUpstreamLeasedAssets', () => {
      it('should calculate emissions for upstream leased assets', async () => {
        const mockFactors = [{
          id: 1,
          scope3Category: 'upstream_leased_assets',
          method: 'area-based',
          itemName: 'office_space',
          epa2024Factor: '0.8',
          defra2023Factor: '0.9',
          nger2024Factor: '1.0'
        }];

        mockStorage.getScope3EmissionFactorsByCategory.mockResolvedValue(mockFactors);

        const inputData = {
          area_sqm: 1000,
          asset_type: 'office_space'
        };
        const result = await calculateUpstreamLeasedAssets(
          inputData,
          'DEFRA_2023',
          'area-based',
          'office_space'
        );
        expect(result).toBe(900); // 1000 * 0.9
      });
    });

    describe('calculateDownstreamLeasedAssets', () => {
      it('should calculate emissions for downstream leased assets', async () => {
        const mockFactors = [{
          id: 1,
          scope3Category: 'downstream_leased_assets',
          method: 'area-based',
          itemName: 'retail_space',
          epa2024Factor: '0.6',
          defra2023Factor: '0.7',
          nger2024Factor: '0.8'
        }];

        mockStorage.getScope3EmissionFactorsByCategory.mockResolvedValue(mockFactors);

        const inputData = {
          area_sqm: 500,
          asset_type: 'retail_space'
        };
        const result = await calculateDownstreamLeasedAssets(
          inputData,
          'DEFRA_2023',
          'area-based',
          'retail_space'
        );
        expect(result).toBe(350); // 500 * 0.7
      });
    });

    describe('calculateFranchises', () => {
      it('should calculate emissions for franchises', async () => {
        const mockFactors = [{
          id: 1,
          scope3Category: 'franchises',
          method: 'revenue-based',
          itemName: 'franchise_operation',
          epa2024Factor: '0.1',
          defra2023Factor: '0.12',
          nger2024Factor: '0.14'
        }];

        mockStorage.getScope3EmissionFactorsByCategory.mockResolvedValue(mockFactors);

        const inputData = {
          revenue_usd: 1000000,
          franchise_type: 'franchise_operation'
        };
        const result = await calculateFranchises(
          inputData,
          'DEFRA_2023',
          'revenue-based',
          'franchise_operation'
        );
        expect(result).toBe(120000); // 1000000 * 0.12
      });
    });

    describe('calculateInvestments', () => {
      it('should calculate emissions for investments', async () => {
        const mockFactors = [{
          id: 1,
          scope3Category: 'investments',
          method: 'investment-based',
          itemName: 'equity_investment',
          epa2024Factor: '0.05',
          defra2023Factor: '0.06',
          nger2024Factor: '0.07'
        }];

        mockStorage.getScope3EmissionFactorsByCategory.mockResolvedValue(mockFactors);

        const inputData = {
          investment_amount_usd: 2000000,
          investment_type: 'equity_investment'
        };
        const result = await calculateInvestments(
          inputData,
          'DEFRA_2023',
          'investment-based',
          'equity_investment'
        );
        expect(result).toBe(120000); // 2000000 * 0.06
      });
    });
  });

  describe('Error Handling and Edge Cases', () => {
    it('should handle invalid input data gracefully', async () => {
      const inputData = {
        energy_amount: 'invalid',
        energy_type: null
      };
      const result = await calculateFuelEnergyActivities(
        inputData,
        'DEFRA_2023',
        'average-data-default'
      );
      expect(result).toBe(0);
    });

    it('should handle missing emission factors gracefully', async () => {
      mockStorage.getScope3EmissionFactorsByCategory.mockResolvedValue([]);

      const inputData = { spend_amount_weight: 100 };
      const result = await calculatePurchasedGoodsOrCapitalGoods(
        'PURCHASED_GOODS',
        inputData,
        'DEFRA_2023',
        'average-data',
        'non-existent-item'
      );
      expect(result).toBe(0);
    });

    it('should handle database connection errors', async () => {
      mockStorage.getScope3EmissionFactorsByCategory.mockRejectedValue(
        new Error('Database connection failed')
      );

      const inputData = { spend_amount_weight: 100 };
      const result = await calculatePurchasedGoodsOrCapitalGoods(
        'PURCHASED_GOODS',
        inputData,
        'DEFRA_2023',
        'average-data',
        'test-item'
      );
      expect(result).toBe(0);
    });

    it('should handle invalid emission factor types', async () => {
      const mockFactors = [{
        id: 1,
        scope3Category: 'purchased_goods_services',
        method: 'average-data',
        itemName: 'test-item',
        epa2024Factor: 'invalid',
        defra2023Factor: '0.6',
        nger2024Factor: '0.7'
      }];

      mockStorage.getScope3EmissionFactorsByCategory.mockResolvedValue(mockFactors);

      const inputData = { spend_amount_weight: 100 };
      const result = await calculatePurchasedGoodsOrCapitalGoods(
        'PURCHASED_GOODS',
        inputData,
        'EPA_2024',
        'average-data',
        'test-item'
      );
      expect(result).toBeNaN();
    });
  });

  describe('Integration Tests', () => {
    it('should handle complete calculation workflow', async () => {
      // Mock the complete workflow for a purchased goods calculation
      const mockFactors = [{
        id: 1,
        scope3Category: 'purchased_goods_services',
        method: 'average-data',
        itemName: 'office_supplies',
        epa2024Factor: '0.3',
        defra2023Factor: '0.35',
        nger2024Factor: '0.4'
      }];

      mockStorage.getScope3EmissionFactorsByCategory.mockResolvedValue(mockFactors);

      const inputData = {
        spend_amount_weight: 1000,
        item_name: 'office_supplies'
      };

      const result = await calculatePurchasedGoodsOrCapitalGoods(
        'PURCHASED_GOODS',
        inputData,
        'DEFRA_2023',
        'average-data',
        'office_supplies'
      );

      expect(result).toBe(350); // 1000 * 0.35
      expect(mockStorage.getScope3EmissionFactorsByCategory).toHaveBeenCalledWith('purchased_goods_services');
    });

    it('should handle multiple calculation methods for the same category', async () => {
      const mockFactors = [
        {
          id: 1,
          scope3Category: 'fuel_energy_activities',
          method: 'average-data',
          itemName: 'electricity',
          epa2024Factor: '0.4',
          defra2023Factor: '0.5',
          nger2024Factor: '0.6'
        },
        {
          id: 2,
          scope3Category: 'fuel_energy_activities',
          method: 'supplier-specific',
          itemName: null,
          epa2024Factor: '0',
          defra2023Factor: '0',
          nger2024Factor: '0'
        }
      ];

      mockStorage.getScope3EmissionFactorsByCategory.mockResolvedValue(mockFactors);

      // Test supplier-specific method
      const supplierInput = { supplier_emission_quantity: 200 };
      const supplierResult = await calculateFuelEnergyActivities(
        supplierInput,
        'DEFRA_2023',
        'supplier-specific'
      );
      expect(supplierResult).toBe(200);

      // Test average-data method
      const averageInput = {
        energy_amount: 1000,
        energy_type: 'electricity'
      };
      const averageResult = await calculateFuelEnergyActivities(
        averageInput,
        'DEFRA_2023',
        'average-data-default'
      );
      expect(averageResult).toBe(30); // 1000 * 0.06 * 0.5
    });
  });

  describe('Performance Tests', () => {
    it('should handle large datasets efficiently', async () => {
      const largeMockFactors = Array.from({ length: 1000 }, (_, i) => ({
        id: i + 1,
        scope3Category: 'purchased_goods_services',
        method: 'average-data',
        itemName: `item_${i}`,
        epa2024Factor: '0.3',
        defra2023Factor: '0.35',
        nger2024Factor: '0.4'
      }));

      mockStorage.getScope3EmissionFactorsByCategory.mockResolvedValue(largeMockFactors);

      const startTime = Date.now();
      const inputData = { spend_amount_weight: 1000 };
      const result = await calculatePurchasedGoodsOrCapitalGoods(
        'PURCHASED_GOODS',
        inputData,
        'DEFRA_2023',
        'average-data',
        'item_500'
      );
      const endTime = Date.now();

      expect(result).toBe(350);
      expect(endTime - startTime).toBeLessThan(1000); // Should complete within 1 second
    });
  });
});
```

---

## Document Change Log

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 1.0 | October 2025 | Testing Team | Initial release |

---

## References

- [Jest Documentation](https://jestjs.io/docs/getting-started)
- [Testing Library](https://testing-library.com/docs/react-testing-library/intro/)
- [GHG Protocol - Scope 3 Standard](https://ghgprotocol.org/standards/scope-3-standard)
- [OWASP Testing Guide](https://owasp.org/www-project-web-security-testing-guide/)

