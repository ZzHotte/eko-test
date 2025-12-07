# 1. User Story Overview

| ID   | As a...                               | I want to...                                                                                                                                                | So that...                                                                                                                                              | Priority | Status |
| ---- | ------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- | ------ |
| US1  | User                                  | Securely log in via single sign-on (SSO) or password authentication                                                                                         | My account and sensitive sustainability data are protected from unauthorised access                                                                     | High     | To Do  |
| US2  | User                                  | The system to automatically identify my institution type and role at login                                                                                  | I am provided with dashboard content tailored to my specific sector and responsibilities                                                                | High     | To Do  |
| US3  | Admin                                 | Manage user authentication settings (e.g., SSO configuration, password rules) and assign/modify user roles/institution types                                | I can ensure only authorised users access the system with correct permissions                                                                           | High     | To Do  |
| US4  | User                                  | Create sustainability challenges within the dashboard                                                                                                       | Participants can engage with sustainability initiatives                                                                                                 | High     | To Do  |
| US5  | User                                  | Upload participant lists via CSV/Excel/API                                                                                                                  | I can assign people to challenges efficiently                                                                                                           | High     | To Do  |
| US6  | User                                  | Seamlessly switch between compliance frameworks (EPA 2024, Defra 2023, or NGER) when calculating Scope 3 emissions                                          | I can ensure accurate reporting without duplicating effort or relying on external tools                                                                 | High     | To Do  |
| US7  | User                                  | Select relevant Scope 3 categories                                                                                                                          | The system applies the correct calculation method and emission factors for my sector                                                                    | High     | To Do  |
| US8  | User                                  | View a comprehensive overview of Scope 3 emissions data in the dashboard                                                                                    | I can quickly grasp the overall value chain carbon footprint and analyse trends in emissions changes                                                    | High     | To Do  |
| US9  | User                                  | View a comprehensive overview of sustainability challenges in the dashboard                                                                                 | I can assess challenge performance, and measure environmental impact from these initiatives                                                             | High     | To Do  |
| US10 | User                                  | View a comprehensive overview of sustainable actions tracking data in the dashboard                                                                         | I can monitor environmental actions, assess their carbon impact, and identify top-performing action categories and types                                | Medium   | To Do  |
| US11 | User                                  | View a comprehensive overview of carbon credit and ESG reporting data in the dashboard                                                                      | I can track carbon reduction metrics, understand environmental equivalence impacts, monitor eco-coin distribution, and assess ESG performance alignment | Medium   | To Do  |
| US12 | User                                  | View a comprehensive overview of progress toward UN Sustainable Development Goals (SDGs) in the dashboard                                                   | I can assess sustainability performance, identify areas of focus, and track improvement trends over time                                                | Medium   | To Do  |
| US13 | Government Sustainable Policy Officer | See community program progress (recycling drives, tree-planting) and carbon reduction trends tied to local policies (e.g., low-carbon transport incentives) | I can quickly show senior leadership how policies drive real community and environmental impact                                                         | Medium   | To Do  |
| US14 | Corporate ESG Director                | See a “sustainability ROI dashboard” (e.g., emission reduction costs vs. energy savings)                                               | I can prove the financial value of ESG initiatives to executives                                                                                        | Medium   | To Do  |
| US15 | University Sustainability Director    | See sustainability engagement metrics segmented by academic major (e.g., engineering, arts vs. environmental science)                                       | I can identify low-engagement non-environmental majors and tailor targeted initiatives to address "irrelevance" perceptions                             | Medium   | To Do  |
| US16 | User                                  | Generate and download ESG/sustainability reports tailored to my institution type (Government/Business/Education) with pre-populated relevant data           | I can meet sector-specific reporting needs                                                                                                              | Medium   | To Do  |

# 2. Detailed User Stories

### US1: Secure User Login

