# Sprint 3 Planning Document

## Sprint Details
- **Sprint Number**: 3
- **Start Date**: 2025-09-27
- **End Date**: TBC
- **Sprint Goal**: Complete authentication with SSO, implement correct challenge-to-action transformation, deliver Scope 3 emissions calculations with EPA framework, and finalize the ROI innovation component.

## Executive Summary: Building on Sprint 2 Foundation

Sprint 2 successfully established the critical database infrastructure and authentication foundation that now enables Sprint 3 to deliver user-facing features. The 48 hours invested in database schema migration and ORM model updates means that all Sprint 3 features can proceed without architectural blockers. Specifically:

- **Database Ready**: Schema fully aligned with production, supporting complex data relationships
- **Authentication Base**: Password auth working, ready for SSO extension
- **API Layer**: Frontend-backend integration established, no more hardcoded data
- **Testing Framework**: Database testing infrastructure operational

This foundation particularly benefits emission calculation work, as the properly structured database can now handle the complex relationships between institutions, departments, emission factors, and Scope 3 categories.

## Sprint Backlog

### Story Point Estimation Approach

Maintaining consistency with Sprint 2's approach, using **relative sizing** based on three factors:
1. **Complexity** – Now reduced thanks to Sprint 2 foundation work
2. **Effort** – More accurate estimates based on Sprint 2 learnings
3. **Risk & Dependencies** – Significantly reduced due to infrastructure stability

**Key Adjustment**: Adding 20% buffer to all estimates based on Sprint 2 insight that integration complexity was consistently underestimated.

### User Story Backlog

| ID  | User Story | Priority | Estimation | Assignee | Status | Sprint 2 Foundation Benefit |
|-----|-----------|----------|------------|----------|---------|---------------------------|
| US1-SSO | Complete SSO Integration | Medium | 5 | Larissa | Ready | Auth foundation allows focus on SSO protocols |
| US3 | Admin Management Console | High | 4 | Larissa | Ready | Role system established, CRUD operations straightforward |
| US4-Fix | Challenge-to-Action Transformation | High | 4 | Tony | TBC | Database schema supports action lifecycle |
| US4-Complete | Challenge Full CRUD | High | 3 | Tony | Ready | Basic creation working, extend to edit/delete |
| US5 | Participant Upload | Medium | 4 | Tony | Ready | Database relationships established |
| US6 | EPA Emissions Framework | Critical | 6 | Zoe | Ready | Database schema supports emission factors |
| US7 | Scope 3 Categories | High | 4 | Zoe | Ready | Category structure in place |
| ROI-Complete | ROI Innovation (30% remaining) | High | 3 | Zoe | In Progress | 70% complete, integration ready |

## Tasks Breakdown

### Current Sprint 3 Active Tasks (From Board)

#### In Progress Tasks
| Task ID | Task Description | Related User Story | Assignee | Points | Status | Current Progress |
|---------|-----------------|-------------------|----------|--------|--------|-----------------|
| EE-Koala #44 | Create UI to display all 15 Scope 3 categories for user selection | US7 T1 | Team | 3 | In Progress | High priority |
| EE-Koala #45 | Develop logic to pre-highlight most relevant categories based on user's sector | US7 T2 | Team | 4 | In Progress | Medium priority |
| EE-Koala #55 | Create list display for active challenges with their names, participant counts, and current state | US9 T4 | Team | 3 | In Progress | Low priority |

