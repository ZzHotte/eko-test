# Section 2: Agile Task & Progress Management - Sprint 2

## Sprint 2 Dashboard - Live Tracking System

### Sprint Overview 
**Sprint:** Sprint 2 (August 29 - September 26, 2025)  
**Team:** Team Koala (5 developers)  
**Client:** Keith Borholm (EkoEarn)  
**Status:** Day 28 of 28 (COMPLETED)

**Sprint 2: Database Foundation & Authentication Implementation**

**Final Progress:** 87%
**Scope Adjusted:** Original 36 pts → Revised 15 pts → Delivered 13
**Days Completed:** 28 of 28

**Final Sprint Metrics:**
- Completed Stories: 4 of 4 (revised scope)
- Story Points: 13 of 15 committed (87% delivery rate)
- Unplanned Work: 80 hours (database refactoring)
- Team Velocity: 2.6 points per person
- Critical Blockers: 0 active (all resolved)
- Technical Debt: Reduced from critical to manageable

### Sprint 2 Task Board - Foundation Sprint Reality

### Database Architecture Foundation - Sprint 2's Critical Achievement

Significant work was involved with Reestablishment of Schema, which takes extended period of working time. 

### Sprint 2 Foundation Tasks - Realistic Scope

Based on the Sprint 2 Planning document, here are the actual tasks delivered:

#### Database Infrastructure Foundation (Unplanned but Critical)
| Task ID | Description | Owner | Estimate | Actual | Status | Impact |
|---------|-------------|-------|----------|--------|---------|--------|
| T0.1 | Schema analysis (main vs enterprise) | Tony | 6h | 8h | ✅ Complete | Identified critical mismatch |
| T0.2 | Database migration scripts | Tony | 12h | 20h | ✅ Complete | Enterprise architecture implemented |
| T0.3 | ORM model updates for production | Tony+Larissa | 8h | 12h | ✅ Complete | Support all user stories |
| T0.4 | Database connectivity & testing | Zoe | 4h | 6h | ✅ Complete | Production integration |

#### US1: Secure User Login (Partial Delivery)
| Task ID | Description | Owner | Estimate | Actual | Status | Notes |
|---------|-------------|-------|----------|--------|---------|-------|
| T1 | Design login page layout | Larissa | 1h | 4h | ✅ Complete | Login form functional |
| T3 | Password authentication with complexity checks | Larissa | 2h | 8h | ✅ Complete | Security implemented |
| T4 | Account lockout logic (≥5 failed attempts) | Larissa | 2h | 5h | ✅ Complete | 30-minute cooldown working |
| T5 | "Forgot Password" workflow | Larissa | 2h | 3h | ✅ Complete | Email verification working |
| T2 | Integrate institutional SSO | Larissa | 4h | - | ⚠️ Deferred | Partially completed only |

#### US2: User Identity & Role Assignment (Complete)
| Task ID | Description | Owner | Estimate | Actual | Status | Notes |
|---------|-------------|-------|----------|--------|---------|-------|
| T6 | Fetch institution type and role from database | Larissa | 3h | 4h | ✅ Complete | Role detection working |
| T7 | "Account Settings" page for role viewing | Larissa | 2h | 3h | ✅ Complete | Basic role display |
| T8 | Redirect unassigned users to "Contact Admin" | Larissa | 2h | 3h | ✅ Complete | Routing logic implemented |

#### US4: Sustainability Challenge Creation (Partial)
| Task ID | Description | Owner | Estimate | Actual | Status | Notes |
|---------|-------------|-------|----------|--------|---------|-------|
| T13 | Design challenge creation form | Tony | 4h | 12h | ✅ Complete | Basic form functional |
| T14 | Challenge sync to mobile app <10s | Tony | 5h | 6h | ⚠️ Partial | Basic sync, optimization needed |
| T15 | Edit and delete existing challenges | Tony | 3h | - | ❌ Deferred | Create functionality prioritized |

### How Sprint 2 Foundation Enables Current Features

The foundation work completed in Sprint 2 directly enables the complex features visible in current sprint boards:

#### Database Foundation Impact
**Sprint 2 Work:** T0.1-T0.4 (unplanned database infrastructure)
**Enables:** All data-driven features including Scope 3 emissions, challenge management, and dashboards

