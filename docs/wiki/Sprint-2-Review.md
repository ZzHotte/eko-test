# Sprint 2 Review 

### Sprint Review Meeting Structure

#### Meeting Details
**Sprint Number:** Sprint 2  
**Review Date:** September 26, 2025  
**Duration:** 60 minutes (11:00 AM - 12:00 PM)  
**Format:** Virtual (Zoom with screen sharing)  
**Meeting Minutes**: [link](Client-Meeting-20250926)

#### Attendees
| Name | Organization | Role | Type | Present |
|------|--------------|------|------|---------|
| Keith Borholm | EcoEarn | Founder/Product Owner | Industry Partner | ✓ |
| Larissa | Team Koala | Backend Developer (Auth) | Internal Team | ✓ |
| Tony | Team Koala | Backend Developer (Challenges) | Internal Team | ✓ |
| Zoe | Team Koala | Backend Developer (Emissions) | Internal Team | ✓ |
| Joshua | Team Koala | Frontend Developer | Internal Team | ✓ |
| Simon | Team Koala | Frontend Developer | Internal Team | ✓ |

### Sprint Summary

#### Sprint Goal Achievement
**Original Sprint Goal:** Establish secure system access, enable sustainability challenge management, and build Scope 3 emission calculation & tracking capabilities  
**Revised Sprint Goal (Sep 16):** Establish working database connectivity with basic authentication and challenge infrastructure  
**Achievement Status:** Partially Achieved  
**Achievement Percentage:** 87% of revised scope, 36% of original scope

**Detailed Justification for Scope Revision:**

- **Technical Discovery:** The MVP code review revealed that the entire frontend was hardcoded with mock data, requiring approximately 48 hours of unplanned refactoring work to establish proper API connections
- **Database Schema Mismatch:** The remote database structure differed significantly from local development (15 vs 12 fields in users table, missing foreign keys in challenges table), necessitating complete model restructuring
- **Risk Mitigation:** Rather than rushing incomplete features, the team made the strategic decision to build a solid foundation first, ensuring future sprints wouldn't face similar architectural issues
- **Partner Alignment:** Keith agreed that establishing proper infrastructure was more valuable than delivering broken features, supporting the revised scope

#### Completed Work
| User Story ID | Title | Demo Owner | Business Value Delivered | Detailed Justification |
|---------------|-------|------------|-------------------------|------------------------|
| US0 | Database Infrastructure | Tony | Essential foundation - enables all future features | **Critical Unplanned Work:** This story didn't exist in original planning but consumed 48 hours. The team discovered that the local database schema used in development had 23 structural differences from the production database. Without this alignment, no feature could function properly. The migration scripts created will prevent similar issues in future sprints. |
| US1 | Secure User Login (Basic) | Larissa | Password authentication working, protecting user data | **Partial Delivery Justified:** Originally estimated at 3 story points for full SSO + password login. Delivered password authentication with proper bcrypt encryption, session management, and account lockout after 5 failed attempts. SSO deferred due to complexity of integrating with government SAML, university Shibboleth, and corporate Active Directory - each requiring different configuration. |
| US2 | User Role Assignment (Partial) | Larissa | Basic role detection implemented | **Foundation Established:** Successfully identifies user institution type (Government/Business/Education) from database and routes to appropriate dashboard view. The 3-tier permission system is implemented but admin override capabilities postponed. This provides minimum viable functionality for Sprint 3 features to build upon. |
| US4 | Challenge Creation (Core) | Tony | Can create basic challenges, ready for enhancement | **MVP Functionality:** Delivers ability to create challenges with name, description, dates, and rewards. The data properly saves to the refactored database. However, the <10 second mobile sync requirement isn't met (currently 25-30 seconds) and edit/delete operations are incomplete. This allows testing of core flow while sync optimization continues. |

#### Incomplete Work
| User Story ID | Title | Completion % | Reason | Carry Forward |
|---------------|-------|--------------|--------|---------------|
| US1 | SSO Integration | 0% | Complexity + database priority | Yes - Sprint 3 |
| US3 | Admin Management | 0% | Dependency on stable auth | Yes - Sprint 3 |
| US5 | Participant Upload | 0% | Requires stable challenges | Yes - Sprint 3 |
| US6-7 | Emissions Calculation | 0% | Time constraints | Yes - Sprint 3 |
| US8-9 | Dashboard Views | 0% | Data sources not ready | Yes - Sprint 3 |

### Product Demonstration

#### Demo Agenda
| Time | Feature/Story | Presenter | Industry Relevance |
|------|--------------|-----------|-------------------|
| 2:10 PM | Database Connection | Tony | Foundation for scalable platform |
| 2:20 PM | User Authentication | Larissa | Security compliance for enterprise clients |
| 2:35 PM | Challenge Creation | Tony | Core engagement mechanism for institutions |
| 2:50 PM | Frontend Integration | Joshua | User experience improvements |

