# User Acceptance Testing (UAT) Documentation

## Document Overview

**Version:** 1.0  
**Last Updated:** October 2025  
**Testing Type:** User Acceptance Testing (UAT)  
**Purpose:** Validate core platform features meet user story acceptance criteria

---

## 1. Introduction

### 1.1 Document Purpose

This UAT document validates that the EkoEarn platform's core functionalities satisfy their defined acceptance criteria. Testing focuses on four critical feature areas: **User Authentication**, **Challenge Creation**, **Carbon Emission Calculator**, and **Dashboard Visualization**.

### 1.2 Testing Scope

This document covers **8 key user acceptance test cases** across the following user stories:

| User Story | Feature Area | Priority |
|------------|--------------|----------|
| US1 | Secure User Login | High |
| US2 | Role-Based Dashboard Access | High |
| US4 | Challenge Creation | High |
| US6 | Compliance Framework Selection | High |
| US7 | Scope 3 Emissions Calculation | High |
| US9 | Challenge Impact Tracking | High |
| US10 | Sustainable Actions Dashboard | Medium |
| US11 | Carbon Credit & ESG Insights | Medium |

### 1.3 Out of Scope

- Performance and load testing
- Security penetration testing
- API testing

---

## 2. Test Environment

### 2.1 Environment Configuration

| Component | Details |
|-----------|---------|
| **Application URL** | https://capstone-ekoearn-comp90082.replit.app/ |
| **Browser** | Chrome 120+, Firefox 121+, Safari 17+ |
| **Screen Resolution** | 1920x1080 (Desktop testing) |
| **Test Data** | Pre-loaded in staging environment |

### 2.2 Test User Accounts

| Role | Email | Purpose |
|------|-------|---------|
| Corporate ESG Director | esg.director@test.corp | Primary test user |
| Government Officer | gov.officer@test.gov | Role-based testing |
| Education Admin | edu.admin@test.edu | Role-based testing |
| Admin | admin@test.com | Administrative testing |

### 2.3 Test Data Files

- `participants_sample.csv` - 50 participant records (find in the Appendix)
- `emission_test_data.csv` - Sample Scope 3 calculation data (find in the Appendix)
- Historical challenge data (Q3-Q4 2024)

---

## 3. User Acceptance Test Cases

## Test Case 1: Secure Password Login

**User Story:** US1 - Secure User Login  
**Feature Area:** Login  
**Priority:** High

### Acceptance Criteria Being Validated

- ✓ System supports password login with complexity requirements (8+ characters, letters/numbers/symbols)
- ✓ Failed login attempts (≥5) trigger account lockout with email alert
- ✓ Login page includes "forgot password" flow

### Test Scenario

Validate that users can securely log in with password authentication and that security features function correctly.

### Preconditions

- User account exists: `esg.director@test.corp`
- Password meets complexity requirements: `SecurePass123!`
- User is on login page: `https://staging.ekoearn.com/login`

### Test Steps

| Step | Action | Expected Result |
|------|--------|-----------------|
| 1 | Navigate to login page | Login form displays with Email and Password fields |
| 2 | Enter email: `esg.director@test.corp` | Email is accepted |
| 3 | Enter password: `SecurePass123!` | Password field shows masked characters |
| 4 | Click "Login" button | User is redirected to dashboard within 2 seconds |
| 5 | Verify dashboard displays user name | Welcome message shows "Welcome, [User Name]" |
| 6 | Verify role-appropriate content | Dashboard shows ESG-specific metrics and features |

### Validation Checklist

- [ ] Login successful with valid credentials
- [ ] Dashboard loads and displays appropriate content
- [ ] Session is established (user remains logged in)
- [ ] No console errors or warnings

### Test Data

```
Email: esg.director@test.corp
Password: SecurePass123!
Expected Role: Corporate ESG Director
Expected Dashboard: ESG metrics, ROI dashboard, carbon tracking
```

---

## Test Case 2: Account Lockout After Failed Login Attempts

**User Story:** US1 - Secure User Login  
**Feature Area:** Login Security  
**Priority:** High

### Acceptance Criteria Being Validated

- ✓ Failed login attempts (≥5) trigger account lockout (30-minute cooldown)
- ✓ Email alert sent to user upon lockout

### Test Scenario

Validate that security measures prevent brute force attacks through account lockout mechanism.

### Preconditions

- Test user account: `test.lockout@test.com`
- Account is active and not currently locked
- Access to test email inbox

### Test Steps