**User Story:** **As a** user (Government/ Corporate/ Education), **I want to** securely log in via single sign-on (SSO) or password authentication, **so that** my account and sensitive sustainability data are protected from unauthorised access.

- **Priority:** High
- **Status:** To Do
- **Estimation:** 3 Story Points

**Acceptance Criteria:**

- System supports SSO (aligned with user’s institutional auth systems, e.g., government SSO, university SAML) and password login (with password complexity requirements: 8+ characters, mix of letters/numbers/symbols).
- Failed login attempts (≥5) trigger account lockout (30-minute cooldown) and email alert to the user.
- Login page includes "forgot password" flow (secure email verification) and "remember device" option (for trusted devices only).

**Dependencies:**

- Institutional SSO API (for government/university users).
- User account database.

**Notes:**

- Login activity logs (who, when, device) stored for 90 days for audit compliance.

**Product Backlog Considerations:**

- **Epic**: User Account Management
- **Sprint Placement**: Sprint 2
- **Business Value**:
  - Safeguards sensitive sustainability data from unauthorised access.
  - Reduces security breach risks.
  - Lowers support ticket volume related to compromised accounts or unauthorised access attempts.

---

### US2: User Identity Identification & Role Assignment

**User Story:** **As a** user, **I want to** see the system to automatically identify my institution type and role at login, **so that** I am provided with dashboard content tailored to my specific sector and responsibilities.

- **Priority:** High
- **Status:** To Do
- **Estimation:** 3 Story Points

**Acceptance Criteria:**

- System pulls institution type + role from user account database (linked to login credentials) and loads corresponding access permissions.
- User can view their assigned role/institution type via "Account Settings" (non-editable; only admins can modify).
- If role/institution is unassigned, the system redirects the user to "Contact Admin" page (no dashboard access).

**Dependencies:**

- User account database.
- US1 (Secure User Login).

**Notes:**

- Role-permission mapping (e.g., "Government Policy Officer → View policy indicators") must be pre-configured by admins.

**Product Backlog Considerations:**

- **Epic**: User Account Management
- **Sprint Placement**: Sprint 2
- **Business Value**:
  - Delivers a personalised dashboard experience that eliminates irrelevant content.
  - Prevents unauthorised dashboard access via role/institution validation.
  - Ensures institutional compliance with role-based access controls (RBAC).

---

### US3: Admin Authentication & User Access Management

**User Story:** **As an** admin, **I want to** manage user authentication settings (e.g., SSO configuration, password rules) and assign/modify user roles/institution types, **so that** I can ensure only authorised users access the system with correct permissions.

- **Priority:** High
- **Status:** To Do
- **Estimation:** 4 Story Points

**Acceptance Criteria:**

- Admin can view a list of all users (with status: active/inactive) and edit their role/institution type.
- Admin can enable/disable SSO for specific institutions (e.g., "Enable SSO for University X, disable for Small Business Y").
- Admin actions (e.g., role changes, account deactivation) are logged with timestamps and admin ID.

**Dependencies:**

- Admin account database.
- US1 (Secure User Login).
- US2 (User Identity Identification).

**Notes:**

- Admin access requires two-factor authentication (2FA) (e.g., SMS/email code) for extra security.

**Product Backlog Considerations:**

- **Epic**: User Account Management
- **Sprint Placement**: Sprint 2
- **Business Value**:
  - Enables admin control over user auth settings (SSO, passwords) for security.
  - Maintains audit trails of access changes to ensure compliance.
  - Secures admin actions with 2FA to prevent system permission misuse.

---

### US4: Sustainability Challenge Creation

**User Story:** **As a** user, **I want to** create sustainability challenges within the dashboard, **so that** participants can engage with sustainability initiatives.

- **Priority:** High
- **Status:** To Do
- **Estimation:** 4 Story Points

**Acceptance Criteria:**

- Challenge has name, description, start/end date, and reward value.
- Saved challenges sync to app in <10 s.
- User can edit/delete challenges.

