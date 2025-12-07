# **2. User Story Summaries, Development Scope, and Usage Workflow**

This section demonstrates what was promised to the client, what was delivered, and what additional features were implemented beyond the initial scope. It provides a complete overview of user story completion status and detailed usage workflows for each functional area.

---

#### 1. User Story Completion Overview

The table below summarizes all user stories from initial planning to final delivery, indicating completion status and distinguishing between planned features and extra additions requested during development.

| ID | User Story | Status | Type | Notes |
| --- | --- | --- | --- | --- |
| US01 | Securely log in via SSO/password authentication | ✅ Completed | Initial Planned | Full SSO integration with role-based access |
| US02 | Auto-identify institution type and role at login | ✅ Completed | Initial Planned | Sector-adaptive dashboard (Gov/Corp/Edu) |
| US03 | Manage user authentication and roles | ✅ Completed | Initial Planned | Admin panel with SSO config and role assignment |
| US04 | Create sustainability challenges | ✅ Completed | Initial Planned | Challenge creation with customizable parameters |
| US05 | Upload participant lists via CSV/Excel/API | ✅ Completed | Initial Planned | Bulk import functionality implemented |
| US06 | Switch between compliance frameworks | ✅ Completed | Initial Planned | EPA 2024, DEFRA 2023, NGER support |
| US07 | Select relevant Scope 3 categories | ✅ Completed | Initial Planned | 15 categories with sector-specific factors |
| US08 | View Scope 3 emissions dashboard | ✅ Completed | Initial Planned | Comprehensive emissions overview with trends |
| US09 | View sustainability challenges dashboard | ✅ Completed | Initial Planned | Challenge performance and impact metrics |
| US10 | View sustainable actions tracking dashboard | ✅ Completed | Initial Planned | Action monitoring with carbon impact analysis |
| US11 | View carbon credit and ESG reporting dashboard | ✅ Completed | Initial Planned | Carbon metrics, eco-coins, ESG performance |
| US12 | View UN SDG progress dashboard | ✅ Completed | Initial Planned | SDG alignment tracking and trend analysis |
| US13 | Community program progress (Gov sector) | ✅ Completed | Initial Planned | Policy-linked carbon reduction tracking |
| US14 | Sustainability ROI dashboard (Corp sector) | ✅ Completed | Initial Planned | Cost-benefit analysis with financial metrics |
| US15 | Engagement metrics by academic major (Edu sector) | ✅ Completed | Initial Planned | Segmented participation analysis |
| US16 | Generate sector-specific ESG reports | ✅ Completed | Initial Planned | Downloadable reports with pre-populated data |
| US17 | Upload invoice/receipt evidence for Scope 3 | ✅ Completed | Extra Added | Image upload for activity audit trail |
| US18 | Receive in-app notifications for challenges and milestones | ✅ Completed | Extra Added | Real-time updates for challenge assignments and achievements |

---

#### 2. Functional Areas Completion Summary

The following sections detail how each major functional area was implemented, including the related user stories, step-by-step usage workflows, and expected outcomes for end users.

##### (1) User Authentication (US1, US2, US3)

* **Goal**: Provide secure, role-based access with institution-type identification

* **Related User Story**: US1, US2, US3

* **Usage**:
  1. User clicks "Sign in with Google" on login page
  2. System authenticates via Google OAuth SSO
  3. Upon successful login, system auto-identifies institution type (Government/Corporate/Education)
  4. Dashboard adapts to user's sector and role
  5. Admin can manage SSO configuration and assign user roles via admin panel

* **Expected Outcome**: Users access a secure, personalized dashboard tailored to their institution type with appropriate permissions



##### (2) Scope 3 Emission Calculator (US6, US7)

* **Goal**: Enable accurate Scope 3 emissions calculation across multiple compliance frameworks

* **Related User Story**: US6, US7

* **Usage**:
  1. Navigate to "Calculate Emissions" section
  2. Select compliance framework (EPA 2024, DEFRA 2023, or NGER)
  3. Choose from 15 Scope 3 categories (e.g., Business Travel, Purchased Goods)
  4. Enter activity data (distance, quantity, etc.)
  5. System applies sector-specific emission factors
  6. View calculated emissions with detailed breakdown
  7. Submit entry with optional receipt/invoice evidence upload

* **Expected Outcome**: Users obtain framework-compliant emission calculations without external tools, ensuring accurate carbon footprint reporting



##### (3) Challenge Creation Module (US4, US5)

* **Goal**: Facilitate creation and management of sustainability challenges with participant assignment

* **Related User Story**: US4, US5