| Step | Action | Expected Result |
|------|--------|-----------------|
| 1 | Enter correct email: `test.lockout@test.com` | Email accepted |
| 2 | Enter incorrect password: `WrongPass1` | Error message: "Invalid email or password" |
| 3 | Repeat incorrect password 4 more times (total 5 attempts) | After 5th attempt, account locks |
| 4 | Observe error message | "Account locked due to multiple failed attempts. Try again in 30 minutes or reset password." |
| 5 | Check email inbox | Lockout alert email received within 2 minutes |
| 6 | Verify email content | Email contains: lockout notification, timestamp, reset password link |
| 7 | Attempt login with CORRECT password | Login fails with lockout message |
| 8 | Wait 30 minutes OR admin unlocks account | - |
| 9 | Attempt login with correct password | Login succeeds, account is unlocked |

### Validation Checklist

- [ ] Account locks after exactly 5 failed attempts
- [ ] Lockout message clearly displayed
- [ ] Email alert sent and received
- [ ] Cannot login during lockout period even with correct password
- [ ] Account unlocks after 30 minutes
- [ ] All attempts logged in audit trail

### Test Data

```
Test Email: test.lockout@test.com
Correct Password: TestPass123!
Incorrect Password: WrongPass1 (used 5 times)
Lockout Duration: 30 minutes
```

---

## Test Case 3: Role-Based Dashboard Access

**User Story:** US2 - User Identity Identification & Role Assignment  
**Feature Area:** Login / Dashboard  
**Priority:** High

### Acceptance Criteria Being Validated

- ✓ System pulls institution type + role from database and loads corresponding permissions
- ✓ User can view assigned role/institution in Account Settings (non-editable)
- ✓ Dashboard content is tailored to user's role and sector

### Test Scenario

Validate that different user roles see appropriate dashboard content based on their assigned role and institution type.

### Preconditions

- Three test accounts with different roles are available
- Each account is logged out initially

### Test Steps

| Step | User Role | Email | Expected Dashboard Content |
|------|-----------|-------|----------------------------|
| 1 | Corporate ESG Director | `esg.director@test.corp` | - Sustainability ROI metrics<br>- ESG performance indicators<br>- Carbon credit tracking<br>- Financial impact analysis |
| 2 | Government Officer | `gov.officer@test.gov` | - Community program progress<br>- Policy-tied carbon trends<br>- Public sector indicators<br>- Compliance reporting |
| 3 | Education Admin | `edu.admin@test.edu` | - Campus sustainability metrics<br>- Student engagement<br>- Educational programs<br>- Research initiatives |

### Detailed Validation Steps (for each user)

| Step | Action | Expected Result |
|------|--------|-----------------|
| 1 | Login with user credentials | Successful login |
| 2 | Observe dashboard layout | Role-specific widgets and metrics displayed |
| 3 | Navigate to "Account Settings" | Settings page opens |
| 4 | Locate "Role" and "Institution" fields | Both fields visible and populated |
| 5 | Attempt to edit role field | Field is read-only (cannot edit) |
| 6 | Verify "Contact Admin" message | Tooltip or note: "Contact administrator to change role" |
| 7 | Return to dashboard | Navigate back successfully |
| 8 | Verify no unauthorized features | Other role-specific features are hidden |

### Validation Checklist

- [ ] Each role sees distinct dashboard content
- [ ] Role and institution displayed in Account Settings
- [ ] Role/institution fields are non-editable by user
- [ ] No cross-role content visibility
- [ ] Navigation menu appropriate for role
- [ ] All dashboard widgets load without errors

### Test Data

```
Corporate ESG Director:
  Email: esg.director@test.corp
  Expected Institution: Test Corporation
  Expected Role: Corporate ESG Director
  
Government Officer:
  Email: gov.officer@test.gov
  Expected Institution: Test Government Agency
  Expected Role: Government Policy Officer
  
Education Admin:
  Email: edu.admin@test.edu
  Expected Institution: Test University
  Expected Role: Education Administrator
```

---

## Test Case 4: Create Sustainability Challenge

**User Story:** US4 - Sustainability Challenge Creation  
**Feature Area:** Challenge Management  
**Priority:** High

### Acceptance Criteria Being Validated

- ✓ Challenge has name, description, start/end date, and reward value
- ✓ Saved challenges sync to app in <10 seconds
- ✓ User can edit/delete challenges

### Test Scenario

Validate that users can create, edit, and delete sustainability challenges with all required fields.

### Preconditions

