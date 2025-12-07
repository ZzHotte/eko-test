# EkoEarn - Climate-Tech Sustainability Platform
**EkoEarn** is a climate-tech platform that bridges individual sustainability actions with enterprise-level impact tracking. Through sustainability challenges, eco-coin rewards, and compliance-ready ESG reporting, EkoEarn empowers governments, businesses, and educational institutions to drive measurable environmental change while meeting global sustainability standards.


## Executive Summary  
* **Overall Success Criteria**: Deliver a prioritised Scope 3 engine, mock challenge integration, sample sector reports, and data contracts as the foundation for iterative expansion — [see full details](docs/sprint1/background/Project-Background-&-Scope.md).  
* **Sprint 1 (Aug 13 – 29)**: Aligned on product vision and scope, delivered a demo-able prototype, an initial product backlog, and core technical setup — laying the foundation for iterative development.  
* **Sprint 2 (Sep 1 – 29)**: Established database and authentication foundations, delivered role-based access control, refactored frontend to API-driven architecture, and built challenge creation with scalable data integration, and readiness for Scope 3 emissions engine.  
* **Sprint 3 (Oct 1 - 24)**: Deliver SSO integration, complete challenge CRUD with mobile sync, and implement EPA/Defra-based Scope 3 emission calculations.
* **Sprint 4 (Oct 25 – Nov 6)**: Finalized production deployment on Replit, completed comprehensive handover documentation package including user stories, system architecture, testing procedures, and client feedback roadmap, delivered final presentation and product demonstration video, and conducted formal project handover session with client validation.

## System Architecture & Workflow

Our development workflow covers branching, commits, issues/PRs, project board usage, releases, and environment setup. The system follows a layered, modular architecture to ensure scalability and maintainability.
See the following detailed docs for each area:  

- [Git Branching Strategy](docs/sprint1/development/Git-Branching-Strategy.md)  
- [Tech Setup](docs/sprint1/development/Tech-Setup-Doc.md)  
- [System, API & DB Architecture](docs/sprint2/system-architecture.md)  

