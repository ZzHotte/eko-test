## Sprint Details
- **Sprint Number**: 2
- **Start Date**: 2025-08-29
- **End Date**: 2025-09-26
- **Sprint Goal**: Establish secure system access, enable sustainability challenge management, and build Scope 3 emission calculation & tracking capabilities.



## Sprint Backlog

### Story Point Estimation Approach

The story points in this sprint were estimated using a **relative sizing approach** based on Planning Poker and team consensus. Each user story was evaluated against three key factors:  

1. **Complexity** – technical difficulty, integration effort, and uncertainty (e.g., US6/US7 involve multi-framework emission factor logic, so are higher complexity).  
2. **Effort** – amount of work required, considering both front-end and back-end tasks (e.g., US8 and US9 require multiple visualizations and aggregation logic, hence 6 points).  
3. **Risk & Dependencies** – potential blockers such as reliance on external APIs, data availability, or cross-team coordination (e.g., US5 depends on mobile app API, introducing additional risk).  

The baseline story (US1 – Secure User Login, 3 points) was used as the reference, and other stories were sized **relative** to this baseline. For example, if a story was perceived as roughly twice the effort and complexity, it was assigned 6 points. Estimations were finalized after group discussion to ensure shared understanding across the team, reflecting both developers’ technical perspectives and product owner’s business priorities.

### User Story Backlog
| ID  | User Story                                                  | Priority | Estimation | Assignee | Status       |
|-----|-------------------------------------------------------------|----------|------------|----------|--------------|
| US1 | Secure User Login                                           | High     | 3          | Larissa  | Not Started  |
| US2 | User Identity & Role Assignment                             | High     | 3          | Larissa  | Not Started  |
| US3 | Admin Authentication & User Access Management               | High     | 4          | Larissa  | Not Started  |
| US4 | Sustainability Challenge Creation                           | High     | 4          | Tony     | Not Started  |
| US5 | Upload Participant List                                     | High     | 4          | Tony     | Not Started  |
| US6 | Switch Compliance Frameworks for Calculation                | High     | 4          | Zoe      | Not Started  |
| US7 | Select Sector-Relevant Scope 3 Categories for Calculation   | High     | 3          | Zoe      | Not Started  |
| US8 | Scope 3 Emissions Overview & Trend Tracking                 | High     | 6          | Tony, Simon | Not Started |
| US9 | Sustainability Challenges Overview & Impact Tracking        | High     | 6          | Joshua, Zoe | Not Started |

## Tasks Breakdown
| Task ID | Task Description                                                                                     | Related User Story | Assignee       | Estimation (Hours) | Status       |
|---------|-----------------------------------------------------------------------------------------------------|--------------------|----------------|--------------------|--------------|
| T1      | Design login page layout including SSO button, password login form, “Forgot Password” link, and “Remember Device” checkbox | US1               | Larissa        | 1                  | Not Started  |
| T2      | Integrate institutional SSO (e.g., government SSO, university SAML) authentication logic             | US1               | Larissa        | 4                  | Not Started  |
| T3      | Develop password authentication with complexity checks (8+ characters, mix of letters/numbers/symbols) | US1               | Larissa        | 2                  | Not Started  |
| T4      | Implement account lockout logic (lock after ≥5 failed attempts, 30-minute cooldown) and send email alerts | US1               | Larissa        | 2                  | Not Started  |
| T5      | Create “Forgot Password” workflow with secure email verification steps                               | US1               | Larissa        | 2                  | Not Started  |
| T6      | Build logic to fetch institution type and role from user account database based on login credentials | US2               | Larissa        | 3                  | Not Started  |
| T7      | Develop “Account Settings” page for users to view (non-editable) assigned role and institution type | US2               | Larissa        | 2                  | Not Started  |
| T8      | Implement redirection to “Contact Admin” page for users with unassigned role/institution             | US2               | Larissa        | 2                  | Not Started  |
| T9      | Design admin console UI to display list of all users with status (active/inactive)                  | US3               | Larissa        | 3                  | Not Started  |
| T10     | Develop functionality for admin to edit user roles and institution types in the admin console       | US3               | Larissa        | 2                  | Not Started  |
| T11     | Build feature for admin to enable/disable SSO for specific institutions                             | US3               | Larissa        | 3                  | Not Started  |
| T12     | Implement logging of admin actions (role changes, account deactivation) with timestamps and admin ID | US3               | Larissa        | 3                  | Not Started  |
| T13     | Design challenge creation form with fields for name, description, start/end date, and reward value  | US4               | Tony           | 4                  | Not Started  |
| T14     | Develop logic to save created challenges and sync them to the mobile app within <10 seconds         | US4               | Tony           | 5                  | Not Started  |
| T15     | Build functionality for users to edit and delete existing challenges                               | US4               | Tony           | 3                  | Not Started  |
| T16     | Create interface for uploading participant lists via CSV/Excel/API                                  | US5               | Tony           | 4                  | Not Started  |
| T17     | Implement file format validation for uploaded participant lists (check for correct columns, data types) | US5               | Tony           | 3                  | Not Started  |
| T18     | Develop logic to map uploaded participant IDs to app user accounts                                 | US5               | Tony           | 4                  | Not Started  |
| T19     | Build error logging and flagging system for upload issues (e.g., duplicate IDs, missing data)       | US5               | Tony           | 3                  | Not Started  |
| T20     | Integrate EPA 2024, Defra 2023, and NGER emission factor databases into the system                 | US6               | Zoe            | 6                  | Not Started  |
| T21     | Design UI component for users to select emission factor set (EPA/Defra/NGER)                        | US6               | Zoe            | 3                  | Not Started  |
| T22     | Develop logic to automatically apply correct calculation formulas based on selected framework       | US6               | Zoe            | 5                  | Not Started  |
| T23     | Implement logging of emission factor source details for each calculation                             | US6               | Zoe            | 2                  | Not Started  |
| T24     | Create UI to display all 15 Scope 3 categories for user selection                                  | US7               | Zoe            | 3                  | Not Started  |
| T25     | Develop logic to pre-highlight most relevant categories based on user’s sector                     | US7               | Zoe            | 4                  | Not Started  |
| T26     | Build functionality to dynamically update input fields based on selected Scope 3 category          | US7               | Zoe            | 3                  | Not Started  |
| T27     | Design overall layout for Scope 3 emissions overview dashboard, including trend display, sub-category breakdown, and department comparison | US8               | Tony, Simon   | 5                  | Not Started  |
| T28     | Develop data aggregation logic to calculate total Scope 3 emissions and trend for selected time range | US8               | Tony, Simon   | 6                  | Not Started  |
| T29     | Build visualisation for key Scope 3 sub-category emissions and their trend changes                 | US8               | Tony, Simon   | 5                  | Not Started  |
| T30     | Create department-level comparison visualization of Scope 3 emissions                               | US8               | Tony, Simon   | 4                  | Not Started  |
| T31     | Ensure all visual elements of the Scope 3 emissions dashboard are accessible (alt text, colour contrast) | US8               | Tony, Simon   | 3                  | Not Started  |
| T32     | Design layout for sustainability challenges overview dashboard with key metrics display             | US9               | Joshua, Zoe    | 4                  | Not Started  |
| T33     | Develop data aggregation logic to calculate challenge performance metrics (participants, completion rate, environmental ROI) | US9               | Joshua, Zoe    | 6                  | Not Started  |
| T34     | Build visualization for participation breakdown by individual challenge                             | US9               | Joshua, Zoe    | 4                  | Not Started  |
| T35     | Create list display for active challenges with their names, participant counts, and current state  | US9               | Joshua, Zoe    | 3                  | Not Started  |
| T36     | Ensure accessibility of all visual elements in the challenges overview dashboard (alt text, colour contrast) | US9               | Joshua, Zoe    | 2                  | Not Started  |