- User is logged in as: `esg.director@test.corp`
- User has challenge creation permissions
- User is on the dashboard

### Test Steps

| Step | Action | Expected Result |
|------|--------|-----------------|
| 1 | Navigate to "Challenges" section | Challenges page displays |
| 2 | Click "Create New Challenge" button | Challenge creation form opens |
| 3 | Enter challenge name: "Reduce Plastic Waste Q1 2025" | Name field accepts input |
| 4 | Enter description: "Eliminate single-use plastics for 30 days" | Description accepts input (max 500 chars) |
| 5 | Select challenge type: "Waste Reduction" | Dropdown selection works |
| 6 | Select start date: [Today + 7 days] | Date picker allows future date selection |
| 7 | Select end date: [Start date + 30 days] | End date must be after start date |
| 8 | Enter reward points: 100 | Numeric field accepts positive integer |
| 9 | Set target value: 50 items | Optional field accepts input |
| 10 | Click "Save Challenge" button | Success message: "Challenge created successfully" |
| 11 | Note timestamp of save | Record time for sync verification |
| 12 | Verify challenge appears in list | New challenge visible in challenges dashboard |
| 13 | Open mobile app or refresh within 10 seconds | Challenge appears in mobile app |
| 14 | Click "Edit" on created challenge | Edit form opens with pre-populated data |
| 15 | Change reward points to: 150 | Update is accepted |
| 16 | Click "Save Changes" | Success message: "Challenge updated successfully" |
| 17 | Verify changes reflected | Updated reward points displayed |
| 18 | Click "Delete" on challenge | Confirmation dialog appears |
| 19 | Confirm deletion | Challenge removed from list |

### Validation Checklist

- [ ] All required fields present and functional
- [ ] Form validation prevents invalid data (e.g., end before start)
- [ ] Challenge saves successfully
- [ ] Challenge syncs to app within 10 seconds
- [ ] Challenge appears in challenges list
- [ ] Edit functionality works correctly
- [ ] Delete functionality works with confirmation
- [ ] All actions logged in change history

### Test Data

```
Challenge Details:
  Name: "Reduce Plastic Waste Q1 2025"
  Description: "Eliminate single-use plastics for 30 days"
  Type: Waste Reduction
  Start Date: [Current Date + 7 days]
  End Date: [Start Date + 30 days]
  Reward Points: 100
  Target Metric: "Plastic items avoided"
  Target Value: 50
  
Updated Data:
  Reward Points: 150
```

---

## Test Case 5: Switch Compliance Framework for Emissions Calculation

**User Story:** US6 - Switch Compliance Frameworks for Calculation  
**Feature Area:** Carbon Calculator  
**Priority:** High

### Acceptance Criteria Being Validated

- ✓ User can select emission factor set (EPA/DEFRA/NGER)
- ✓ System applies correct formulas automatically
- ✓ Framework change doesn't require data re-entry

### Test Scenario

Validate that users can switch between emission factor frameworks and that calculations update automatically without data loss.

### Preconditions

- User is logged in as: `esg.director@test.corp`
- User is on Scope 3 emissions calculation page
- No previous calculation data entered

### Test Steps

| Step | Action | Expected Result |
|------|--------|-----------------|
| 1 | Navigate to "Scope 3 Calculator" | Calculator page displays |
| 2 | Locate "Compliance Framework" selector | Dropdown visible at top of page |
| 3 | Verify available options | EPA 2024, DEFRA 2023, NGER 2024 available |
| 4 | Select "EPA 2024" | Framework selected, visual indicator shown |
| 5 | Navigate to "Category 6: Business Travel" | Category form opens |
| 6 | Enter test data:<br>- Flight type: International<br>- Distance: 10,000 km<br>- Class: Economy | Data accepted |
| 7 | Click "Calculate" | Emissions calculated (e.g., 1,170 kg CO2e) |
| 8 | Note the calculated value | Record: EPA result |
| 9 | Switch framework to "DEFRA 2023" | Framework changes |
| 10 | Verify entered data still present | Distance and flight details unchanged |
| 11 | Observe automatic recalculation | New emissions value displayed (e.g., 1,234 kg CO2e) |
| 12 | Note the new calculated value | Record: DEFRA result |
| 13 | Switch framework to "NGER 2024" | Framework changes |
| 14 | Verify entered data STILL present | All input data preserved |
| 15 | Observe automatic recalculation | Third emissions value displayed (e.g., 1,187 kg CO2e) |
| 16 | Compare three results | All three calculations produce different values |
| 17 | Switch back to "EPA 2024" | Framework changes back |
| 18 | Verify original EPA result restored | Matches initial calculation |