#### Authentication System Impact
**Sprint 2 Work:** T1, T3, T4, T5 (US1 tasks)
**Enables:** User access control, role-based features, secure data management

#### Role Management Impact
**Sprint 2 Work:** T6, T7, T8 (US2 tasks)
**Enables:** Government/Corporate/Education specific dashboards and features

#### Challenge Foundation Impact
**Sprint 2 Work:** T13, T14 (partial) (US4 tasks)
**Enables:** Full challenge management system with participant tracking

### Sprint 2 vs Current Board Comparison

#### Sprint 2 Scope (Foundation Sprint)
- **Total Tasks:** 36 planned → 15 adjusted (T1-T36 from planning)
- **Focus:** Database schema, authentication, basic APIs
- **Complexity:** Foundation and architecture work
- **Team Velocity:** 2.6 points per person (learning curve)

#### Current Board Scope (Feature Development Sprint)  
- **Total Tasks:** 60+ feature tasks
- **Focus:** Scope 3 emissions, dashboards, advanced features
- **Complexity:** Business logic and user experience
- **Enabled By:** Sprint 2's database and authentication foundation

### Sprint Progress Monitoring & Metrics

# Sprint 2 Weekly Progress Tracking Framework

## Sprint 2 Timeline: August 29 - September 26, 2025

### Week 1: August 29 (Friday) - September 4 (Thursday)

**Focus: Sprint Kickoff & Initial Development**

#### Daily Standup - Friday, August 29 (Sprint Start)

| Time    | Team Member | Current Tasks                   | Progress      | Blockers | Next 24hrs                 |
| ------- | ----------- | ------------------------------- | ------------- | -------- | -------------------------- |
| 9:00 AM | **Larissa** | T1: Login page layout           | 0% - Starting | None     | Complete design mockup     |
|         |             | T6: Role fetch logic planning   | 0% - Planning | None     | Review database schema     |
| 9:05 AM | **Tony**    | T13: Challenge form design      | 0% - Starting | None     | Create wireframes          |
|         |             | Environment setup               | 0% - Starting | None     | Configure dev environment  |
| 9:10 AM | **Zoe**     | T20: EPA/Defra/NGER research    | 0% - Starting | None     | Document API requirements  |
|         |             | Sprint planning review          | Complete      | None     | Begin integration analysis |
| 9:15 AM | **Joshua**  | T32: Challenge dashboard layout | 0% - Planning | None     | Review UI guidelines       |
|         |             | T33: Aggregation logic design   | 0% - Planning | None     | Define data requirements   |
| 9:20 AM | **Simon**   | T27: Scope 3 dashboard layout   | 0% - Planning | None     | Create initial mockups     |
|         |             | UI component library setup      | 0% - Starting | None     | Define base components     |

#### Weekly Summary - Thursday, September 4

| Team Member | Planned Tasks   | Completed      | In Progress | Blocked  | Week 1 Velocity         |
| ----------- | --------------- | -------------- | ----------- | -------- | ----------------------- |
| **Larissa** | T1, T6 start    | T1 (100%)      | T6 (40%)    | None     | Good - on track         |
| **Tony**    | T13, setup      | Setup done     | T13 (60%)   | None     | Good - on track         |
| **Zoe**     | T20 research    | Research 80%   | T20 (20%)   | API docs | Moderate - slight delay |
| **Joshua**  | T32, T33 plan   | T32 (50%)      | T33 (30%)   | None     | Good - on track         |
| **Simon**   | T27, components | Components 70% | T27 (40%)   | None     | Good - on track         |

------

### Week 2: September 5 (Friday) - September 11 (Thursday)

**Focus: Database Discovery & Crisis Response**

#### Daily Standup - Monday, September 8 (Crisis Discovery)

