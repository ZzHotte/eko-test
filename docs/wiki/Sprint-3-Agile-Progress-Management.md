## Document Purpose
This document tracks real-time task progress, blockers, and team coordination throughout Sprint 3. It serves as the single source of truth for task status and should be updated daily.

**Last Updated**: October 2025  
**Update Frequency**: Daily (after standup)  
**Sprint Duration**: September 27 - October 27, 2025 (4 weeks)   
**Board Link**:https://github.com/orgs/COMP90082-2025-sem2/projects/42/views/6

---

## Task Board Overview

### Board Columns & WIP Limits
| Column | WIP Limit | Current Count | Description |
|--------|-----------|---------------|-------------|
| Backlog | No limit | 12 | Prioritized tasks ready to start |
| To Do | 8 | 8 | Tasks committed for the entire sprint |
| In Progress | 5 | 3 | Active development (limit 1-2 per person) |
| In Review | 3 | 0 | Code review or testing |
| Blocked | Track only | 0 | Tasks with impediments |
| Done | No limit | 41 | Completed this sprint |

---

## Current Sprint Progress (Week 1 of 4)

### Sprint Burndown Metrics
- **Total Story Points**: 30 (revised from planning)
- **Points Completed**: 0
- **Points In Progress**: 7 (US7 partial)
- **Points Remaining**: 23
- **On Track**: Yes ✅

### Velocity Tracking
| Week | Planned Points | Actual Points | Status |
|------|---------------|---------------|--------|
| Week 1 (Sep 29-Oct 4) | 8 | In Progress | Tracking |
| Week 2 (Oct 5-Oct 11) | 8 | Not Started | -- |
| Week 3 (Oct 12-Oct 21) | 8 | Not Started | -- |
| Week 4 (Oct 22-Oct 27) | 6 | Not Started | -- |

---

## Active Task Status

### 🔴 BLOCKED (0 tasks)
*No blocked tasks currently*

### 🟡 IN PROGRESS (3 tasks)

#### Task: EE-#44 - UI for 15 Scope 3 Categories
- **Assignee**: Zoe
- **User Story**: US7 (Scope 3 Categories) - 4 points
- **Started**: Sep 27
- **Expected Completion**: Oct 4
- **Progress**: 40% complete
- **Hours Spent/Estimated**: 5/12
- **Today's Update**: Category selection UI framework built, working on individual category forms
- **Tomorrow's Plan**: Complete 8 more category input forms
- **Risks/Issues**: None

#### Task: EE-#45 - Sector-based Pre-highlighting Logic
- **Assignee**: Zoe
- **User Story**: US7 (Scope 3 Categories) - 4 points
- **Started**: Sep 27
- **Expected Completion**: Oct 4
- **Progress**: 25% complete
- **Hours Spent/Estimated**: 2/8
- **Today's Update**: Research on sector-category mapping complete
- **Tomorrow's Plan**: Implement education sector highlighting rules
- **Dependencies**: Needs sector detection from US15
- **Risks/Issues**: May need client input on category relevance

#### Task: EE-#55 - Challenge List Display Interface
- **Assignee**: Joshua
- **User Story**: Related to dashboard
- **Started**: Sep 28
- **Expected Completion**: Oct 3
- **Progress**: 30% complete
- **Today's Update**: Basic list component created
- **Tomorrow's Plan**: Add filtering and sorting functionality
- **Risks/Issues**: None

### 🟢 TO DO (Week 1 Priority)

| Task ID | Task Name | Story | Assignee | Est. Hours | Ready? | Priority |
|---------|-----------|-------|----------|------------|--------|----------|
| T46 | EPA emission factor integration | US6 | Zoe | 10 | Yes ✅ | High |
| T70 | Academic major segmentation | US15 | Joshua | 8 | Yes ✅ | High |
| T41 | SAML 2.0 integration | US1-SSO | Larissa | 12 | Yes ✅ | Medium |
| T52 | Dynamic input fields per category | US7 | Zoe | 6 | After EE-#44 | Medium |

### 📋 BACKLOG (Upcoming Weeks)