### Validation Checklist

- [ ] All three frameworks available in selector
- [ ] Framework selection is clear and responsive
- [ ] Data persists when switching frameworks
- [ ] Calculations update automatically on framework change
- [ ] Different frameworks produce different emission values
- [ ] Can freely switch between frameworks
- [ ] No data loss during framework changes
- [ ] Framework used is clearly indicated in results

### Test Data

```
Test Calculation:
  Category: Business Travel (Category 6)
  Activity: International Flight
  Distance: 10,000 km
  Class: Economy
  
Expected Behavior:
  - EPA 2024: ~1,170 kg CO2e
  - DEFRA 2023: ~1,234 kg CO2e
  - NGER 2024: ~1,187 kg CO2e
  (Actual values will differ based on current emission factors)
  
Key Validation:
  - All three produce DIFFERENT values
  - Input data preserved across switches
```


---

## Test Case 6: Perform Scope 3 Emissions Calculation

**User Story:** US7 - Perform Scope 3 Emissions Calculation  
**Feature Area:** Carbon Calculator  
**Priority:** High

### Acceptance Criteria Being Validated

- ✓ Input form for 15 Scope 3 categories with appropriate metrics
- ✓ Auto-retrieves correct emission factors from database
- ✓ Validates data, calculates emissions, displays results in dashboard

### Test Scenario

Validate that users can input emission data for multiple Scope 3 categories and receive accurate calculations.

### Preconditions

- User is logged in as: `esg.director@test.corp`
- DEFRA 2023 framework is selected
- User is on Scope 3 Calculator page

### Test Steps

| Step | Category | Input Data | Expected Output |
|------|----------|------------|-----------------|
| 1 | **Category 1: Purchased Goods** | - Method: Average-data<br>- Spend: $50,000<br>- Item: Office Supplies | - Emissions calculated<br>- Factor auto-retrieved<br>- Result displayed in kg CO2e |
| 2 | **Category 4: Upstream Transport** | - Mode: Road Truck<br>- Distance: 500 km<br>- Weight: 1,000 kg | - Emissions calculated<br>- Transport-specific factors applied<br>- Result displayed |
| 3 | **Category 6: Business Travel** | - Type: Air Travel<br>- Distance: 5,000 km<br>- Class: Economy | - Flight emissions calculated<br>- Aviation factors applied<br>- Result displayed |

### Detailed Validation Steps

| Step | Action | Expected Result |
|------|--------|-----------------|
| 1 | Select "Category 1: Purchased Goods" | Form opens with relevant fields |
| 2 | Choose method: "Average-data" | Method-specific fields appear |
| 3 | Enter spend amount: $50,000 | Numeric input accepted |
| 4 | Select item type: "Office Supplies" | Dropdown selection works |
| 5 | Click "Calculate" | Calculation processes |
| 6 | Verify emission factor auto-retrieved | Factor displayed (e.g., 0.35 kg CO2e/$) |
| 7 | Verify calculation result | Result = Spend × Factor (e.g., 17,500 kg CO2e) |
| 8 | Check result display | Shows value with unit (kg CO2e or tonnes) |
| 9 | Repeat steps 1-8 for Categories 4 and 6 | All calculations successful |
| 10 | Navigate to dashboard or summary view | All three categories displayed |
| 11 | Verify total Scope 3 emissions | Sum of all categories shown |
| 12 | Check calculation breakdown | Pie chart or table shows distribution |
| 13 | Verify data quality indicators | Indicates calculation method and confidence |
| 14 | Click "Save Calculation" | Option to save exists |
| 15 | Save with name: "Q4 2024 Test Calculation" | Calculation saved successfully |

### Validation Checklist

- [ ] All 15 Scope 3 categories accessible
- [ ] Category-specific input forms display correctly
- [ ] Emission factors auto-retrieve from database
- [ ] Calculations are mathematically correct
- [ ] Results display with proper units
- [ ] Multiple categories can be calculated in one session
- [ ] Total Scope 3 emissions calculated correctly
- [ ] Visual breakdown of emissions by category shown
- [ ] Can save calculations for future reference
- [ ] No calculation errors or system crashes

### Test Data