* **Usage**:
  1. Click "Create Challenge" in dashboard
  2. Define challenge parameters (name, description, duration, carbon impact goal)
  3. Set reward structure (eco-coins per action)
  4. Upload participant lists via Excel file following the required format:
     - Single column containing email addresses
     - First row must be labelled "Email"
     - Example format:
       | Email |
       |-------|
       | user1@university.edu |
       | user2@university.edu |
  5. System validates uploaded emails against registered users
  6. Launch challenge (visible only to users within the same institution)

* **Important Notes**: Please note the following when using the challenge creation feature:
    - The email Excel file must follow the format shown in the sample template, with a single column containing emails and the first row labelled "Email."
    - The emails in the Excel file must match existing registered emails. Otherwise, the database will not record them, and an error message will be displayed.
    - For a challenge to appear on the user side, the institution ID of both the challenge creator and the challenge participants must be identical. This ensures that only users within the same institution can access the challenge.


* **Expected Outcome**: Admins efficiently deploy engagement initiatives with bulk participant management and trackable sustainability goals


##### (4) Institution Notification System (US18 - Extra Feature)

* **Goal**: Keep users informed of challenge updates and sustainability milestones

* **Related User Story**: US18

* **Usage**:
  1. System automatically generates notifications for:
     - New challenge assignments
     - Challenge completion milestones
     - Leaderboard updates
     - Carbon reduction achievements
  2. Users receive in-app notifications
  3. Click notification to view relevant challenge or dashboard section

* **Expected Outcome**: Users stay engaged with timely updates on sustainability activities and organizational achievements



##### (5) Emission and ESG Overview (US8, US11)

* **Goal**: Provide comprehensive visibility into carbon footprint and ESG performance

* **Related User Story**: US8, US11

* **Usage**:
  1. Access "Emissions Overview" dashboard
  2. View total Scope 3 emissions with category breakdown
  3. Analyze emissions trends over time via interactive charts
  4. Navigate to "ESG Reporting" section
  5. Review carbon credit metrics, eco-coin distribution, and environmental equivalence data
  6. Monitor ESG performance indicators aligned with reporting standards

* **Expected Outcome**: Users gain actionable insights into carbon footprint patterns and ESG compliance status for strategic decision-making



##### (6) Sustainability Challenge Visualization (US9, US10)

* **Goal**: Display challenge performance and sustainable actions impact

* **Related User Story**: US9, US10

* **Usage**:
  1. Open "Challenges Dashboard"
  2. View active challenges with participant counts and completion rates
  3. Check leaderboards showing top performers
  4. Analyze carbon impact from challenge activities
  5. Navigate to "Actions Tracking" for detailed action-level metrics
  6. Identify top-performing action categories and types

* **Expected Outcome**: Admins assess engagement effectiveness and quantify environmental impact from behavioral initiatives



##### (7) Sector-Adaptive Dashboard (US2, US13, US14, US15)

* **Goal**: Deliver tailored insights based on institution type and user role

* **Related User Story**: US2, US13, US14, US15

* **Usage**:
  1. System detects institution type at login (Government/Corporate/Education)
  2. **Government users** see: Community program progress, policy-linked carbon reduction trends, recycling/tree-planting metrics
  3. **Corporate users** see: Sustainability ROI dashboard with cost-benefit analysis, emission reduction vs. energy savings
  4. **Education users** see: Engagement metrics segmented by academic major, curriculum integration tracking, research output alignment
  5. All sectors access UN SDG progress dashboard (US12) with goal-specific performance tracking

* **Expected Outcome**: Users receive sector-relevant insights that align with their institutional priorities and reporting requirements



##### (8) Receipt Evidence Upload (US17 - Extra Feature)

* **Goal**: Add accountability and audit capability to emission calculations

* **Related User Story**: US17

* **Usage**:
  1. After entering Scope 3 emission data
  2. Click "Upload Evidence" option
  3. Select invoice/receipt images from device
  4. Attach files to emission entry
  5. Submit with evidence for audit trail

* **Expected Outcome**: Organizations maintain verifiable documentation for emission sources, enabling accurate auditing and compliance verification



##### (9) ESG Report Generation (US16)

* **Goal**: Automate sector-specific sustainability reporting

* **Related User Story**: US16

* **Usage**:
  1. Navigate to "Reports" section
  2. Select report type based on institution (Government/Corporate/Education)
  3. Choose reporting period and data scope
  4. System pre-populates relevant metrics (emissions, challenges, SDGs, ESG indicators)
  5. Preview generated report
  6. Download as PDF or export data

* **Expected Outcome**: Users efficiently produce compliance-ready reports without manual data compilation, meeting sector-specific disclosure requirements