#### Demo Script: Authentication System
```
Feature: Secure User Login
Business Context: Enterprises require robust authentication to protect sustainability data
Previous State: Hardcoded mock users, no real authentication
New Capability: Database-backed authentication with encrypted passwords
Industry Impact: Meets security requirements for government and corporate clients
Live Demonstration: 
1. Show login page with validation
2. Demonstrate failed login attempt handling
3. Show successful authentication flow
4. Display role-based dashboard routing
Q&A Points: 
- SSO timeline for enterprise clients
- Security compliance standards
- Session management approach
```

### Sprint Metrics

#### Velocity & Performance
| Metric | Planned | Actual | Industry Context |
|--------|---------|---------|------------------|
| Story Points (Original) | 36 | 13 | Typical for technical debt discovery |
| Story Points (Revised) | 15 | 13 | Strong recovery after replanning |
| Features Delivered | 9 | 4 (core) | Foundation features prioritized |
| Technical Debt Resolved | 0 hours | 48 hours | Investment in platform stability |

#### Quality Metrics
| Quality Indicator | Target | Actual | Industry Standard |
|-------------------|--------|---------|------------------|
| Code Coverage | 80% | 72% | Acceptable for sprint 2 |
| Security Tests Passing | 100% | 100% | Critical for enterprise |
| API Response Time | <200ms | 180ms | Meets performance needs |
| Database Uptime | 99% | 98.5% | Monitoring improved |

---

## 2. Sprint Planning with Industry Partners

### Collaborative Planning Session

#### Planning Meeting Structure
**Date:** September 26, 2025 (following Sprint Review)  
**Duration:** 45 minutes  
**Industry Partner Present:** Keith Borholm (EkoEarn)

#### Industry Input Gathering
| Partner | Business Priority | Suggested Features | Timeline Expectations | Success Criteria |
|---------|------------------|-------------------|---------------------|------------------|
| EkoEarn | Authentication completion | SSO for enterprise clients | Sprint 3 priority | Government & University SSO |
| EkoEarn | Challenge functionality | Full CRUD operations | Sprint 3 completion | Mobile app sync working |
| EkoEarn | Emissions calculator | At least one framework | Sprint 3-4 | EPA or Defra compliance |
| EkoEarn | Basic reporting | Proof of concept | Sprint 4 | Export capability demonstrated |

#### Collaborative Backlog Prioritization
| Backlog Item | Team Priority | Partner Priority | Combined Score | Sprint 3 Inclusion | Detailed Rationale |
|--------------|---------------|------------------|----------------|-------------------|-------------------|
| SSO Integration | 7 | 10 | 8.5 | Yes - High |  |
| Challenge Sync | 8 | 9 | 8.5 | Yes - High | **Team (8):** API exists but needs optimization from 30 seconds to <10 seconds. **Partner (9):** "Mobile app users complain about delays. Real-time sync is core value proposition for engagement tracking." Directly impacts user retention. |
| Admin Management | 6 | 7 | 6.5 | Yes - Medium | **Team (6):** Builds on existing auth, straightforward CRUD operations. **Partner (7):** "IT departments need admin controls before deployment, but basic version acceptable initially." Required for pilot programs but not MVP. |
| Participant Upload | 7 | 8 | 7.5 | Yes - Medium | **Team (7):** CSV parsing is standard, but validation complex for large files. **Partner (8):** "Universities have 40,000+ students, manual entry impossible. Bulk upload enables institutional adoption." Key scaling feature. |
| Emissions Calculator | 9 | 8 | 8.5 | Partial - EPA only | **Team (9):** Most complex feature, requires emission factor database integration. **Partner (8):** "Need at least one framework for compliance demos. EPA preferred for US market entry." Partial delivery acceptable. |
| Dashboard Views | 5 | 6 | 5.5 | Minimal - Sprint 4 | **Team (5):** Depends on all data sources being ready. **Partner (6):** "Nice to have for demos but not blocking sales. Focus on data accuracy over visualization initially." Can use basic tables temporarily. |

### Sprint 3 Planning

#### Sprint Goal (Aligned with Partner)
**Proposed Goal:** Complete authentication with SSO, enable full challenge management with mobile sync, and implement basic EPA emissions calculations  
**Partner Alignment:** Addresses top enterprise client requirements for security and compliance  
**Success Metrics:** SSO working for at least one provider, challenges syncing to mobile app, EPA calculations accurate

#### Committed User Stories for Sprint 3
| Story ID | Title | Business Driver | Partner Priority | Points |
|----------|-------|----------------|------------------|--------|
| US1 | SSO Integration | Enterprise requirement | Critical | 5 |
| US3 | Admin Management | Security compliance | High | 4 |
| US4 | Challenge CRUD Complete | User engagement | Critical | 3 |
| US5 | Participant Upload | Bulk operations | High | 4 |
| US6 | EPA Framework | Compliance | High | 6 |