```
Category 1 - Purchased Goods:
  Method: Average-data
  Spend Amount: $50,000
  Item Type: Office Supplies
  Expected Factor: ~0.35 kg CO2e/$ (DEFRA 2023)
  Expected Result: ~17,500 kg CO2e

Category 4 - Upstream Transport:
  Transport Mode: Road Truck
  Distance: 500 km
  Weight: 1,000 kg
  Expected Factor: ~0.10 kg CO2e/tonne-km
  Expected Result: ~50 kg CO2e

Category 6 - Business Travel:
  Travel Type: Air Travel - Domestic
  Distance: 5,000 km
  Class: Economy
  Expected Factor: ~0.15 kg CO2e/km
  Expected Result: ~750 kg CO2e

Total Expected Emissions: ~18,300 kg CO2e (18.3 tonnes)
```

---

## Test Case 7: View Challenge Impact Tracking Dashboard

**User Story:** US9 - Sustainability Challenges Overview & Impact Tracking  
**Feature Area:** Data Visualization  
**Priority:** High

### Acceptance Criteria Being Validated

- ✓ Dashboard displays key metrics: participation count, completion rate, total CO2e impact
- ✓ Metrics update in real-time as users complete challenges
- ✓ Time filter for comparisons (month-over-month, quarter-over-quarter)

### Test Scenario

Validate that the challenges overview dashboard displays accurate metrics and supports time-based filtering for comparative analysis.

### Preconditions

- User is logged in as: `esg.director@test.corp`
- At least 3 challenges exist with participation data
- Historical data available for Q3 and Q4 2024
- User navigates to "Challenges Overview" dashboard

### Test Steps

| Step | Action | Expected Result |
|------|--------|-----------------|
| 1 | Navigate to "Challenges Overview" page | Dashboard loads within 3 seconds |
| 2 | Locate key metrics section | Four key metrics displayed prominently |
| 3 | Verify "Total Active Challenges" metric | Shows count (e.g., "5 Active Challenges") |
| 4 | Verify "Total Participants" metric | Shows sum across all challenges (e.g., "847 Participants") |
| 5 | Verify "Overall Completion Rate" metric | Shows percentage (e.g., "68% Completion Rate") with progress bar |
| 6 | Verify "Total CO2e Impact" metric | Shows environmental impact (e.g., "1,234 kg CO2e Saved") |
| 7 | Check for trend indicators | Each metric shows ↑↓ arrow and % change |
| 8 | Locate time filter control | Dropdown or date selector visible |
| 9 | Select "Last Month" from time filter | Metrics update to show last month's data |
| 10 | Note comparison indicator | Shows "vs. Previous Month" with % change |
| 11 | Switch to "This Quarter" | Metrics recalculate for current quarter |
| 12 | Verify comparison updates | Shows "vs. Last Quarter" comparison |
| 13 | Select "Custom Date Range" | Date picker opens |
| 14 | Set range: Q3 2024 (Jul 1 - Sep 30) | Custom range accepted |
| 15 | Apply filter | Metrics update to show Q3 2024 data only |
| 16 | Scroll down to view individual challenges | List or grid of challenges displayed |
| 17 | Verify each challenge shows | - Name<br>- Participation count<br>- Completion rate<br>- CO2e impact<br>- Status |
| 18 | Click on specific challenge | Detailed view opens |
| 19 | Review detailed metrics | - Enrollment timeline<br>- Activity breakdown<br>- Participant list (if permissions)<br>- Impact calculation details |

### Validation Checklist

- [ ] All four key metrics display correctly
- [ ] Metrics show actual calculated values (not placeholders)
- [ ] Trend indicators (arrows) reflect accurate comparisons
- [ ] Time filter options are comprehensive
- [ ] Metrics update when time filter changes
- [ ] Comparison periods are clearly labeled
- [ ] Individual challenge cards/rows display complete information
- [ ] Detailed challenge view provides additional insights
- [ ] Visual elements (charts, progress bars) render correctly
- [ ] Dashboard is responsive and performs well

### Test Data

```
Expected Key Metrics (example):
  Total Active Challenges: 5
  Total Participants: 847
  Overall Completion Rate: 68%
  Total CO2e Impact: 1,234 kg CO2e Saved
  
Time Filter Options:
  - Today
  - This Week
  - This Month
  - Last Month
  - This Quarter
  - Last Quarter
  - Custom Date Range
  
Sample Challenges:
  1. "Reduce Plastic Waste" - 245 participants, 72% completion
  2. "Bike to Work" - 189 participants, 65% completion
  3. "Energy Conservation" - 413 participants, 68% completion
```
---

## Test Case 8: View Sustainable Actions & Carbon Impact Dashboard