## Dependencies & Risks
### 1. Dependencies
- **US1/US2/US3**: Institutional SSO API, user/admin account databases.
- **US4/US5**: Mobile app API (for challenge sync), user database schema.
- **US6/US7**: Emission factor database, sector-specific configuration.
- **US8/US9**: Scope 3 data API (from US6/7), challenge participation database (from US4/5).

### 2. Risks
- **Risk 1: SSO Integration Complexity**
  - **Risk Level**: Medium
  - **Description**: T2 (SSO integration) involves integrating with multiple institutional authentication systems (government SSO, university SAML, corporate directories), each with different protocols, configurations, and security requirements. 
  - **Mitigation Strategy**: 
    - Conduct pre-research to collect SSO documentation from target institutions and identify commonalities/differences.
    - Implement SSO integrations incrementally: start with the simplest system first.
    - Create a fallback authentication method if SSO integration fails during the sprint.

- **Risk 2: Challenge Sync Cross-Team Coordination**
  - **Risk Level**: High
  - **Description**: T14 requires syncing created challenges to mobile app within <10 seconds, which depends on coordination with mobile app development team. Different development timelines, API changes, or communication gaps could prevent meeting the sync time requirement.
  - **Mitigation Strategy**: 
    - Schedule weekly sync meetings with mobile app team starting before sprint begins.
    - Define and document API contracts with mobile team before development starts.

- **Risk 3: Scope 3 Calculation Complexity**
  - **Risk Level**: High
  - **Description**: T20-T26 involve complex emission factor calculations across multiple frameworks (EPA 2024, Defra 2023, NGER) with different formulas, data structures, and calculation methodologies. The complexity of ensuring accuracy across all frameworks may exceed current time estimates.
  - **Mitigation Strategy**: 
    - Obtain official calculation examples and test cases from each framework authority.
    - Create comprehensive unit tests for each calculation method before implementation.
    - Implement calculation validation by comparing results against known benchmarks.
    - Design modular calculation engine where each framework is a separate, testable component.

- **Risk 4: UI/UX Consistency Across Developers**
  - **Risk Level**: Medium
  - **Description**: Multiple developers working on dashboard interfaces (T27-T31, T32-T36) without centralised design coordination could result in inconsistent user experience, different interaction patterns, and visual inconsistencies that require significant rework.
  - **Mitigation Strategy**: 
    - Create detailed UI style guide and component library before development begins.
    - Schedule daily 15-minute UI sync meetings for developers working on dashboard tasks.
    - Require UI mockup approval before any dashboard development begins.


## Sprint Commitments
- Deliver secure authentication system with both SSO and password login options, including account lockout and audit logging functionality.
- Complete role-based access control for Government, Corporate, and Education institution types with proper permission mapping.
- Implement admin user management console with 2FA protection and comprehensive action logging.
- Establish challenge creation and participant management with <10 second mobile app sync capability.
- Deploy functional Scope 3 emissions calculation supporting EPA 2024, Defra 2023, and NGER frameworks.
- Deliver comprehensive dashboard views for Scope 3 emissions and sustainability challenges with accessibility compliance.


## Notes
- Weekly cross-team check-ins to resolve dependencies.
- Weekly meetings scheduled with app team to ensure challenge sync integration stays on track.
- Mid-sprint technical review to assess SSO integration progress and activate contingency plans if needed.