| Time    | Team Member | Current Tasks               | Progress      | Blockers           | Next 24hrs                 |
| ------- | ----------- | --------------------------- | ------------- | ------------------ | -------------------------- |
| 9:00 AM | **Tony**    | T0.1: Schema analysis (NEW) | 0% - URGENT   | Production access  | Analyze schema differences |
|         |             | T13: Challenge form         | 60% - PAUSED  | Database mismatch  | Support schema analysis    |
| 9:05 AM | **Larissa** | T3: Password auth           | 20% - BLOCKED | Schema issues      | Assist with T0.1           |
|         |             | T6: Role fetch logic        | 40% - BLOCKED | Database structure | Review new schema          |
| 9:10 AM | **Zoe**     | T0.4: DB testing prep (NEW) | 0% - Starting | None               | Create test framework      |
|         |             | T20: EPA integration        | 20% - PAUSED  | Database priority  | Support database work      |
| 9:15 AM | **Joshua**  | T33: Aggregation logic      | 30% - BLOCKED | Schema unknown     | Document requirements      |
|         |             | Frontend refactoring        | 0% - NEW      | Hardcoded data     | Begin extraction           |
| 9:20 AM | **Simon**   | T27: Scope 3 dashboard      | 40% - BLOCKED | No data layer      | Remove hardcoding          |
|         |             | Frontend refactoring        | 0% - NEW      | Hardcoded data     | Component cleanup          |

#### Weekly Summary - Thursday, September 11

| Team Member | Crisis Response Tasks | Completed              | In Progress      | Blocked         | Week 2 Status         |
| ----------- | --------------------- | ---------------------- | ---------------- | --------------- | --------------------- |
| **Tony**    | T0.1, T0.2 (new)      | T0.1 (100%)            | T0.2 (30%)       | None            | Crisis mode - pivoted |
| **Larissa** | T0.3 support, T3      | T0.3 (50%)             | T3 (30%)         | Waiting on T0.2 | Supporting database   |
| **Zoe**     | T0.4, testing         | Test plan done         | T0.4 (40%)       | None            | Adapted to crisis     |
| **Joshua**  | Frontend cleanup      | Refactor (40%)         | API layer (20%)  | Schema work     | Productive pivot      |
| **Simon**   | Frontend cleanup      | Hardcode removal (60%) | Components (30%) | API needed      | Good progress         |

------

### Week 3: September 12 (Friday) - September 18 (Thursday)

**Focus: Foundation Recovery & Core Implementation**

#### Daily Standup - Monday, September 15

| Time    | Team Member | Current Tasks           | Progress      | Blockers           | Next 24hrs                 |
| ------- | ----------- | ----------------------- | ------------- | ------------------ | -------------------------- |
| 9:00 AM | **Tony**    | T0.2: Migration scripts | 75%           | Testing complexity | Complete integration tests |
|         |             | T13: Challenge form     | 70% - Resumed | None               | Finish form validation     |
| 9:05 AM | **Larissa** | T3: Password auth       | 70%           | None               | Complete auth flow         |
|         |             | T4: Account lockout     | 30%           | None               | Implement lockout logic    |
| 9:10 AM | **Zoe**     | T0.4: DB testing        | 70%           | None               | Validation test creation   |
|         |             | T21: Framework UI       | 20%           | Waiting on T20     | Design dropdown component  |
| 9:15 AM | **Joshua**  | API service layer       | 90%           | None               | Final integration testing  |
|         |             | T34: Challenge viz      | 40%           | None               | Create chart components    |
| 9:20 AM | **Simon**   | Error handling          | 40%           | None               | User feedback messages     |
|         |             | T29: Scope 3 viz        | 30%           | None               | Implement trend charts     |

#### Weekly Summary - Thursday, September 18

| Team Member | Recovery Tasks   | Completed              | In Progress          | Blocked      | Week 3 Velocity    |
| ----------- | ---------------- | ---------------------- | -------------------- | ------------ | ------------------ |
| **Tony**    | T0.2, T13, T14   | T0.2 (100%), T13 (90%) | T14 (40%)            | None         | Excellent recovery |
| **Larissa** | T3, T4, T5, T6   | T3 (100%), T4 (100%)   | T5 (60%), T6 (80%)   | None         | Strong progress    |
| **Zoe**     | T0.4, T21, T24   | T0.4 (100%)            | T21 (50%), T24 (30%) | T20 deferred | Good adaptation    |
| **Joshua**  | API, T34, T35    | API (100%)             | T34 (70%), T35 (40%) | None         | Excellent progress |
| **Simon**   | T29, T30, errors | Errors (80%)           | T29 (60%), T30 (30%) | None         | Good progress      |

------

### Week 4: September 19 (Friday) - September 26 (Thursday)