#### Todo Tasks (Not Started)
| Task ID | Task Description | Related User Story | Assignee | Points | Priority | Dependencies |
|---------|-----------------|-------------------|----------|--------|----------|--------------|
| EE-Koala #19 | Scope 3 Emissions Overview & Trend Tracking | US8 | Team | - | Medium | Requires #44, #45 |
| EE-Koala #49 | Build visualisation for key Scope 3 sub-category emissions and their trend changes | US8 T3 | Team | 5 | Low | Requires emissions data |
| EE-Koala #50 | Create department-level comparison visualization of Scope 3 emissions | US8 T4 | Team | 4 | Low | Requires department data |
| EE-Koala #51 | Ensure all visual elements of the Scope 3 emissions dashboard are accessible | US8 T5 | Team | 3 | Low | After dashboard complete |
| EE-Koala #20 | Sustainability Challenges Overview & Impact Tracking | US9 | Team | - | Low | Challenge system ready |
| EE-Koala #53 | Develop data aggregation logic to calculate challenge performance metrics | US9 T2 | Team | 6 | Low | Database queries |
| EE-Koala #54 | Build visualisation for participation breakdown by individual challenge | US9 T3 | Team | 4 | Low | After aggregation |
| EE-Koala #56 | Ensure accessibility of all visual elements in the challenges overview dashboard | US9 T5 | Team | 2 | Low | Final polish |

### Additional Sprint 3 Planned Tasks (Not Yet on Board)

#### Challenge-to-Action Transformation (Critical Client Requirement)
| Task ID | Task Description | Related User Story | Assignee | Estimation (Hours) | Status | Foundation Benefit |
|---------|-----------------|-------------------|----------|-------------------|--------|-------------------|
| T37 | Redesign challenge model for action transformation | US4-Fix | Tony | 6 | Ready | Database schema flexible enough for model change |
| T38 | Implement action lifecycle (accept → active → complete) | US4-Fix | Tony | 8 | Ready | State management infrastructure exists |
| T39 | Create Actions modal UI components | US4-Fix | Joshua | 6 | Ready | Frontend framework established |
| T40 | Update mobile sync for action states | US4-Fix | Tony | 5 | Ready | API layer can handle new endpoints |

### SSO Integration (Building on Authentication Foundation)
| Task ID | Task Description | Related User Story | Assignee | Estimation (Hours) | Status | Sprint 2 Foundation |
|---------|-----------------|-------------------|----------|-------------------|--------|-------------------|
| T41 | SAML 2.0 integration for university SSO | US1-SSO | Larissa | 12 | Ready | Session management working |
| T42 | OAuth 2.0 for government portals | US1-SSO | Larissa | 10 | Ready | User model supports external IDs |
| T43 | Active Directory integration for corporates | US1-SSO | Larissa | 8 | Ready | Role detection logic extensible |
| T44 | SSO provider configuration interface | US1-SSO | Larissa | 6 | Ready | Admin foundation from US2 |
| T45 | Fallback authentication flow | US1-SSO | Larissa | 4 | Ready | Password auth as backup ready |

### Scope 3 Emissions Implementation 

#### Currently Active (From Board)
| Task ID | Task Description | Related User Story | Assignee | Points/Hours | Status | Why Now Possible |
|---------|-----------------|-------------------|----------|--------------|--------|------------------|
| EE-Koala #44 | Create UI to display all 15 Scope 3 categories for user selection | US7 T1 | Zoe | 3 points | In Progress | Frontend components library established |
| EE-Koala #45 | Develop logic to pre-highlight most relevant categories based on user's sector | US7 T2 | Zoe | 4 points | In Progress | Institution type detection working from US2 |

#### Ready to Start (From Board)
| Task ID | Task Description | Related User Story | Assignee | Points/Hours | Priority | Why Now Possible |
|---------|-----------------|-------------------|----------|--------------|----------|------------------|
| EE-Koala #19 | Scope 3 Emissions Overview & Trend Tracking | US8 | Zoe/Tony | Medium | Medium | After #44, #45 complete |
| EE-Koala #49 | Build visualisation for key Scope 3 sub-category emissions | US8 T3 | Zoe/Simon | 5 points | Low | Emissions data structure ready |
| EE-Koala #50 | Create department-level comparison visualization | US8 T4 | Zoe/Simon | 4 points | Low | Department relationships established |
| EE-Koala #51 | Ensure accessibility of Scope 3 dashboard | US8 T5 | Zoe | 3 points | Low | Accessibility framework from Sprint 2 |