**Dependencies:**

- API connection to mobile app.
- US2 (User Identity Identification – ensures only eligible users create challenges).

**Notes:**

- Log all changes (who, when, what) to maintain transparency, especially for challenges with active participants.

**Product Backlog Considerations:**

- **Epic**: Manage Sustainability Challenges
- **Sprint Placement**: Sprint 2
- **Business Value**:
  - Drive platform engagement by offering interactive sustainability challenges for participants.
  - Motivate participants to adopt sustainable behaviours through structured challenge frameworks.
  - Boost long-term user retention by providing ongoing, editable challenge content.

---

### US5: Upload Participant List

**User Story:** **As a** user, **I want to** upload participant lists via CSV/Excel/API, **so that** I can assign people to challenges efficiently.

- **Priority:** High
- **Status:** To Do
- **Estimation:** 4 Story Points

**Acceptance Criteria:**

- System validates file format before upload.
- Participant IDs map correctly to app accounts.
- Upload errors are logged and flagged.

**Dependencies:**

- User database schema.
- US2 (User Identity Identification).
- US4 (Sustainability Challenge Creation).

**Notes:**

- Add an upload progress indicator to keep users informed and prevent accidental retries.

**Product Backlog Considerations:**

- **Epic**: Manage Sustainability Challenges
- **Sprint Placement**: Sprint 2
- **Business Value**:
  - Streamlines participant onboarding process, reducing manual assignment workload.
  - Reduce manual errors in participant assignment via format validation and ID mapping.
  - Save user time with efficient bulk uploads (CSV/Excel/API) instead of manual entry.

---

### US6: Switch Compliance Frameworks for Calculation

**User Story:** **As a** user, **I want to** seamlessly switch between compliance frameworks (EPA 2024, Defra 2023, or NGER) when calculating Scope 3 emissions, **so that** I can ensure accurate reporting without duplicating effort or relying on external tools.

- **Priority:** High
- **Status:** To Do
- **Estimation:** 4 Story Points

**Acceptance Criteria:**

- User can select emission factor set (EPA/Defra/NGER).
- System applies correct formulas automatically.
- Calculated data stored in the corresponding database.

**Dependencies:**

- Emission factor database.
- US2 (User Identity Identification – loads sector - specific factor defaults).

**Notes:**

- The system must log factor source details.
- The database must support periodic syncs with official updates to maintain long-term compliance with the latest frameworks.

**Product Backlog Considerations:**

- **Epic**: Manage Scope 3 Emission
- **Sprint Placement**: Sprint 2
- **Business Value**:
  - Eliminate reliance on external tools by supporting seamless switching between EPA 2024/Defra 2023/NGER frameworks for Scope 3 calculations.
  - Reduce duplicate effort with automatic formula application, no need to rework calculations for different standards.
  - Maintain long-term compliance via synced emission factor databases that reflect official updates.

---

### US7: Select Sector-Relevant Scope 3 Categories for Calculation

**User Story:** **As a** user, **I want to** select relevant Scope 3 categories, **so that** the system applies the correct calculation method and emission factors for my sector.

- **Priority:** High
- **Status:** To Do
- **Estimation:** 3 Story Points

**Acceptance Criteria:**

- User can view all 15 categories.
- Most relevant categories pre-highlighted per sector.
- System dynamically updates the page’s input fields to only display items relevant to the selected category.

**Dependencies:**

- Sector - specific configuration.
- US2 (User Identity Identification).
- US6 (Multi-Standard Scope 3 Calculation).

**Notes:**

- Add a "why this category" tooltip for pre-highlighted items to explain relevance to the user’s sector.

**Product Backlog Considerations:**

- **Epic**: Manage Scope 3 Emission
- **Sprint Placement**: Sprint 2
- **Business Value**:
  - Simplify category selection with sector-specific pre-highlighted Scope 3 categories, saving user time on filtering.
  - Boost calculation accuracy by dynamically updating input fields to match only selected category requirements.
  - Enhances user experience with contextual guidance and dynamic interface updates.

