# Sprint 3 - Ethical Risk Identification and Management

## Ethical Risk Assessment Framework

### Risk Rating Scale

**Likelihood of Occurrence:**
- 1 = Very Low (0-10% chance)
- 2 = Low (11-30% chance)
- 3 = Medium (31-50% chance)
- 4 = High (51-75% chance)
- 5 = Very High (76-100% chance)

**Potential Severity:**
- 1 = Minimal (Minor inconvenience, easily resolved)
- 2 = Low (Limited impact, manageable consequences)
- 3 = Medium (Noticeable impact, requires intervention)
- 4 = High (Significant impact, serious consequences)
- 5 = Critical (Severe impact, lasting damage to stakeholders or reputation)

**Risk Score = Likelihood × Severity**
- 1-4: Low Risk (Monitor)
- 5-9: Medium Risk (Manage actively)
- 10-15: High Risk (Immediate action required)
- 16-25: Critical Risk (Escalate to senior management)

---

## Sprint 3 Ethical Risks

| # | Ethical Issue | Primary Risk Type | Likelihood (1-5) | Severity (1-5) | Risk Score | Ethical Management Approaches |
|---|---------------|-------------------|------------------|----------------|------------|-------------------------------|
| **1** | **"Rush job" – Delivering low quality product to meet sprint deadlines** | Team | 4 | 3 | 12 (High) | • Arrange client meeting to explain time limitations and renegotiate scope<br>• Speak to mentor about what features can be sacrificed or moved to Sprint 4<br>• Concentrate on delivering one key feature (configurable dashboard) at high quality rather than attempting all features<br>• Implement 20% time buffer for quality assurance<br>• Document technical debt for post-sprint resolution |
| **2** | **AI tool dependency – Over-reliance on AI-generated code without proper validation** | Tech / Team | 4 | 3 | 12 (High) | • Mandate human review for all AI-generated code before merge<br>• Document all AI tool usage with prompts and validation steps<br>• Test all AI-generated code with comprehensive unit tests<br>• Verify security implications of AI suggestions (especially authentication/authorization)<br>• Create AI usage guidelines defining appropriate and inappropriate use cases<br>• Maintain team skill development through code review discussions<br>• Never deploy AI-generated code directly to production without testing |
| **3** | **Emissions data accuracy – Incorrect emission factors could mislead institutions about their environmental impact** | Tech / Other | 3 | 4 | 12 (High) | • Use only verified emission factors from EPA, DEFRA, NGER databases<br>• Implement data validation to flag unrealistic values (outlier detection)<br>• Display emission factor source and last updated date in UI<br>• Add calculation audit trail showing formula and factors used<br>• Provide disclaimer about calculation methodology and limitations<br>• Schedule quarterly emission factor database updates<br>• Allow manual override with required justification and approval workflow |
| **4** | **Scope creep pressure from client – Client may request additional features mid-sprint** | Team / Other | 4 | 3 | 12 (High) | • Maintain clear sprint scope documentation shared with client<br>• Use change request process for any mid-sprint additions<br>• Communicate impact of scope changes on timeline and quality<br>• Defer non-critical requests to Sprint 4 backlog<br>• Document all client requests with priority and effort estimates<br>• Hold firm on sprint commitment while being transparent about trade-offs<br>• Schedule mid-sprint checkpoint to address concerns early |
| **5** | **Bias in ROI calculations – ROI calculator may favor certain project types or exclude relevant costs** | Tech / Other | 3 | 3 | 9 (Medium) | • Validate ROI formulas with financial experts and sustainability professionals<br>• Clearly document assumptions and limitations in calculator<br>• Include disclaimer that ROI is estimated and not financial advice<br>• Allow customization of discount rates and time horizons<br>• Consider social and environmental benefits beyond financial returns<br>• Provide transparent calculation breakdowns showing all factors<br>• Test calculator with diverse project types to identify bias |
| **6** | **Burnout risk – Team working excessive hours to meet Sprint 3 deadlines** | Team | 3 | 3 | 9 (Medium) | • Monitor team working hours and flag overtime patterns<br>• Enforce "no work after hours" policy except emergencies<br>• Encourage regular breaks and time off<br>• Reduce scope if necessary to maintain sustainable pace<br>• Rotate on-call duties fairly across team members<br>• Check in with team members individually about workload<br>• Celebrate achievements and maintain team morale |
| **7** | **Conflict of interest – Team members' personal connections with competitors or stakeholders** | Team / Other | 1 | 3 | 3 (Low) | • Require disclosure of any potential conflicts at project start<br>• Establish confidentiality agreements for all team members<br>• Restrict access to sensitive client information on need-to-know basis<br>• Monitor for unusual data access patterns<br>• Include conflict of interest clause in contractor agreements<br>• Regular ethics training on confidentiality obligations |

---

## Detailed Risk Analysis and Mitigation Plans

### Risk #1: "Rush Job" – Quality vs. Deadline Pressure

**Context:**
Sprint 3 includes significant features (Scope 3 calculator, evidence upload, dashboard development) with aggressive timelines. Client feedback indicates preference for polished demo over production completeness, creating tension between speed and quality.