**User Story:** US10 - Sustainable Actions Tracking & Impact Analysis + US11 - Carbon Credit & ESG Reporting Insights  
**Feature Area:** Data Visualization  
**Priority:** Medium

### Acceptance Criteria Being Validated

**From US10:**
- ✓ Displays key metrics: total actions, carbon impact, action categories, verification rate
- ✓ Visual breakdown of actions by category (doughnut chart)
- ✓ Shows top-performing actions with quantitative contributions
- ✓ Data aligns with time filter and updates dynamically

**From US11:**
- ✓ Displays total carbon reduction with period-over-period trend
- ✓ Shows environmental equivalence (trees planted, car miles avoided, kWh saved)
- ✓ Presents carbon reduction trend line graph

### Test Scenario

Validate that analytics dashboards display comprehensive sustainability metrics with visual representations and support time-based filtering.

### Preconditions

- User is logged in as: `esg.director@test.corp`
- Historical sustainability data exists for at least 6 months
- User navigates to "Sustainability Analytics" or "ESG Dashboard"

### Test Steps

| Step | Action | Expected Result |
|------|--------|-----------------|
| **Sustainable Actions Dashboard (US10)** | | |
| 1 | Navigate to "Sustainable Actions" dashboard | Dashboard loads successfully |
| 2 | Locate key metrics section | Four metrics displayed:<br>- Total actions completed<br>- Total carbon impact<br>- Number of action categories<br>- Verification rate |
| 3 | Verify metrics show trends | Each metric shows quarter-over-quarter comparison (e.g., "+12% vs. last quarter") |
| 4 | Locate "Actions by Category" chart | Doughnut/pie chart visible |
| 5 | Verify chart shows categories | Categories like:<br>- Transportation (35%)<br>- Energy (25%)<br>- Waste (20%)<br>- Water (15%)<br>- Other (5%) |
| 6 | Check chart interactivity | Hover shows exact values, click filters view |
| 7 | Locate "Top Performing Actions" list | Table or card list displayed |
| 8 | Verify top actions shown | Each action shows:<br>- Action name (e.g., "Public Transit Use")<br>- Number of completions<br>- Carbon impact (kg CO2e)<br>- Percentage of total impact |
| 9 | Apply time filter: "Last Quarter" | All metrics and charts update |
| 10 | Verify data consistency | Chart percentages match metric values |
| **Carbon Credit & ESG Dashboard (US11)** | | |
| 11 | Navigate to "Carbon & ESG Insights" | Dashboard loads |
| 12 | Verify "Total Carbon Reduction" metric | Shows cumulative reduction (e.g., "2,450 tonnes CO2e") with trend |
| 13 | Locate "Environmental Equivalence" section | Three equivalence metrics shown |
| 14 | Verify equivalence calculations | - Trees planted equivalent (e.g., "540 trees")<br>- Car miles avoided (e.g., "1.2M miles")<br>- kWh energy saved (e.g., "850,000 kWh") |
| 15 | Locate "Carbon Reduction Trend" graph | Line graph visible showing monthly trends |
| 16 | Verify trend graph spans 12 months | X-axis shows months, Y-axis shows CO2e |
| 17 | Check graph interactivity | Hover shows exact values for each month |
| 18 | Locate "GHG Protocol Alignment" chart | Bar chart comparing Scope 1, 2, 3 emissions |
| 19 | Verify chart shows year-over-year comparison | Current year vs. previous year bars |
| 20 | Apply time filter: "This Year" | All visualizations update to current year data |
| 21 | Verify all charts maintain visual consistency | Colors, fonts, styling match design guidelines |

### Validation Checklist

**Sustainable Actions Dashboard:**
- [ ] All key metrics display with correct values
- [ ] Quarter-over-quarter trends show accurate comparisons
- [ ] Doughnut chart renders correctly with all categories
- [ ] Chart percentages sum to 100%
- [ ] Top performing actions list shows at least 5 actions
- [ ] Actions sorted by impact (highest to lowest)
- [ ] Time filter updates all dashboard elements
- [ ] Data remains consistent across visualizations

**Carbon & ESG Dashboard:**
- [ ] Total carbon reduction metric displays with trend
- [ ] Environmental equivalence calculations are reasonable
- [ ] Conversion factors are accurate (trees, miles, kWh)
- [ ] Trend line graph shows 12 months of data
- [ ] Graph clearly indicates increasing/decreasing trends
- [ ] GHG Protocol chart shows all three scopes
- [ ] Year-over-year comparison is meaningful
- [ ] Visual design is professional and consistent
- [ ] All charts render without errors
- [ ] Dashboard is accessible (alt text, color contrast)