---

### US8: Scope 3 Emissions Overview & Trend Tracking

**User Story:** **As a** user, **I want to** view a comprehensive overview of Scope 3 emissions data in the dashboard, **so that** I can quickly grasp the overall value chain carbon footprint and analyse trends in emissions changes.

- **Priority:** High
- **Status:** To Do
- **Estimation:** 6 Story Points

**Acceptance Criteria:**

- Displays total Scope 3 emissions with a clear indication of trend (e.g., percentage change, like "~8% decrease" as in the example) for the selected time range.
- Shows key Scope 3 sub-category emissions (e.g., Procurement, Business Travel, Employee Commuting etc.) with their respective trend changes (increase/decrease percentages).
- Presents a visual breakdown of emissions by Scope 3 category (e.g., bar chart as in "Scope 3 Category Breakdown") to easily compare magnitude across categories.
- Includes a department-level comparison of Scope 3 emissions (e.g., chart as in "Department Comparison") to identify high-emitting departments.
- All data aligns with the selected time filter (e.g., "Last 7 Days") and updates dynamically when the filter changes.
- Visual elements (charts, metrics displays) match the product's design guidelines for consistency and usability.

**Dependencies:**

- Scope 3 data API (from US6/7, to populate emissions figures).
- Data filtering and aggregation logic for time range and departments.

**Notes:**

- Ensure accessibility compliance for charts (e.g., alt text for screen readers, proper colour contrast for data visualisations).

**Product Backlog Considerations:**

- **Epic**: Manage Scope 3 Emission
- **Sprint Placement**: Sprint 2
- **Business Value**:
  - Provide clear visibility of total Scope 3 emissions and trends, enabling quick value chain carbon footprint assessment.
  - Simplify category and department comparisons through visual breakdowns, aiding identification of high-impact areas.
  - Support data-driven decisions with dynamic updates based on time filters, ensuring relevance to current analysis needs.

---

### US9: Sustainability Challenges Overview & Impact Tracking

**User Story:** **As a** user, **I want to** view a comprehensive overview of sustainability challenges in the dashboard, **so that** I can assess challenge performance, and measure environmental impact from these initiatives.

- **Priority:** High
- **Status:** To Do
- **Estimation:** 6 Story Points

**Acceptance Criteria:**

- Displays key metrics for active challenges, total participants, completion rate, and environmental ROI (e.g., tons CO₂e) with trend indicators (e.g., percentage increase/decrease) for the selected time range.
- Shows performance analytics (e.g., bar chart) breaking down participation by individual challenge (e.g., Green Commute, Zero Waste) to compare engagement levels.
- Provides an overview of active challenges' status, including challenge names, participant counts, and current state (Active, Starting Soon) in a clear list format.
- All data aligns with the selected time filter and updates dynamically when the filter changes.
- Visual elements (charts, metrics displays) match the product’s design guidelines for consistency and usability.

**Dependencies:**

- Challenge participation tracking database (from US4/5 to populate challenge-related figures).
- Data filtering and aggregation logic for time range and challenges.

**Notes:**

- Ensure accessibility compliance: Align with design guidelines to include alt text for the graph (e.g., "Daily CO₂ reduction: 250 kg on [Date]") and ensure text/labels meet contrast ratios (for users with visual impairments).

**Product Backlog Considerations:**

- **Epic**: Manage Sustainability Challenges
- **Sprint Placement**: Sprint 2
- **Business Value**:
  - Enable quick assessment of challenge performance via key metrics (participation, completion, CO₂e impact).
  - Facilitate engagement comparison across challenges with visual analytics, highlighting successful initiatives.
  - Keep users informed with real-time updates to challenge status and impact, supporting timely intervention if needed.

---

### US10: Sustainable Actions Tracking & Impact Analysis