#### Week 2 Tasks (Oct 5-11)
| Task ID | Task Name | Story | Assignee | Est. Hours | Dependencies |
|---------|-----------|-------|----------|------------|--------------|
| T47 | Emission calculation engine | US6 | Zoe | 12 | T46 |
| T71 | Low-engagement identification | US15 | Joshua | 6 | T70 |
| T44 | SSO provider configuration | US1-SSO | Larissa | 6 | T41 |

#### Week 3 Tasks (Oct 12-21)
| Task ID | Task Name | Story | Assignee | Est. Hours | Dependencies |
|---------|-----------|-------|----------|------------|--------------|
| T48 | EPA formula implementation | US6 | Zoe | 8 | T47 |
| T72 | Engagement metrics visualization | US15 | Joshua/Simon | 10 | Emissions data |
| T45 | Fallback authentication flow | US1-SSO | Larissa | 4 | T44 |

### ✅ DONE (This Sprint)
Refer to Project board

---

## Standup Summary

### September 30, 2025 (Day 2)

#### Zoe
- **Yesterday**: Started EE-#45 sector highlighting research
- **Today**: Implementing education sector rules, continuing EE-#44 forms
- **Blockers**: None
- **Help Needed**: Review of category-sector mapping with Keith

#### Tony  
- **Yesterday**: Research on challenge-to-action transformation
- **Today**: Starting participant upload framework (US5)
- **Blockers**: None
- **Help Needed**: Clarification on CSV format requirements

#### Joshua
- **Yesterday**: EE-#55 challenge list display progress
- **Today**: Continuing EE-#55, preparing for T70
- **Blockers**: Need final list of academic majors from client
- **Help Needed**: Access to university test data

#### Larissa
- **Yesterday**: SSO provider documentation review
- **Today**: Beginning SAML 2.0 setup (T41)
- **Blockers**: Waiting for test IdP credentials
- **Help Needed**: IT contact for SSO testing

#### Simon
- **Yesterday**: Dashboard visualization component research
- **Today**: Creating reusable chart components
- **Blockers**: None
- **Help Needed**: Design mockups for business ROI charts

---

## User Story Progress Tracking

### Story Completion Status

| Story ID | Story Name | Points | Tasks | % Complete | Status | Target Week |
|----------|------------|--------|-------|------------|--------|-------------|
| US7 | Scope 3 Categories | 4 | 4 tasks | 25% | 🟡 In Progress | Week 1 |
| US6 | EPA Framework | 6 | 4 tasks | 0% | 🟢 Starting | Week 1-2 |
| US15 | Education Dashboard | 8 | 4 tasks | 5% | 🟢 Starting | Week 2-3 |
| US1-SSO | SSO Integration | 5 | 3 tasks | 10% | 🟡 In Progress | Week 1-2 |
| US5 | Participant Upload | 4 | Not broken down | 0% | 🟢 Ready | Week 2 |
| US14-UI | Business ROI UI | 3 | Not started | 0% | ⏸️ Week 3 | Week 3 |

---

## Task Dependencies Tracker

### Critical Path Items (Week 1)
| Dependent Task | Waiting On | Impact if Delayed | Mitigation |
|---------------|------------|-------------------|------------|
| T47 (Calculation engine) | T46 (EPA factors) | Delays US6 completion | Zoe prioritizing T46 |
| T52 (Dynamic fields) | EE-#44 (UI categories) | Minor - can parallel develop | Mock UI for development |
| T71 (Low engagement) | T70 (Segmentation) | Delays dashboard metrics | Joshua focusing on T70 |

### External Dependencies
| Dependency | Required By | Status | Follow-up Action |
|------------|-------------|--------|-----------------|
| EPA factors verification | Oct 11 | ✅ Scheduled | Prepare test calculations |
| Business ROI mockups | Oct 12 | 🟢 In Design | under coordination |

---

## Sprint Capacity Tracking