### Test Data

```
Expected Metrics - Sustainable Actions:
  Total Actions Completed: 15,420 (+12% vs. last quarter)
  Total Carbon Impact: 2,450 tonnes CO2e (+8% vs. last quarter)
  Action Categories: 12 categories (2 new types added)
  Verification Rate: 94% (+3% accuracy improvement)
  
Actions by Category Distribution:
  - Transportation: 35%
  - Energy Conservation: 25%
  - Waste Reduction: 20%
  - Water Conservation: 15%
  - Other: 5%
  
Top Performing Actions:
  1. Public Transit Use - 3,200 actions - 850 tonnes CO2e
  2. Energy Efficiency - 2,900 actions - 620 tonnes CO2e
  3. Recycling - 4,100 actions - 450 tonnes CO2e
  4. Paperless Office - 3,800 actions - 320 tonnes CO2e
  5. LED Lighting - 1,420 actions - 210 tonnes CO2e

Expected Metrics - Carbon & ESG:
  Total Carbon Reduction: 2,450 tonnes CO2e (+15% vs. last period)
  Trees Planted Equivalent: 540 trees
  Car Miles Avoided: 1.2 million miles
  kWh Energy Saved: 850,000 kWh
  
Carbon Trend (Last 12 Months):
  Monthly reduction ranging from 180-250 tonnes CO2e
  Overall upward trend in carbon savings
```

---

## 4. Test Execution Guidelines

### 4.1 Test Execution Process

1. **Preparation**
   - Review all test cases before execution
   - Ensure test environment is accessible
   - Verify test data is loaded
   - Confirm test user accounts are active

2. **Execution**
   - Execute test cases in order (1-8)
   - Follow test steps precisely
   - Document actual results for each step
   - Take screenshots of key validations
   - Note any deviations from expected results

3. **Results Documentation**
   - Mark status: Pass/Fail/Blocked
   - Record actual results in provided section
   - Log defects for failed test cases
   - Attach supporting evidence (screenshots, logs)

### 4.2 Pass/Fail Criteria

**Pass:** All expected results achieved, all acceptance criteria validated successfully

**Fail:** One or more expected results not achieved, acceptance criteria not met

**Blocked:** Cannot execute test due to environment issue or dependency failure

### 4.3 Defect Reporting

When a test case fails, log a defect with:
- Test Case ID
- Description of failure
- Steps to reproduce
- Expected vs. Actual behavior
- Screenshots/evidence
- Severity: Critical/High/Medium/Low

---

## 5. Test Data Requirements

### 5.1 Master Test Data Set

**User Accounts:**
```
Corporate ESG Director: esg.director@test.corp / SecurePass123!
Government Officer: gov.officer@test.gov / SecurePass123!
Education Admin: edu.admin@test.edu / SecurePass123!
Admin User: admin@test.com / AdminPass123!
Test Lockout User: test.lockout@test.com / TestPass123!
```

**Pre-loaded Challenges:**
- "Reduce Plastic Waste Q4 2024" - Active, 245 participants
- "Bike to Work Challenge" - Active, 189 participants
- "Energy Conservation Initiative" - Completed, 413 participants

**Emission Calculation Data:**
- Category 1: Office Supplies - $50,000 spend
- Category 4: Road Transport - 500 km, 1000 kg
- Category 6: Air Travel - 5,000 km domestic, 10,000 km international

**Historical Data:**
- Q3 2024: Challenge data, emissions data, actions data
- Q4 2024: Challenge data, emissions data, actions data
- Monthly carbon reduction trends (12 months)

### 5.2 Test Files Required

- `participants_sample.csv` - 50 participant records for upload testing
- `emission_test_data.csv` - Sample Scope 3 data across all 15 categories

---

## 6. Defect Management

### 6.1 Defect Severity Definitions

| Severity | Definition | Example |
|----------|------------|---------|
| **Critical** | System crash, data loss, security breach | Cannot login, calculation data deleted |
| **High** | Feature doesn't work, blocks testing | Challenge creation fails, framework switch error |
| **Medium** | Feature works but with issues | Chart displays incorrectly, slow load time |
| **Low** | Minor UI issue, cosmetic problem | Typo, alignment issue, color inconsistency |

### 6.2 Defect Log Template