**User Story:** **As a** user, **I want to** view a comprehensive overview of sustainable actions tracking data in the dashboard, **so that** I can monitor environmental actions, assess their carbon impact, and identify top-performing action categories and types.

- **Priority:** Medium
- **Status:** To Do
- **Estimation:** 6 Story Points

**Acceptance Criteria:**

- Displays key metrics: total actions completed (with quarter-over-quarter trend), carbon impact (with environmental benefit trend), number of action categories (with new types added trend), and verification rate (with accuracy improvement trend) for the selected time range.
- Presents a visual breakdown of actions by category (e.g., doughnut chart as in “Actions by Category”) to compare distribution across different sustainability areas.
- Shows top-performing actions list, highlighting the most impactful activities (e.g., public transit use, recycling) with their respective quantitative contributions.
- All data aligns with the selected time filter and updates dynamically when the filter changes.
- Visual elements (charts, metrics displays) match the product’s design guidelines for consistency and usability.

**Dependencies:**

- Sustainable actions tracking database: Aggregates action data derived from Scope 3 emissions calculations (US6/US7/US8) and challenge completion metrics (US4/US5/US9).
- Data filtering and aggregation logic for time range and action categories.

**Notes:**

- Ensure accessibility compliance for charts (e.g., alt text for screen readers, proper colour contrast for data visualisations).

**Product Backlog Considerations:**

- **Epic**: Advanced Sustainability Analytics
- **Sprint Placement**: Sprint 3
- **Business Value**:
  - Empowers users to monitor sustainable actions and carbon impact for data-driven decision making.
  - Identifies top-performing action categories/types to scale impactful initiatives.
  - Ensures data accuracy with verification rate tracking and dynamic time - filter updates.

---

### US11: Carbon Credit & ESG Reporting Insights

**User Story:** **As a** user, **I want to** view a comprehensive overview of carbon credit and ESG reporting data in the dashboard, **so that** I can track carbon reduction metrics, understand environmental equivalence impacts, monitor eco-coin distribution, and assess ESG performance alignment.

- **Priority:** Medium
- **Status:** To Do
- **Estimation:** 6 Story Points

**Acceptance Criteria:**

- Displays key metrics: total carbon reduction (with period-over-period growth trend), environmental equivalence (trees planted equivalent, car miles avoided, kWh energy saved), eco-coin distribution (by action, challenge, content sources), and government ESG score (with quarterly improvement trend and target gap).
- Presents a carbon reduction trend line graph to visualise monthly footprint reduction over time.
- Shows GHG protocol alignment via a bar chart comparing current and previous year emissions breakdown by scope.
- All data aligns with the selected time filter (if applicable) and updates dynamically.
- Visual elements (charts, metrics displays) match the product’s design guidelines for consistency and usability.

**Dependencies:**

- Carbon and ESG data tracking database: Aggregates data derived from Scope 3 emissions calculations (US6/US7/US8) for carbon reduction figures, and challenge participation/impact data (US4/US5/US9) for eco-coin distribution and ESG scores.
- Environmental equivalence conversion database
- Data filtering and aggregation logic for time periods and scopes.

**Notes:**

- Ensure accessibility compliance for charts (e.g., alt text for screen readers, proper colour contrast for data visualisations).
- Environmental equivalence conversion factors should be configurable to accommodate updates to industry standards.

**Product Backlog Considerations:**

- **Epic**: Advanced Sustainability Analytics
- **Sprint Placement**: Sprint 3
- **Business Value**:
  - Tracks carbon reduction and ESG metrics to prove initiative value to stakeholders.
  - Simplifies environmental equivalence understanding (trees, car miles, kWh) for clear impact communication.
  - Maintains compliance with configurable conversion factors and GHG protocol alignment.

---

### US12: SDG Progress Tracking