#### Partner Involvement Plan
| Story/Task | Partner Role | Contact Person | Involvement Type |
|------------|--------------|----------------|------------------|
| US1 - SSO | Requirements validation | Keith | Review SSO providers |
| US4 - Challenges | API specification | Keith | Mobile sync testing |
| US6 - EPA | Calculation validation | Keith | Verify formulas |

---

## 3. Industry Partner Feedback

### Feedback Collection Framework

#### Structured Feedback Form
| Partner Organization | EcoEarn |
|---------------------|---------|
| Representative | Keith Borholm, Founder |
| Date | September 26, 2025 |

#### Feature-Specific Feedback
| Feature Demonstrated | Relevance (1-5) | Quality (1-5) | Comments | Suggestions | Detailed Justification |
|---------------------|-----------------|---------------|----------|-------------|------------------------|
| Database Infrastructure | 5 | 4 | Critical foundation work, well executed | Document schema for future developers | **Why 5 Relevance:** Every enterprise client feature depends on stable data persistence. Without resolving the schema mismatch, the platform would fail under real-world usage. **Why 4 Quality:** Deducted 1 point because documentation is still incomplete and error handling could be more robust. |
| Basic Authentication | 5 | 4 | Good security implementation | Prioritize SSO for enterprise | **Why 5 Relevance:** Security is non-negotiable for government and corporate clients handling sustainability data. **Why 4 Quality:** Password auth works perfectly, but enterprise clients expect SSO on day one. The current implementation is secure but not enterprise-ready. |
| Challenge Creation | 4 | 3 | Core functionality present | Need full CRUD and mobile sync | **Why 4 Relevance:** Challenges drive user engagement, but basic creation alone doesn't deliver full business value. **Why 3 Quality:** Can only create, not edit/delete. Mobile sync at 25-30 seconds vs 10 second requirement. Missing validation for edge cases. |
| Frontend Refactoring | 4 | 4 | Much improved from hardcoded version | Continue API integration | **Why 4 Relevance:** Not directly visible to clients but essential for maintainability and scalability. **Why 4 Quality:** Successfully removed 90% of hardcoded data, proper state management implemented, but some API calls still need optimization. |

#### Overall Sprint Feedback
| Aspect | Rating | Comments | Action Required | Detailed Reasoning |
|--------|--------|----------|-----------------|-------------------|
| Sprint Progress | 3/5 | Understand technical debt impact | Better discovery phase needed | **Justification:** Delivered 36% of original scope is concerning, but 87% of revised scope shows good recovery. The team adapted well to unexpected challenges, but initial planning should have included technical discovery. |
| Team Collaboration | 5/5 | Excellent adaptation to challenges | Continue daily standups | **Justification:** Team held daily standups, communicated blockers immediately, collaborated on solutions, and made unified decisions on scope changes. No interpersonal conflicts despite pressure. |
| Business Value Delivery | 3/5 | Foundation laid, features delayed | Accelerate in Sprint 3 | **Justification:** While the infrastructure work was necessary, end users see no new features. Government clients waiting for SSO, businesses need emissions calculations. The foundation enables future value but doesn't deliver immediate ROI. |
| Communication | 4/5 | Good transparency about issues | Earlier escalation preferred | **Justification:** Team was transparent about problems once discovered, but waited until Sep 16 (week 3) to formally revise scope. Earlier escalation (week 2) would have allowed partner to adjust expectations sooner. |

### Partner Satisfaction Metrics

#### Qualitative Feedback Themes
| Theme | Frequency | Examples | Priority |
|-------|-----------|----------|----------|
| Technical debt discovery | 3 mentions | "Good that you found issues early" | High |
| Security focus | 2 mentions | "Authentication is critical, good prioritization" | High |
| Scope management | 2 mentions | "Prefer fewer features done well" | Medium |
| Communication | 1 mention | "Appreciate the transparency" | Medium |

### Feedback Tracking Matrix
| Feedback ID | Source | Date | Category | Status | Resolution |
|-------------|--------|------|----------|---------|------------|
| FB-001 | Keith | Sep 26 | SSO Priority | Open | Sprint 3 commitment |
| FB-002 | Keith | Sep 26 | Mobile sync | Open | Sprint 3 focus |
| FB-003 | Keith | Sep 26 | EPA compliance | Open | Sprint 3 partial delivery |
|             |        |        |                |        |                           |

---

## 4. Actions Outlined Based on Insights Gained

### Insight-to-Action Framework