**Focus: Sprint Completion & Integration**

#### Daily Standup - Monday, September 22

| Time    | Team Member | Current Tasks        | Progress | Blockers      | Next 24hrs                 |
| ------- | ----------- | -------------------- | -------- | ------------- | -------------------------- |
| 9:00 AM | **Tony**    | T14: Mobile sync     | 80%      | Performance   | Optimize sync time         |
|         |             | Documentation        | 40%      | None          | Complete API docs          |
| 9:05 AM | **Larissa** | T5: Forgot password  | 90%      | Email service | Complete email integration |
|         |             | T7: Account settings | 70%      | None          | Finish UI implementation   |
|         |             | T8: Admin redirect   | 60%      | None          | Complete routing logic     |
| 9:10 AM | **Zoe**     | Integration testing  | 60%      | None          | Complete test suite        |
|         |             | T26: Dynamic fields  | 40%      | UI complexity | Simplify for Sprint 3      |
| 9:15 AM | **Joshua**  | T35: Challenge list  | 80%      | None          | Final styling              |
|         |             | T36: Accessibility   | 40%      | None          | Add alt text               |
| 9:20 AM | **Simon**   | T30: Dept comparison | 70%      | Data format   | Complete visualization     |
|         |             | T31: Accessibility   | 30%      | None          | Color contrast check       |

#### Weekly Summary - Thursday, September 26 (Sprint End)

| Team Member | Final Sprint Tasks    | Completed      | Deferred      | Incomplete            | Final Status |
| ----------- | --------------------- | -------------- | ------------- | --------------------- | ------------ |
| **Larissa** | T1,T3-T8 (partial T2) | T1,T3-T8       | T2 (SSO)      | None                  | 87% complete |
| **Tony**    | T0.1-T0.2, T13-T14    | All core tasks | T15           | T14 optimization      | 85% complete |
| **Zoe**     | T0.4, partial US6-7   | T0.4, research | T20-T26       | Framework integration | 70% complete |
| **Joshua**  | T32-T36 support       | T34-T35        | T33 (partial) | T36 (partial)         | 80% complete |
| **Simon**   | T27-T31 support       | T27,T29,T30    | T28 (partial) | T31 (partial)         | 75% complete |

------

## Progress Tracking Metrics Framework

### Individual Performance Indicators

| Metric              | Larissa    | Tony           | Zoe        | Joshua  | Simon   |
| ------------------- | ---------- | -------------- | ---------- | ------- | ------- |
| **Tasks Assigned**  | 11 (US1-3) | 9 (US4-5 + DB) | 10 (US6-7) | 5 (US9) | 5 (US8) |
| **Tasks Completed** | 8          | 7              | 3          | 4       | 4       |
| **Hours Estimated** | 27         | 26 + unplanned | 32         | 19      | 23      |
| **Hours Actual**    | 35         | 52             | 25         | 22      | 28      |
| **Efficiency**      | 77%        | 50% (crisis)   | 78%        | 86%     | 82%     |

### Team Collaboration Patterns

| Week   | Pair Programming          | Knowledge Sharing           | Crisis Response | Team Morale               |
| ------ | ------------------------- | --------------------------- | --------------- | ------------------------- |
| Week 1 | Low - Individual focus    | Sprint planning             | N/A             | High - Fresh start        |
| Week 2 | High - Database crisis    | Critical - schema knowledge | Excellent       | Medium - stressed         |
| Week 3 | Medium - Integration work | Good - API patterns         | Strong recovery | Rising - progress visible |
| Week 4 | High - Final integration  | Sprint handoff prep         | N/A             | High - goals achieved     |

### Risk Identification Timeline

| Week   | Risks Identified         | Mitigation Actions         | Resolution Time      |
| ------ | ------------------------ | -------------------------- | -------------------- |
| Week 1 | SSO complexity (T2)      | Research phase extended    | Deferred to Sprint 3 |
| Week 2 | Database schema mismatch | Emergency reprioritization | 10 days              |
| Week 3 | Mobile sync performance  | Optimization research      | Partial - Sprint 3   |
| Week 4 | Accessibility compliance | Reduced scope              | Partial completion   |