**User Story:** **As a** user, **I want to** view a comprehensive overview of progress toward UN Sustainable Development Goals (SDGs) in the dashboard, **so that** I can assess sustainability performance, identify areas of focus, and track improvement trends over time.

- **Priority:** Medium
- **Status:** To Do
- **Estimation:** 6 Story Points

**Acceptance Criteria:**

- Displays an overall SDG progress percentage (e.g., average progress across all tracked SDGs) with a comparison to the previous period (e.g., +6% improvement vs. last quarter).
- Shows progress for individual SDGs (e.g., Good Health and Well-being, Affordable and Clean Energy) with metrics like completion percentage, number of actions taken, and target progress alignment.
- Presents visual elements (progress bars, cards for each SDG) that match the product’s design guidelines for consistency and usability.
- All data aligns with the selected time filter (if applicable) and updates dynamically.

**Dependencies:**

- UN SDG metadata repository for alignment calculations.
- Scope 3 emissions tracking (US6/US7/US8) for SDGs tied to carbon reduction (e.g., SDG 13 "Climate Action").
- Sustainability challenge participation (US4/US5/US9) for SDGs linked to community initiatives (e.g., SDG 3 "Good Health and Well-being").
- Action tracking systems (US10) for general SDG-aligned activities.

**Notes:**

- Validate SDG progress calculations against UN guidelines (e.g., "82% completion" must map to official targets).
- Add tooltip explanations for SDG abbreviations (e.g., hover over "SDG 3" to show "Good Health and Well-being").
- Ensure accessibility: Alt text for SDG cards (e.g., "SDG 3 progress: 82% (1247/1520 actions)") and colour contrast for progress bars.

**Product Backlog Considerations:**

- **Epic**: Advanced Sustainability Analytics
- **Sprint Placement**: Sprint 3
- **Business Value**:
  - Provides UN SDG progress visibility to align with global sustainability goals.
  - Highlights focus areas via individual SDG metrics (completion, actions, target alignment).
  - Validates progress against UN guidelines for credible sustainability reporting.

---

### US13: Track Community Program & Policy-Tied Carbon Trends

**User Story:** **As a** Government Sustainable Policy Officer, **I want to** see community program progress (recycling drives, tree-planting) and carbon reduction trends tied to local policies (e.g., low-carbon transport incentives), **so that** I can quickly show senior leadership how policies drive real community and environmental impact.

- **Priority:** Medium
- **Status:** To Do
- **Estimation:** 4 Story Points

**Acceptance Criteria:**

- Dashboard displays a bar graph for community program progress (e.g., “Recycling drives: 9,000 participants; Tree-planting: 5,200 trees planted”).
- Dashboard shows a line graph linking carbon reduction trends to specific local policies (e.g., emissions decline post-low-carbon transport incentive launch).

**Dependencies:**

- US4 (Sustainability Challenge Creation): Community programs (recycling drives, tree planting) are created as "sustainability challenges", relying on its "challenge data storage (name, participant count, time, etc.)".
- US9 (Sustainability Challenges Overview & Impact Tracking): To obtain participation data and environmental impact data (e.g., carbon sequestration from tree planting) of community programs.

**Notes:**

- Ensure visualisations align with government branding guidelines for internal reporting consistency.

**Product Backlog Considerations:**

- **Epic**: Customised Sustainability Dashboards
- **Sprint Placement**: Sprint 3
- **Business Value**:
  - Enables government officers to clearly showcase community program progress (recycling, tree-planting) and policy-tied carbon reduction trends.
  - Simplifies communication of policy effectiveness to senior leadership with intuitive, policy-friendly visualisations.
  - Maintains professional consistency via alignment with government branding for internal reporting.

---

### US14: View Sustainability ROI Dashboard for ESG Financial Value Tracking

**User Story:** **As a** Corporate ESG Director, **I want to** see a “sustainability ROI dashboard” (e.g., emission reduction costs vs. energy savings), **so that** I can prove the financial value of ESG initiatives to executives.