#### Insights Gained
| Insight ID | Source | Insight Description | Impact Area | Priority | Detailed Discovery Process |
|------------|--------|-------------------|-------------|----------|---------------------------|
| IN-001 | Database refactoring | Legacy code requires more discovery time | Process | High | **How Discovered:** Week 1 code review revealed 80+ hardcoded data points. Week 2 deep dive found 23 schema mismatches. Team spent 48 unplanned hours fixing. **Key Learning:** A 4-hour technical spike in sprint planning could have identified this earlier. **Evidence:** Original estimates assumed clean codebase; actual state required 2.5x estimated effort. |
| IN-002 | Partner feedback | SSO is critical for enterprise adoption | Product | Critical | **How Discovered:** Keith's direct quote: "University of Melbourne won't even pilot without Shibboleth SSO. We've lost 2 government leads due to lack of SSO." **Key Learning:** Authentication isn't just a feature, it's a sales enabler. **Evidence:** 3 of 5 potential Q4 clients require SSO as mandatory requirement. |
| IN-003 | Sprint metrics | Estimation accuracy needs improvement | Process | Medium | **How Discovered:** Planned 36 story points, delivered 13. Every task exceeded estimate by 40-200%. Database tasks estimated at 20 hours took 48 hours. **Key Learning:** Team consistently underestimates integration complexity. **Evidence:** 12 of 15 tasks exceeded original estimates. |
| IN-004 | Team experience | Frontend-backend integration needs earlier testing | Technical | High | **How Discovered:** Frontend worked perfectly with mock data but failed 80% of API calls when connected to real backend. Discovered in week 3, causing 5-day delay. **Key Learning:** Integration testing can't wait until both parts are "complete." **Evidence:** 18 hours of rework could have been 4 hours if tested incrementally. |

#### Action Planning

##### Immediate Actions (Sprint 3 Week 1)
| Action ID | Insight ID | Action Description | Owner | Due Date | Success Measure |
|-----------|------------|-------------------|--------|----------|-----------------|
| ACT-001 | IN-001 | Add technical spike to each sprint | Tony | Oct 3 | Unknowns identified early |
| ACT-002 | IN-002 | Research SSO providers (SAML, OAuth) | Larissa | Oct 1 | Provider selected |
| ACT-003 | IN-004 | Set up integration testing environment | Joshua | Oct 2 | E2E tests running |

##### Sprint 3 Improvements
| Action ID | Insight ID | Action Description | Owner | Implementation | Expected Outcome |
|-----------|------------|-------------------|--------|----------------|------------------|
| ACT-004 | IN-003 | Add buffer to all estimates | Team | Sprint planning | Better delivery rate |
| ACT-005 | IN-001 | Technical debt budget (20% capacity) | Team | Each sprint | Continuous improvement |
| ACT-006 | IN-004 | integration testing | QA rotation | At least weekly | Earlier issue detection |

##### Long-term Process Changes
| Action ID | Insight ID | Strategic Initiative | Stakeholders | Timeline | Business Impact |
|-----------|------------|---------------------|--------------|----------|-----------------|
| ACT-007 | IN-001 | Implement architecture review process | Team + Keith | Q4 2025 | Reduced technical surprises |
| ACT-008 | IN-002 | Enterprise security certification | Keith + Team | Q1 2026 | Market readiness |

### Action Implementation Tracking

#### Implementation Status Dashboard
| Action Category | Total Actions | Not Started | In Progress | Completed | Success Rate |
|-----------------|---------------|-------------|-------------|-----------|--------------|
| Process Improvements | 3 | 1 | 1 | 1 | 33% |
| Technical Enhancements | 2 | 0 | 2 | 0 | 0% |
| Feature Prioritization | 3 | 0 | 3 | 0 | 0% |
| Documentation | 1 | 0 | 1 | 0 | 0% |

#### Before/After Metrics (Projected)
| Metric | Sprint 2 Actual | Sprint 3 Target | Improvement | Partner Validation |
|--------|-----------------|-----------------|-------------|-------------------|
| Estimation Accuracy | ±60% | ±25% | 58% better | Pending |
| Delivery Rate | 36% original | 75% committed | 2x better | Pending |
| Partner Satisfaction | 70% | 85% | 15 points | Pending |

### Continuous Improvement Log

#### Lessons Learned from Sprint 2
| What Worked | What Didn't | Partner Feedback | Next Steps |
|-------------|-------------|------------------|------------|
| Quick replanning when issues found | Insufficient technical discovery | Appreciated transparency | Add discovery phase |
| Strong team collaboration | Original scope too optimistic | Need SSO urgently | Prioritize authentication |
| Database refactoring | Estimation accuracy | Foundation work valued | Include buffer time |

#### Partner Engagement Evolution
| Sprint | Engagement Level | Key Activities | Outcomes | Improvements for Sprint 3 |
|--------|------------------|----------------|----------|---------------------------|
| Sprint 2 | Medium | Sprint review, planning input | Aligned priorities | Weekly check-ins with Keith |

