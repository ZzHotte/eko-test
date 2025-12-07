# Sprint 3 Planning Document

## Sprint Details
- **Sprint Number**: 3
- **Start Date**: 2025-09-27
- **End Date**: 2025-10-27 (4-week sprint)
- **Sprint Goal**: Deliver sector-specific dashboard foundation with complete Education sector implementation, Scope 3 emissions calculations using EPA framework, and transform challenges to actions based on client feedback.
- **Last Updated**: October 2025

## Executive Summary: Sprint Focus

Building on Sprint 2's database and authentication foundation, Sprint 3 focuses on delivering core user-facing features. Based on client clarification, we're implementing a "Foundation Plus One" approach - delivering complete functionality for the Education sector while establishing the framework for future Government and Business sector expansions.

### Sprint 2 Foundation Enables Sprint 3 Delivery
The 48 hours invested in Sprint 2 infrastructure means:
- Database schema ready for complex emissions data relationships
- Authentication system extensible for SSO integration  
- API layer established for frontend-backend communication
- No architectural blockers for Sprint 3 features

## Sprint Timeline

### Week 1 (Sep 29 - Oct 4)
- **Priority**: Challenge-to-Action transformation (client's critical requirement)
- **Secondary**: Continue Scope 3 emissions setup

### Week 2 (Oct 5 - Oct 11)  
- **Priority**: EPA emissions framework integration
- **Secondary**: Education dashboard core development

### Week 3 (Oct 12 - Oct 21)
- **Priority**: Complete Education dashboard, integration testing
- **Secondary**: Business ROI UI demonstration interface

## Sprint Backlog

### User Stories (Priority Order)

| Priority | Story ID | Story Description | Story Points | Acceptance Criteria | Status |
|----------|----------|-------------------|--------------|---------------------|--------|
| Critical | US6 | EPA Emissions Framework | 6 | All 15 Scope 3 categories calculate correctly using EPA 2024 factors | Ready |
| High | US15 | Education Sector Dashboard | 8 | Academic major segmentation, engagement metrics, visualizations working | Ready |
| High | US7 | Scope 3 Category Selection | 4 | All categories selectable with sector-based pre-highlighting | Ready |
| Medium | US14-UI | Business ROI Calculator UI | 3 | ROI dashboard interface with hardcoded demonstration data | Ready |
| Medium | US1-SSO | SSO Integration (University) | 5 | SAML 2.0 authentication for university users | Ready |
| Medium | US5 | Participant Upload | 4 | CSV upload with validation and bulk processing | Ready |

### Task Breakdown by User Story

#### US6: EPA Emissions Framework (Zoe - Lead)
| Task ID | Description | Estimation (Hours) | Dependencies |
|---------|-------------|-------------------|--------------|
| T46 | EPA 2024 emission factor database integration | 10 | Database ready |
| T47 | Emission calculation engine core | 12 | T46 |
| T48 | Calculation formula implementation | 8 | T46 |
| T49 | Emission factor caching system | 6 | T47 |

#### US15: Education Sector Dashboard (Joshua/Zoe - Co-leads)
| Task ID | Description | Estimation (Hours) | Dependencies |
|---------|-------------|-------------------|--------------|
| T70 | Academic major segmentation display | 8 | None |
| T71 | Low-engagement identification logic | 6 | T70 |
| T72 | Engagement metrics visualization | 10 | Emissions data |
| T73 | Dashboard integration and polish | 8 | T70, T71, T72 |

#### US7: Scope 3 Categories (Zoe - Lead)
| Task ID | Description | Estimation (Hours) | Status |
|---------|-------------|-------------------|---------|
| EE-#44 | UI for 15 Scope 3 categories | 12 | In Progress |
| EE-#45 | Sector-based pre-highlighting logic | 8 | In Progress |
| T52 | Dynamic input fields per category | 6 | Ready |
| T53 | Category-specific validation rules | 5 | Ready |

#### US1-SSO: University SSO (Larissa - Lead)
| Task ID | Description | Estimation (Hours) | Dependencies |
|---------|-------------|-------------------|--------------|
| T41 | SAML 2.0 integration | 12 | Auth foundation |
| T44 | SSO provider configuration interface | 6 | T41 |
| T45 | Fallback authentication flow | 4 | T41 |

## Current Board Status

### Tasks In Progress (Week 1 Start)
- EE-#44: Create UI for 15 Scope 3 categories (Zoe)
- EE-#45: Sector-based pre-highlighting logic (Zoe)  
- EE-#55: Challenge list display interface (Joshua)

### Upcoming Tasks (To Start Week 1)
- T37: Challenge model redesign (Tony) - **Start immediately**
- T46: EPA emission factor integration (Zoe) - After EE-#44
- T41: SAML 2.0 integration (Larissa)
- T70: Academic major segmentation (Joshua)

## Team Capacity & Allocation

| Team Member | Sprint Capacity | Committed Hours | Primary Assignments | Buffer (20%) |
|-------------|----------------|-----------------|-------------------|--------------|
| Larissa | 120 hrs | 40 hrs | SSO Integration (US1-SSO) | 8 hrs |
| Tony | 120 hrs | 45 hrs | Challenge-to-Action (US4-Fix), Participant Upload (US5) | 9 hrs |
| Zoe | 120 hrs | 60 hrs | EPA Framework (US6), Scope 3 Categories (US7) | 12 hrs |
| Joshua | 120 hrs | 35 hrs | Education Dashboard UI (US15) | 7 hrs |
| Simon | 120 hrs | 30 hrs | Dashboard visualizations support | 6 hrs |

## Dependencies & Risks

### Critical Dependencies
| Dependency | Impact | Required By | Mitigation Plan |
|-----------|---------|-------------|-----------------|
| Client validation of challenge-to-action concept | High | Week 1 End | Daily check-ins with Keith |
| EPA emission factors verification | High | Week 2 | Use published EPA documentation |
| SSO test environment access | Medium | Week 2 | Mock authentication as fallback |

### Risk Register
| Risk | Probability | Impact | Mitigation Strategy |
|------|------------|--------|-------------------|
| Challenge transformation complexity underestimated | Medium | High | Week 1 priority, early client validation |
| Three-sector implementation scope creep | Low | High | Clear "Foundation Plus One" communication |
| Integration issues between components | Medium | Medium | Defined API contracts, early integration |

## Definition of Done

Each user story must meet:
- Code complete and functioning according to acceptance criteria
- Code reviewed by at least one team member
- Basic testing completed (unit tests for critical paths)
- Integrated with existing features
- Deployable to staging environment
- Documentation updated in wiki

## Success Metrics

| Metric | Target | Current (Sprint 2) |
|--------|--------|-------------------|
| Story Points Completed | 30 | 13 |
| Feature Completeness | 75% | 36% |
| Test Coverage | 80% | 72% |
| Client Satisfaction | 85% | 70% |

## Client Communication Points

- **Week 1 Wednesday**: Challenge-to-action validation session
- **Week 2 Friday**: EPA calculations review with Keith
- **Week 3 Monday**: Education dashboard preview
- **Week 3 Friday**: Full sprint review and demonstration

## Notes

### What We're Delivering in Sprint 3
1. **Complete**: Education sector dashboard with all features
2. **Complete**: Scope 3 emissions calculator with EPA framework
3. **Complete**: Challenge-to-action transformation
4. **Partial**: Business ROI UI (demonstration only, hardcoded data)
5. **Framework**: Sector detection and routing for future expansion

### Lessons Applied from Sprint 2
- Added 20% buffer to all time estimates
- Prioritized client validation early in sprint
- Maintained daily standups for better coordination
- Frontend and backend development proceeding in parallel