```
Defect ID: [DEF-001]
Test Case: [US1-TC-01]
Summary: [Brief description]
Severity: [Critical/High/Medium/Low]
Steps to Reproduce:
  1. [Step 1]
  2. [Step 2]
Expected Result: [What should happen]
Actual Result: [What actually happened]
Evidence: [Screenshots, logs, videos]
Environment: [Browser, OS, URL]
Reported By: [Tester name]
Date: [Date reported]
Status: [Open/In Progress/Resolved/Closed]
```


**Document Version:** 1.0  
**Last Updated:** October 2025  
**Next Review Date:** [After test execution]

---

# Appendix - Testing Files
### `participants_sample.csv`
```
email,username
user01@example.com,user01
user02@example.com,user02
user03@example.com,user03
user04@example.com,user04
user05@example.com,user05
user06@example.com,user06
user07@example.com,user07
user08@example.com,user08
user09@example.com,user09
user10@example.com,user10
user11@example.com,user11
user12@example.com,user12
user13@example.com,user13
user14@example.com,user14
user15@example.com,user15
user16@example.com,user16
user17@example.com,user17
user18@example.com,user18
user19@example.com,user19
user20@example.com,user20
user21@example.com,user21
user22@example.com,user22
user23@example.com,user23
user24@example.com,user24
user25@example.com,user25
user26@example.com,user26
user27@example.com,user27
user28@example.com,user28
user29@example.com,user29
user30@example.com,user30
user31@example.com,user31
user32@example.com,user32
user33@example.com,user33
user34@example.com,user34
user35@example.com,user35
user36@example.com,user36
user37@example.com,user37
user38@example.com,user38
user39@example.com,user39
user40@example.com,user40
user41@example.com,user41
user42@example.com,user42
user43@example.com,user43
user44@example.com,user44
user45@example.com,user45
user46@example.com,user46
user47@example.com,user47
user48@example.com,user48
user49@example.com,user49
user50@example.com,user50
```
### `emission_test_data.csv`
```
Category,Calculation Method,Item Type,Spend Amount (USD),Quantity,Unit,Emission Factor Standard,Notes
Purchased Goods & Services,Average-data,Office Supplies,50000,1,USD,DEFRA 2023,Annual office supplies
Purchased Goods & Services,Average-data,IT Equipment,125000,1,USD,EPA 2024,Computer hardware and accessories
Purchased Goods & Services,Average-data,Furniture,35000,1,USD,DEFRA 2023,Office furniture and fixtures
Purchased Goods & Services,Average-data,Cleaning Products,8500,1,USD,NGER 2024,Janitorial supplies
Purchased Goods & Services,Supplier-specific,Paper Products,15000,5000,kg,EPA 2024,Recycled paper from verified supplier
```

```
Category,Energy Type,Consumption Amount,Unit,Emission Factor Standard,Notes
Fuel & Energy Activities,Electricity - Grid,850000,kWh,DEFRA 2023,Annual electricity consumption
Fuel & Energy Activities,Natural Gas,450000,kWh,EPA 2024,Heating and cooking
Fuel & Energy Activities,Diesel - Generators,5000,liters,NGER 2024,Backup power generation
Fuel & Energy Activities,District Heating,125000,kWh,DEFRA 2023,Building heating
```

```
Category,Travel Mode,Travel Type,Distance (km),Class,Number of Travelers,Emission Factor Standard,Notes
Business Travel,Air,Domestic Flight,1500,Economy,3,DEFRA 2023,Conference attendance
Business Travel,Air,International Flight,10000,Economy,2,EPA 2024,International business meeting
Business Travel,Air,Short-haul,800,Business Class,1,DEFRA 2023,Regional meeting
Business Travel,Rail,Train,450,Standard,5,NGER 2024,Inter-city business trip
Business Travel,Road,Rental Car,200,Compact,2,EPA 2024,Local business travel
Business Travel,Road,Taxi/Rideshare,85,N/A,4,DEFRA 2023,Airport transfers
Business Travel,Hotel,Hotel Stay,0,3-star,8,EPA 2024,8 room-nights
```

```
Category,Waste Type,Treatment Method,Weight (kg),Emission Factor Standard,Notes
Waste Operations,General Waste,Landfill,8500,DEFRA 2023,General office waste
Waste Operations,Paper/Cardboard,Recycling,2400,EPA 2024,Paper recycling program
Waste Operations,Plastic,Recycling,850,DEFRA 2023,Plastic waste recycling
Waste Operations,Organic Waste,Composting,1200,NGER 2024,Food waste composting
Waste Operations,E-waste,Specialized Treatment,450,EPA 2024,Electronic waste disposal
```