![Alt text](https://res.cloudinary.com/dxkdexo4w/image/upload/v1759064920/wenqi/capstone/architecture_lr0y0y.png)


---

## Changelog  

### Sprint 1 (Aug 13 – Aug 29, 2025) 

**Key Achievements:**  
- Defined project background, stakeholder analysis, motivation model, personas, and scope documentation.  
- Completed requirements analysis: functional & non-functional requirements, user stories with acceptance criteria, AI usage records.  
- Set up development environment: GitHub repo, wiki, tech setup doc, branching strategy, workflow guidelines.  
- Produced user story map with prioritised workflows and dependencies, and outlined Sprint 2 plan.  
- Delivered prototype demo and validation video with industry partner; feedback documented in wiki.  
- Conducted sprint planning, review, retrospective, QA final check; created release tag for submission (Aug 29).  

**Detailed Timeline:**  
- Aug 13–15: Initial client meeting, requirement gathering, RACI.  
- Aug 19–21: Repo setup, Goal Model, Motivation Model, Personas, UI sketches.  
- Aug 23–25: Prototyping, backlog & user stories, client feedback session.  
- Aug 26: Story mapping, success criteria, interview summaries, agreements, review & retro.  
- Aug 27–28: Documentation finalisation, QA check.  
- Aug 29: Releas Sprint 1.   


### Sprint 2 (Sep 1 – Sep 29, 2025) 
**Key Achievements:**  
- Established database infrastructure (schema migration, ORM updates, testing), resolving mismatches and enabling future features.
- Delivered secure authentication with user login, password encryption, session management, account lockout, and password recovery flow.
- Implemented role assignment (Government / Business / Education) and routing to respective dashboards.
- Refactored frontend to remove 90%+ hardcoded data and establish API-driven architecture.
- Displayed database-backed dashboard visualizations for participant engagement and carbon reduction statistics.
- Built challenge creation MVP (name, description, dates, rewards) saving to refactored database; partial mobile sync working.
- Developed schema and router foundation for emissions calculation engine, extensible to regional standards (EPA, Defra, NGER).


**Detailed Timeline:**  
- Sep 5–11: Database schema mismatch discovered; migration & frontend refactor started.
- Sep 12–18: Database migration completed; password auth, lockout, role fetch, API integration.
- Sep 19–25: Challenge creation form, emission calculation, codebase integration.
- Sep 26: Sprint review & planning with partner; revised scope achieved (87%), Sprint 3 backlog set.
- Sep 29: Release Sprint 2.

### Sprint 3 (Oct 1 – Oct 24, 2025) 

**Key Achievements:**  
- Delivered full 15 categories of Scope 3 emissions calculator with EPA, Defra, and NGER emission factor integration, including receipt evidence upload capability.
- Completed Education sector dashboard with sustainability challenge visualization, individual notifications, and engagement metrics tracking.
- Implemented SAML 2.0-based SSO integration with provider configuration and fallback authentication flow.
- Built challenge-to-action transformation system with action lifecycle management and mobile sync capabilities.
- Developed Business ROI UI demonstration components for enterprise value tracking.

**Detailed Timeline:**  
- Oct 1–4: Scope 3 UI framework, challenge model redesign, SAML setup initiated.
- Oct 7–11: EPA calculation engine, action lifecycle implementation, SSO configuration completed.
- Oct 14–21: Education dashboard features finalized, Business ROI UI demo developed.
- Oct 22–24: Final bug fixes, documentation updates, sprint review with client validation.
- Oct 24: Release Sprint 3.

### Sprint 4 (Oct 25 – Nov 6, 2025)

**Key Achievements:**  
- Deployed production environment on Replit cloud platform with live URL access and environment configuration.
- Completed comprehensive handover documentation covering user story completion (18 stories), functional area workflows, system architecture mapping, database schema, and API catalog.
- Documented testing strategy with automated test frameworks, UAT procedures, bug resolutions, and known issues list for future development.
- Compiled client feedback summary with operational clarification questions and prioritized future development roadmap (P0/P1/P2).
- Prepared technical setup guide for local development and cloud deployment with credential access information.
- Delivered final presentation slides covering problem statement, solution architecture, and implementation highlights.
- Published final product demonstration video showcasing all implemented features across authentication, emissions calculation, challenge management, and ESG reporting.
- Conducted formal handover session with client, confirming access to all credentials, deployment resources, and documentation.

**Detailed Timeline:**  
- Oct 25–28: Production deployment finalization, environment variable configuration, live testing validation.
- Oct 29–Nov 2: Handover documentation preparation across six core sections, technical architecture consolidation, API reference completion.
- Nov 3–4: Final presentation development, product demo video recording and editing, client feedback integration.
- Nov 5: QA review of handover package, credential verification, deployment access confirmation.
- Nov 6: Final presentation delivery, formal client handover session, Release Sprint 4.

---

## Documentation Overview
### Sprint1

| Category       | File | Summary |
|----------------|------|---------|
| **Background** | [Project Background & Scope](docs/sprint1/background/Project-Background-&-Scope.md) | Defines client, project motivation, expected impact, and feasibility; addresses compliance gaps and sector-specific needs. |
|                | [Stakeholder Analysis & RACI Matrix](docs/sprint1/background/Stakeholder-Analysis-&-RACI-Matrix.md) | Identifies core stakeholders (founder, tutor, team, regulators, institutions, users) and assigns responsibilities through RACI, ensuring accountability. |
|                | [DO BE FEEL & Motivation Model](docs/sprint1/background/DO-BE-FEEL-&-Motivation-Model.md) | Captures what key user groups need to *do, be, and feel*; links motivations and frustrations to user stories and policy goals. |
|                | [User Personas](docs/sprint1/background/User-Personas.md) | Defines representative end users with detailed goals, motivations, and pain points; links user behaviors to system features and user stories. |
|                | [Interview Notes & Research Summaries](docs/sprint1/background/Interview-Notes-&-Research-Summaries.md) | Summarises industry partner interviews and ESG/Scope 3 research; provides regulatory context (EPA, Defra, NGER) and methodological approaches. |
| **Requirements** | [User Stories](docs/sprint1/requirements/User-Stories.md) | Documents functional and non-functional requirements via structured user stories; covers login, role assignment, Scope 3, challenges, reporting. |
|                | [Goal Model & FR/NFR Analysis](docs/sprint1/requirements/Goal-Model.md) | Breaks down overall project goals into FR/NFR and sub-goals; includes sector-specific adaptability, compliance-ready reporting, and challenge management. |
|                | [AI Usage](docs/sprint1/requirements/AI-Usage.md) | Provides transparency on AI-assisted contributions, recording prompts, outputs, and refinements across research, documentation, and planning. |
| **User Story Map** | [User Story Mapping](docs/sprint1/user-story-map/User-Story-Mapping.md) | Maps epics, tasks, and user stories across sprints; groups workflows, identifies dependencies, and sets Sprint 2–3 development steps. |
|  | [Sprint 2 Planning](docs/sprint1/user-story-map/Sprint-2-Planning.md) | Defines sprint goal & dates, backlog, story-point estimation approach, prioritising key stories, detailed task breakdown, dependencies & risks, sprint commitments, and coordination cadence. |
| **Validation** | [Client Feedback Log](docs/sprint1/validation/Client-Feedback-Log.md) | Records prototype validation with industry partner, including the [industry partner validation video link](https://www.youtube.com/watch?v=CH6Nk7BMR9E); confirms dashboards and Scope 3 engine as solid foundation; documents takeaways. |
|                | [Decision Log](docs/sprint1/validation/Decision-Log.md) | Logs key project decisions (scope, roles, sprint planning), ensuring traceability and alignment across the team. |


### Sprint2

| Category       | File | Summary |
|----------------|------|---------|
| **Agile Task & Progress Management** | [Agile task & Progress Mgmt](docs/sprint2/sprint2_agile_task_progress_management.md) | Maintains backlog with tasks estimated, assigned, and tracked across workflow lanes. Dependencies analysed and documented. |
| **Sprint Review & Planning with Industry Partners** |  [Sprint 2 Review](docs/sprint2/sprint2-section3-sprint-review.md) | Documents sprint review with partner feedback, demo highlights, and scope changes. Outlines next-sprint actions and alignment with priorities. |
|  |  [Sprint 3 Planning](docs/sprint2/sprint3_planning.md) | Structured planning for Sprint 3 with backlog, estimations, capacity, and risks. Defines success metrics and commitments |
| **Code Review & Quality Assurance** | [Password Authentication Implementation](docs/sprint2/code-review/code_review_authentication.md) | Evaluates login, password handling, and recovery flow with applied improvements. |
|  | [Google SSO Integration in Authentication System](docs/sprint2/code-review/code_review_auth_sso.md) | Reviews SSO/auth flow for security and compliance, noting issues and fixes. |
|  | [Scope 3 Emissions Calculation Engine](docs/sprint2/code-review/code_review_scope3_emissions.md) | Checks emission calculator design and accuracy, with feedback integration. |
| **Product Demonstration & Deployment** | [Demo Video](https://youtu.be/a0VOXpuN2Tg) | Sprint 2 demo covering current status and key feature development progress. |
|                | [Schema Difference Analysis](docs/sprint2/schema_diff_analysis.md) | Records schema differences, migration steps, risks, and final recommendation |
| **Feedback from Previous Sprint** | [Feedback Reactions](docs/sprint2/feedback_reactions.md) | Summarises Sprint 1 feedback and documents how it was addressed in Sprint 2 through improved tasks, documentation, and planning. |


### Sprint3

| Category       | File | Summary |
|----------------|------|---------|
| **Agile Task & Progress Management** | [Sprint 3 Agile Progress Management](docs/sprint3/Sprint-3-Agile-Progress-Management.md) | Tracks real-time task progress, blockers, and team coordination. Documents sprint burndown metrics, velocity tracking, and weekly focus areas across 4-week sprint duration. |
| **Sprint Review & Planning with Industry Partners** | [Sprint 3 Review](docs/sprint3/Sprint-3-Review.md) | Documents sprint review with partner feedback, demo highlights of development feature achievements and final delivery plannings. |
|  | [Sprint 3 Retrospective](docs/sprint3/Sprint-3-Retrospective.md) | Captures team reflections on sprint process, identifies improvement areas, and documents lessons learned for Sprint 4 planning. |
|  | [Sprint 4 Planning](docs/sprint3/Sprint-4-Planning.md) | Structured planning for final sprint with handover focus. Defines deliverables, documentation requirements, and client transition. |
| **Code Review & Quality Assurance** | [Auto-Testing Strategy & Procedures](docs/sprint3/Auto-Testing-Strategy-Procedures.md) | Defines automated testing framework, unit test coverage strategy, and continuous integration procedures for code quality assurance. |
|  | [User Acceptance Testing Procedures](docs/sprint3/User-Acceptance-Testing-Procedures.md) | Documents UAT methodology, test scenarios for Scope 3 calculator and Education dashboard, and acceptance criteria validation process. |
|  | [Sprint 3 Testing](docs/sprint3/Sprint-3-Testing.md) | Consolidates automated and manual testing results with coverage reports and UAT feedback. |
|  | [Sprint 3 Code Review](docs/sprint3/Sprint-3-Code-Review.md) | Comprehensive code review covering Scope 3 emissions engine, SSO integration, and dashboard components with quality feedback and improvements. |
| **Ethical Considerations** | [Ethical Considerations](docs/sprint3/Ethical-Considerations.md) | Addresses ethical implications of sustainability data collection, user privacy in challenge tracking, and responsible AI usage in platform features. |
| **Cyber Security Considerations** | [Cyber Security Considerations](docs/sprint3/Cyber-Security-Considerations.md) | Documents security measures for SSO implementation, data encryption standards, and vulnerability assessments for user data protection. |
| **Product Demonstration & Deployment** | [Demo Video](https://youtu.be/IIyUI1K28LE) | Sprint 3 demo showcasing Enhanced SSO authentication flow, Notification System, Challenge Visualisation and Emissions calculator. |

### Sprint4

| Category       | File | Summary |
|----------------|------|---------|
| **Project Handover Overview** | [Handover Summary](docs/sprint4/Handover-Summary.md) | Comprehensive overview of project completion status, deployment verification, testing outcomes, credential access, and deliverables summary for smooth team transition. |
| **User Story Completion** | [User Story Summaries, Development Scope, and Usage Workflow](docs/sprint4/User-Stories-Handover.md) | Complete user story completion tracking (US01-US18), functional area implementation details, and step-by-step usage workflows for each feature module. |
| **Related Technical Architecture** | [System Architecture, API, and Database Overview](docs/sprint4/Architecture-Handover.md) | Technical reference mapping functionality to components, system architecture layers, database schema relationships, and comprehensive API endpoint catalog. |
| **Final Testing** | [Testing and Quality Assurance](docs/sprint4/Testing-Handover.md) | Automated testing strategy, UAT procedures, test coverage metrics, bug resolution summary, known issues list, and testing recommendations for future development. |
| **Client Engagement** | [Client Feedback and Future Development Roadmap](docs/sprint4/Feedback-Handover.md) | Client feedback summary, operational clarification questions for future enhancement, and prioritized development roadmap (P0/P1/P2) with recommended next steps. |
| **Deployment & Setup** | [Tech Setup, Deployment and Credentials Access Information](docs/sprint4/Deployment-Handover.md) | Local development setup instructions, cloud deployment configuration on Replit, environment variable management, and credential access guidelines with troubleshooting support. |
| **Role & Authentication Architecture** | [Role Management Guide](docs/sprint4/Role-Management.md) | Detailed instructions for adding new roles and managing access permissions, including database schema modifications, frontend/backend guard implementation, and best practices for role-based access control. |
|  | [Authentication & Authorization Architecture](docs/sprint4/Authentication-Authorization.md) | Comprehensive analysis of authentication and authorization control mechanisms, including JWT session management, three-layer guard system, security measures, and route protection examples. |
| **Data Reference** | [Challenge Creation Demo List](docs/sprint4/challenge_creation_demo_list.csv) | Sample challenge data for testing challenge creation workflows and bulk participant enrollment functionality. |
|  | [Scope 3 Emission Factors](docs/sprint4/scope3_emission_factors.csv) | Complete emission factor dataset (97 entries) covering 15 Scope 3 categories with EPA 2024, DEFRA 2023, and NGER 2024 compliance factors for emissions calculation engine. |
| **Final Presentation** | [Final Presentation Slides](docs/sprint4/COMP90082%20Final%20Presentation.pdf) | Comprehensive project presentation covering problem statement, solution architecture, technical implementation, demo walkthrough, and future roadmap for stakeholder review. |
| **Product Demonstration** | [Final Product Demo](https://youtu.be/jdvlsevU2j4) | Complete demonstration video showcasing all implemented features including SSO authentication, Scope 3 calculator, challenge management, sector-adaptive dashboards, and ESG reporting capabilities. |

---


## Team

- **PO**: Zichen Xu  
- **SM**: Wenqi Zhang  
- **Tech**: Yuang Pan / Yuchen Ni  
- **QA**: Xiaoxuan Bi

---

## Contribution

We welcome contributions to EkoEarn! This project is part of the University of Melbourne's COMP90082 Capstone Project.

### How to Contribute

1. Fork the repository and create a feature branch
2. Follow our development guidelines in the `docs/` folder or Wiki
3. Ensure changes align with project goals and user stories
4. Submit a pull request with appropriate tests and documentation

### Areas for Contribution

- Sustainability features and carbon calculation algorithms
- Data visualization and dashboard analytics
- Technical improvements and security enhancements
- Documentation and testing improvements
- UI/UX design enhancements

### Development Standards

Follow TypeScript best practices, include tests for new features, update documentation for API changes, and ensure compliance with sustainability standards (GHG Protocol, EPA, DEFRA, NGER).

*Thank you for helping us build a more sustainable future through technology!*