#### Additional Planned Emissions Tasks
| Task ID | Task Description | Related User Story | Assignee | Estimation (Hours) | Status | Why Now Possible |
|---------|-----------------|-------------------|----------|-------------------|--------|------------------|
| T46 | EPA 2024 emission factor database integration | US6 | Zoe | 10 | Ready | Database schema includes emission_factors table |
| T47 | Emission calculation engine core | US6 | Zoe | 12 | Ready | ORM models support complex queries |
| T48 | Calculation formula implementation for EPA | US6 | Zoe | 8 | Ready | Database can store calculation metadata |
| T49 | Emission factor caching system | US6 | Zoe | 6 | Ready | Database performance optimized in Sprint 2 |
| T52 | Dynamic input fields per category | US7 | Zoe | 6 | Ready | React state management implemented |
| T53 | Category-specific validation rules | US7 | Zoe | 5 | Ready | Validation framework from Sprint 2 auth work |

### ROI Innovation Component Completion 
| Task ID | Task Description | Related Story | Assignee | Estimation (Hours) | Status | Current State |
|---------|-----------------|---------------|----------|-------------------|--------|---------------|
| T54 | Complete ROI calculation accuracy improvements | ROI-Complete | Zoe | 6 | 70% Done | Complex calculations need refinement |
| T55 | Integration with user actions system | ROI-Complete | Zoe | 5 | Ready | Action transformation enables integration |
| T56 | ROI visualization dashboard widget | ROI-Complete | Zoe | 4 | Ready | Dashboard framework exists |
| T57 | Environmental impact monetization display | ROI-Complete | Zoe | 3 | Ready | UI components ready |

### Challenge Management Tasks

#### Currently Active (From Board)
| Task ID | Task Description | Related User Story | Assignee | Points | Status | Priority |
|---------|-----------------|-------------------|----------|--------|--------|----------|
| EE-Koala #55 | Create list display for active challenges with names, counts, state | US9 T4 | Joshua | 3 | In Progress | Low |

#### Ready to Start (From Board)
| Task ID | Task Description | Related User Story | Assignee | Points | Priority | Dependencies |
|---------|-----------------|-------------------|----------|--------|----------|--------------|
| EE-Koala #20 | Sustainability Challenges Overview & Impact Tracking | US9 | Joshua/Zoe | - | High | Challenge system ready |
| EE-Koala #53 | Develop data aggregation logic for challenge performance metrics | US9 T2 | Joshua/Zoe | 6 | High | Database queries ready |
| EE-Koala #54 | Build visualisation for participation breakdown by challenge | US9 T3 | Joshua | 4 | High | After aggregation logic |
| EE-Koala #56 | Ensure accessibility of challenges overview dashboard | US9 T5 | Joshua | 2 | High | Final polish phase |

### Participant Upload System
| Task ID | Task Description | Related User Story | Assignee | Estimation (Hours) | Status |
|---------|-----------------|-------------------|----------|-------------------|--------|
| T63 | CSV/Excel file upload interface | US5 | Tony | 5 | Ready |
| T64 | File parsing and validation | US5 | Tony | 8 | Ready |
| T65 | Participant-to-user mapping logic | US5 | Tony | 6 | Ready |
| T66 | Error handling and reporting UI | US5 | Tony | 4 | Ready |
| T67 | Bulk upload progress indicator | US5 | Tony | 3 | Ready |

## Dependencies & Risks

### 1. Dependencies (Significantly Reduced from Sprint 2)
- **US1-SSO**: External SSO provider documentation and test accounts
- **US4-Fix**: Client validation of challenge-to-action flow (scheduled Week 2)
- **US6/US7**: EPA emission factor validation with Keith
- **ROI Component**: Integration with newly designed action system

### 2. Risks (Lessons Applied from Sprint 2)

- **Risk 1: Challenge-to-Action Transformation Complexity**
  - **Risk Level**: Medium
  - **Description**: Fundamental change to core concept requires database model adjustments and UI redesign
  - **Mitigation Strategy**: 
    - Week 1 priority to unblock other features
    - Daily check-ins with Keith for concept validation
    - Incremental rollout with feature flags