**Why This is an Ethical Issue:**
- **Professional Responsibility:** Delivering substandard work violates professional ethics and harms client
- **User Impact:** Poor quality code leads to bugs, security vulnerabilities, and poor user experience
- **Reputation Risk:** Low-quality product damages team and institution reputation
- **Long-term Cost:** Technical debt creates maintenance burden and future rework

**Mitigation Strategy:**

**Before Sprint:**
1. **Scope Negotiation Meeting (Week 0)**
   - Present realistic timeline for all features with quality standards
   - Identify MVP (Minimum Viable Product) vs. nice-to-have features
   - Get client buy-in on prioritization and trade-offs
   - Document agreed scope in sprint planning document

2. **Mentor Consultation (Week 0)**
   - Review sprint plan with mentor/technical advisor
   - Identify features that can be deferred to Sprint 4
   - Get guidance on quality standards and acceptable shortcuts
   - Discuss demo logic vs. production implementation trade-offs

**During Sprint:**
1. **Focus on Quality for Core Features**
   - Prioritize: Configurable dashboard, Scope 3 calculator, Evidence upload
   - Implement comprehensive testing for these features (target 85%+ coverage)
   - Conduct thorough code reviews with security focus
   - Defer: Advanced analytics, AI features, complex integrations

2. **20% Time Buffer Implementation**
   - Reserve final 2 days of sprint for bug fixing and polish
   - Schedule buffer time for unexpected complexity
   - Use buffer for code review improvements and refactoring

3. **Weekly Quality Checkpoints**
   - Day 3: Feature completion review, identify delays early
   - Day 7: Demo to client, gather feedback, adjust scope if needed
   - Day 10: Final QA, fix critical bugs only

**After Sprint:**
1. **Technical Debt Documentation**
   - Document all shortcuts taken and why
   - Create backlog items for post-sprint cleanup
   - Prioritize debt resolution in Sprint 4 planning

2. **Retrospective Discussion**
   - Discuss team's comfort with quality delivered
   - Identify process improvements for Sprint 4
   - Celebrate successes while acknowledging compromises

**Success Metrics:**
- Zero critical bugs in core features at sprint end
- Test coverage ≥80% for new code
- All PRs reviewed by at least 2 team members
- Client satisfaction rating ≥4/5
- Technical debt documented and prioritized

### 

---

### Risk #2: AI Tool Dependency

**Context:**
Sprint 3 heavily leverages AI tools (Cursor, GitHub Copilot, ChatGPT) for code generation, type definitions, and calculations. Team must balance efficiency gains with quality and security concerns.

**Why This is an Ethical Issue:**
- **Code Quality:** AI may generate suboptimal or insecure code
- **Security Risks:** AI-generated auth/crypto code may have vulnerabilities
- **Learning Impact:** Over-reliance reduces team skill development
- **Accountability:** Who is responsible when AI-generated code fails?
- **Copyright:** AI may reproduce copyrighted code unknowingly

**Mitigation Strategy:**

**AI Usage Guidelines (Established in Sprint 3):**

**✅ APPROVED AI USE CASES:**
1. **Boilerplate Code Generation**
   - React component templates
   - TypeScript type definitions
   - Database schema migrations
   - Test case scaffolding

2. **Code Optimization**
   - Performance improvement suggestions
   - Refactoring recommendations
   - Code style consistency

3. **Documentation**
   - JSDoc comment generation
   - API documentation drafting
   - README file creation

4. **Debugging Assistance**
   - Error message interpretation
   - Stack trace analysis
   - Bug investigation suggestions

**❌ PROHIBITED AI USE CASES:**
1. **Security-Critical Code** (without expert review)
   - Authentication/authorization logic
   - Cryptography implementation
   - SQL query generation (SQL injection risk)
   - Input validation and sanitization

2. **Business Logic** (without validation)
   - Emissions calculation formulas
   - ROI financial calculations
   - Compliance-related code

3. **Production Deployment**
   - Never deploy AI-generated code without testing
   - Never merge AI-generated PRs without human review

## Risk Monitoring and Reporting

### Weekly Risk Review 

**Agenda:**

1. Review risk register - any new risks identified?
2. Assess likelihood and severity changes
3. Evaluate mitigation effectiveness
4. Update risk scores and priorities
5. Assign action items for next week

**Risk Dashboard Metrics:**
- Number of high-risk items (target: <3)
- Number of unmitigated risks (target: 0)
- Time to risk resolution (target: <1 week for high-risk)
- Team awareness score (survey: do team members know about risks?)

### Escalation Protocol

**When to Escalate:**
- Risk score increases to 16+ (critical)
- Mitigation strategies are ineffective
- Ethical dilemma without clear resolution
- Legal or compliance concerns
- Threat to project timeline or budget

**Escalation Path:**
1. **Level 1:** Technical Lead (Tony) or Project Manager (Simon)
2. **Level 2:** Client Stakeholder and Mentor
3. **Level 3:** University Ethics Committee or Legal Counsel