This framework provides a realistic weekly view of Sprint 2 progress, showing how task assignments evolved from the original plan through crisis discovery to eventual delivery of core functionality. Sprint 2 Deliverables & User Story Status

#### Primary Sprint 2 Deliverables
| User Story | Description | Linked Tasks | Completion | Business Value |
|------------|-------------|--------------|------------|----------------|
| US1 (Partial) | Password Authentication | T1, T3, T4, T5 | 80% | User access and basic security |
| US2 (Complete) | Basic User Roles | T6, T7, T8 | 100% | Role-based functionality foundation |
| US4 (Partial) | Challenge Creation Core | T13, T14 (partial) | 70% | Core platform feature foundation |
| Database Infrastructure | Schema Migration & Models | T0.1-T0.4 | 100% | Foundation for all user stories |

#### Deferred Sprint 2 Deliverables
| User Story | Description | Tasks | Reason for Deferral | Sprint 3 Priority |
|------------|-------------|-------|-------------------|------------------|
| US1 (SSO) | Single Sign-On Integration | T2 | Technical complexity + foundation priority | High |
| US3 | Admin Management Console | T9-T12 | Depends on stable US1/US2 | High |
| US4 (Full) | Complete Challenge CRUD | T15 | Foundation tasks took priority | High |
| US5 | Participant Upload | T16-T19 | Requires stable US4 foundation | Medium |
| US6-US7 | Emissions Frameworks | T20-T26 | Database foundation needed first | High |
| US8-US9 | Dashboard Features | T27-T36 | Requires data layer completion | Medium |

### Task-to-User Story Traceability

#### US1: Secure User Login - Foundation Established
| Task | Contribution | Completion Impact | Quality Status |
|------|-------------|-------------------|----------------|
| T1 | Login page layout design | Core login interface | Complete - functional form |
| T3 | Password authentication with complexity checks | Security implementation | Complete - meets requirements |
| T4 | Account lockout logic (≥5 failed attempts) | Security protection | Complete - 30min cooldown working |
| T5 | "Forgot Password" workflow | Account recovery | Complete - email verification working |
| T2 | Integrate institutional SSO | Enterprise authentication | Deferred - research complete |

#### US2: User Identity & Role Assignment - Complete Foundation
| Task | Contribution | Completion Impact | Quality Status |
|------|-------------|-------------------|----------------|
| T6 | Fetch institution type and role from database | Role-based functionality | Complete - database integration working |
| T7 | "Account Settings" page for role viewing | User transparency | Complete - role display functional |
| T8 | Redirect unassigned users to "Contact Admin" | Access control | Complete - proper routing implemented |

#### US4: Sustainability Challenge Creation - Partial Foundation
| Task | Contribution | Completion Impact | Quality Status |
|------|-------------|-------------------|----------------|
| T13 | Design challenge creation form | Core functionality | Complete - form accepts all required fields |
| T14 | Challenge sync to mobile app <10 seconds | Mobile integration | Partial - sync working but needs optimization |
| T15 | Edit and delete existing challenges | Full CRUD operations | Deferred - create functionality prioritized |

### Dependency Management - Critical Path Analysis

#### Sprint 2 Dependency Network
```mermaid
graph TD
    T01[T0.1: Schema Analysis] --> T02[T0.2: Migration Scripts]
    T01 --> T03[T0.3: ORM Updates]
    T02 --> T04[T0.4: DB Testing]
    T03 --> T3[T3: Password Auth]
    T03 --> T13[T13: Challenge Form]
    T3 --> T4[T4: Account Lockout]
    T4 --> T6[T6: Role Fetch]
    T13 --> T14[T14: Mobile Sync]
    T6 --> T7[T7: Account Settings]
    T7 --> T8[T8: Contact Admin Redirect]
```

### Board Activity & Progress Tracking

#### Sprint 2 Board Update Frequency
| Date Range | Focus Area | Updates/Day | Team Activity Level |
|------------|------------|-------------|-------------------|
| Aug 29 - Sep 5 | Environment setup | 3-4/day | Initial setup |
| Sep 6 - Sep 12 | Schema discovery crisis | 8-10/day | Crisis response |
| Sep 13 - Sep 19 | Foundation development | 6-8/day | Focused development |
| Sep 20 - Sep 26 | Integration & completion | 4-6/day | Sprint completion |

### 