- **Risk 2: SSO Provider Variability**
  - **Risk Level**: Medium (reduced from High)
  - **Description**: Different protocols for each institution type
  - **Mitigation Strategy**: 
    - Sprint 2 research already identified requirements
    - Modular design allowing incremental provider addition
    - Password auth remains as fallback

- **Risk 3: Emission Calculation Accuracy**
  - **Risk Level**: Low (Sprint 2 foundation helps)
  - **Description**: EPA calculations must be verifiable
  - **Mitigation Strategy**: 
    - Database schema supports audit trails
    - Test cases from EPA documentation
    - Zoe's 20% innovation time for optimization

## Sprint 3 Capacity Planning

### Team Allocation (Aligned with Board Tasks)
| Team Member | Total Capacity | Active Tasks (Board) | Additional Planned | Buffer (20%) | Available |
|-------------|---------------|---------------------|-------------------|--------------|-----------|
| Larissa | 160 | 0 | 51 (SSO + Admin) | 32 | 77 |
| Tony | 160 | 0 | 49 (Challenge-Action + Upload) | 32 | 79 |
| Zoe | 160 | EE-#44, #45 (In Progress) | 55 (EPA + ROI remaining) | 32 | 39 |
| Joshua | 160 | EE-#55 (In Progress) | 25 (UI support + challenges) | 32 | 78 |
| Simon | 160 | Support for #49, #50 | 20 (Dashboard support) | 32 | 88 |

### Sprint 3 Task Distribution Summary

#### Current Board Status
- **In Progress**: 3 tasks (EE-Koala #44, #45, #55)
- **Todo**: 8 tasks (EE-Koala #19, #20, #49, #50, #51, #53, #54, #56)
- **Total Board Tasks**: 11 active tasks

#### Sprint 3 Focus - Emissions Excellence

With the database foundation complete, we will be actively working on the sections below. 

**Currently Active (Week 1-2)**:

- EE-Koala #44: UI for 15 Scope 3 categories (In Progress)
- EE-Koala #45: Sector-based pre-highlighting logic (In Progress)

**Next Priority (Week 2-3)**:

- T46-T48: EPA emission factor integration and calculation engine
- EE-Koala #19: Complete Scope 3 overview once categories ready

**Week 3-4 Focus**:
- EE-Koala #49, #50, #51: Visualization components
- T54-T57: ROI component completion (30% remaining)

**Support Role**:
- EE-Koala #53: Challenge performance metrics aggregation logic

## Sprint Commitments

Building on Sprint 2's foundation, we commit to:

1. **Challenge-to-Action Transformation**: Complete redesign addressing client's clarification
2. **SSO Authentication**: At least one provider fully integrated (university SAML priority)
3. **EPA Emissions Framework**: Accurate calculations for all 15 Scope 3 categories
4. **ROI Innovation**: 100% complete with action integration
5. **Admin Console**: Basic CRUD operations for user management
6. **Participant Upload**: CSV upload with validation working

## Success Metrics

| Metric | Sprint 2 Actual | Sprint 3 Target | Justification |
|--------|-----------------|-----------------|---------------|
| Story Points Delivered | 13 | 30 | Foundation enables 2x+ velocity |
| Feature Completeness | 36% | 75% | No infrastructure blockers |
| Code Coverage | 72% | 80% | Testing framework established |
| Client Satisfaction | 70% | 85% | Delivering requested features |

## Notes

### Foundation Benefits Summary
- **Database**: Production-ready schema supporting all Sprint 3 features
- **Authentication**: Extensible auth system ready for SSO providers
- **API Layer**: Clean separation enabling parallel frontend/backend work
- **Testing**: Infrastructure for comprehensive testing in place

### Client Communication Plan
- **Week 1**: Challenge-to-action demo for validation
- **Week 2**: SSO provider testing with client's IT team
- **Week 3**: EPA calculations review with Keith
- **Week 4**: Full sprint demo with ROI showcase

### Risk Mitigation from Sprint 2 Learnings
- 20% buffer added to all estimates
- Daily standups continue (not reverting to weekly)
- Technical spikes for any uncertainty before implementation
- Client validation checkpoints for critical features