### Week 1 Capacity (Sep 29 - Oct 4)
| Team Member | Planned Hours | Hours Logged | Remaining | Utilization | Notes |
|-------------|--------------|--------------|-----------|-------------|--------|
| Zoe | 40 | 13 | 27 | 32.5% | On track |
| Tony | 40 | 10 | 30 | 25% | Starting US5 tasks |
| Joshua | 40 | 11 | 29 | 27.5% | Balancing two tasks |
| Larissa | 40 | 8 | 32 | 20% | Awaiting credentials |
| Simon | 40 | 8 | 32 | 20% | Supporting role |
| **Total** | **200** | **50** | **150** | **25%** | Normal for Day 2 |

### Sprint Overall Capacity (4 weeks)
| Week | Total Hours | Allocated | Buffer (20%) | Available |
|------|------------|-----------|--------------|-----------|
| Week 1 | 40 | 30 | 36 | TBC |
| Week 2 | 40 | 30 | 36 | TBC |
| Week 3 | 40 | 30 | 36 | TBC |
| Week 4 | 40 | 30 | 36 | TBC |
| **Total** | **200** | **120** | **144** | TBC |

## Definition of Ready & Done

### Definition of Ready (for tasks to enter "To Do")
- [x] User story clearly defined and understood
- [x] Acceptance criteria documented
- [x] Dependencies identified and available
- [x] Estimated by team
- [x] Test data/environment available

### Definition of Done (for tasks to move to "Done")
- [ ] Code complete per acceptance criteria
- [ ] Code reviewed and approved
- [ ] Unit tests written and passing
- [ ] Integration tested
- [ ] Documentation updated
- [ ] No critical bugs
- [ ] Demo-ready

---

## Metrics & Insights

### Task Flow Metrics (Week 1 - Day 2)
- **Average Cycle Time**: N/A (no completions yet)
- **Tasks Started**: 3
- **Tasks Completed**: 0
- **Tasks in Review**: 0
- **Rework Rate**: 0%
- **Blocker Resolution Time**: Tracking 2 active

### Sprint Health Indicators
| Indicator | Status | Notes |
|-----------|--------|-------|
| Sprint Progress | 🟢 Good | On track for Week 1 goals |
| Team Collaboration | 🟢 Good | Daily standups effective |
| Blocker Resolution | 🟡 Watch | 2 external dependencies pending |
| Technical Debt | 🟢 Good | No accumulation yet |
| Documentation | 🟢 Good | Keeping pace with development |
| Capacity Utilization | 🟢 Good | 25% at Day 2 is normal |

---

## Week-by-Week Focus Areas

### Week 1 (Sep 29 - Oct 4) - Foundation
**Focus**: Scope 3 UI, EPA integration start, SSO setup
- Complete US7 UI tasks (EE-#44, #45)
- Start US6 EPA framework (T46)
- Begin US1-SSO integration
- Validate external dependencies

### Week 2 (Oct 5 - Oct 11) - Core Development
**Focus**: EPA calculations, Education dashboard core
- Complete US6 calculation engine
- Advance US15 dashboard features
- Continue SSO integration
- Start participant upload (US5)

### Week 3 (Oct 12 - Oct 21) - Integration & Polish
**Focus**: Dashboard completion, testing, ROI UI
- Complete US15 Education dashboard
- Integrate all components
- Begin US14-UI Business ROI demo
- Comprehensive testing

### Week 4 (Oct 22 - Oct 27) - Finalization
**Focus**: Bug fixes, documentation, demo prep
- Final integration testing
- Bug fixes and polish
- Documentation completion
- Sprint review preparation

---

### Communication & Sync Points
### Daily
- **8:00 AM**: Daily standup (5-10 min)
- **4:30 PM**: Update task board

### Weekly
- **Monday 8:00 PM**: Week planning & priority review
- **Wednesday 8:00 PM**: Mid-week sync & impediment review
- **Friday 3:00 PM**: Week retrospective & next week prep
- Update this document

### Client Touchpoints
- **Week 1**: Validate dependencies (majors list, SSO setup)
- **Week 2 Friday**: EPA calculations review with Keith
- **Week 3 Monday**: Education dashboard preview
- **Week 4 Friday**: Full sprint review and demonstration