- **Priority:** Medium
- **Status:** To Do
- **Estimation:** 5 Story Points

**Acceptance Criteria:**

- Graph includes clear labels for each ESG initiative and calculates net ROI (e.g., “Net ROI for Q3: +$1.3M”) with a prominent visual indicator (e.g., colour-coded value: green for positive ROI).

**Notes:**

- Include a toggle to switch between “projected ROI” (forecast) and “actual ROI” (historical data) for strategic planning.

**Product Backlog Considerations:**

- **Epic**: Customised Sustainability Dashboards
- **Sprint Placement**: Sprint 3
- **Business Value**:
  - Demonstrates quantifiable financial returns of sustainability investments to executive leadership.
  - Facilitates budget approval for future ESG initiatives through clear ROI evidence.
  - Supports corporate sustainability strategy by linking environmental performance to business value.

---

### US15: View Sustainability Engagement Metrics Segmented by Academic Major

**User Story:** **As a** University Sustainability Director, **I want to** see sustainability engagement metrics segmented by academic major (e.g., engineering, arts vs. environmental science), **so that** I can identify low-engagement non-environmental majors and tailor targeted initiatives to address "irrelevance" perceptions.

- **Priority:** Medium
- **Status:** To Do
- **Estimation:** 3 Story Points

**Acceptance Criteria:**

- Dashboard includes a grouped bar chart (or pie chart with filters) showing engagement rates (e.g., challenge participation, workshop attendance) for each academic major (e.g., "Environmental Science: 45%, Engineering: 18%, Arts: 15%").
- Low-engagement majors (e.g., below 20% participation) are highlighted with a distinct colour (e.g., red) and "Low Engagement" label for quick identification.
- Dashboard supports drilling down into metrics (e.g., clicking "Engineering" shows engagement breakdown by specific sustainability initiatives: "Zero-Plastic Week: 12%, Green Lab Training: 22%").

**Dependencies:**

- University engagement dataset (links student participation to academic major).

**Notes:**

- Add export functionality (CSV/Excel) to share data with faculty leads for cross-departmental initiatives.

**Product Backlog Considerations:**

- **Epic**: Customised Sustainability Dashboards
- **Sprint Placement**: Sprint 3
- **Business Value**:
  - Enables targeted outreach strategies to improve sustainability engagement across diverse academic disciplines.
  - Identifies opportunity areas for curriculum integration and program development.
  - Supports university sustainability goals by addressing engagement gaps in non-environmental academic programs.

---

### US16: Sector-Specific Sustainability Report Download

**User Story:** **As a** user, **I want to** generate and download ESG/sustainability reports tailored to my institution type (Government/Business/Education) with pre-populated relevant data, **so that** I can meet sector-specific reporting needs.

- **Priority:** Medium
- **Status:** To Do
- **Estimation:** 6 Story Points

**Acceptance Criteria:**

- Report format aligned with reporting standards.
- Report includes pre-populated dashboard data from selected time range.
- Supports download in 3 formats (PDF for formal sharing, Excel for edits, Word for narrative additions).

**Dependencies:**

- Dashboard data export API.
- All chart/rendering assets (e.g., Scope 3 category bar charts, sustainability ROI graphs, community program progress visuals) generated by US8-US16.
- Aggregated dataset from all relevant modules (e.g., emissions data from US6/7/8, challenge metrics from US9, action tracking data from US10.

**Notes:**

- Allow users to preview reports before downloading to verify pre-populated data accuracy.

**Product Backlog Considerations:**

- **Epic**: Sector-Specific Sustainability Report Generation
- **Sprint Placement**: Sprint 3
- **Business Value**:
  - Streamlines regulatory and stakeholder reporting processes with automated, sector-appropriate report generation.
  - Reduces manual effort in sustainability report creation while ensuring compliance with industry standards.
  - Provides flexible output formats to accommodate various stakeholder needs and internal processes.
