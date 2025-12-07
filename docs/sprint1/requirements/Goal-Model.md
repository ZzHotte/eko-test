# High-Level Goals & Sub-Goals

> _Note: The 5 overall project goals are defined in the document “[Project Background and Scope](Project-Background-&-Scope#major-project-goals)” and hence referenced here for traceability._


## Overall Goal 1: Sector-Specific Adaptability
Achieve a flexible dashboard framework that can be tailored to the distinct priorities of government, business, and education stakeholders.

### Sub-goals
- **1.1 Differentiated Views:** Provide tailored dashboard views for Government, Business, and Education sectors, each highlighting the KPIs, metrics, and compliance requirements most relevant to their domain.  
- **1.2 Modular Components:** Design modular components that address sector-specific needs (e.g., community engagement for Government, ROI tracking for Business, curriculum integration for Education), enabling reuse and scalability.  
- **1.3 Usable Visualisations & Validation:** Ensure each modular component includes the required data visualisations and summaries to support decision-making, and validate usability through iterative feedback sessions with the industry partner.  

### Functional Requirements
- The system routes authenticated users to the correct sector view (Gov/Business/Education) based on role/SSO group and persists the selection across sessions.  
- Each sector view (UI form) is differentiable to include: KPI tiles, charts, tables, and compliance widgets relevant to that sector. A reusable component library (charts/tables) with a registry for versioning.  
- Components bind to sector-specific datasets (e.g., community participation, ROI models, curriculum integration), with validated schemas and field mappings.  

### Non-Functional Requirements
- Charts degrade gracefully with “no data / error” states  
- Initial sector view renders within acceptable latency  

### Related User Stories
- [US1](User-Stories#us1-secure-user-login) Secure User Login  
- [US2](User-Stories#us2-user-identity-identification--role-assignment) User Identity & Role Assignment  
- [US3](User-Stories#us3-admin-authentication--user-access-management) Admin Auth & Access Management  


### Rationale & Feasibility Justification
- Functional and non-functional requirements directly operationalise the sub-goals, with US1–US3 covering all primary stakeholders and US8–US11 ensuring reuse and standardisation of visual components.  
- Achievable through role-based access control, modern frontend frameworks (e.g., React + modular libraries), and sector-specific dataset bindings already in the backlog.  
- Performance and graceful degradation reduce technical risk, enabling a scalable, maintainable solution validated as both goal-aligned and feasible within planned sprints.  



## Overall Goal 2: Compliance-Ready Reporting
Compliance-Ready Reporting: Sustainability data can be audited and aligned with recognised standards (GHG Protocol Scope 3, EPA, Defra, NGER).

### Sub-goals
- **2.1 Scope 3 Calculator:** Provide a Scope 3 emissions calculator covering all 15 GHG categories, ensuring complete and standardised measurement across activities.  
- **2.2 Validated Emission Factors:** Integrate emission factors from validated sources (EPA, Defra, NGER) to guarantee accuracy and comparability in reporting outputs.  
- **2.3 Sector-Specific Prioritisation:** Enable sector-specific prioritisation of Scope 3 categories, focusing on the emission sources most material to each stakeholder group.  

### Functional Requirements
- Formula algorithm implemented and functional within multi-standard Scope 3 calculation (EPA, Defra, NGER).  
- Allow users to view and select from all 15 Scope 3 categories, with sector-relevant categories prioritised.  

### Non-Functional Requirements
- The calculator UI must maintain a consistent layout, terminology, and interaction pattern across all 15 Scope 3 categories.  

### Related User Stories
- [US6](User-Stories#us6-switch-compliance-frameworks-for-calculation) Switch Compliance Frameworks  
- [US7](User-Stories#us7-select-sector-relevant-scope-3-categories-for-calculation) Select Sector-Relevant Scope 3 Categories  


### Rationale & Feasibility Justification
- The FRs operationalise the sub-goals end-to-end: a multi-standard formula engine (FR1) fulfils 2.1 Scope 3 Calculator; full visibility/selection of all 15 categories with sector prioritisation (FR2) fulfils 2.3 Sector-Specific Prioritisation; UI consistency (NFR) supports comparable, auditable outputs. US4–US5 cover calculation and category materiality.  
- Implementation is straightforward with an industry standard formula (rules per EPA/Defra/NGER), a versioned emission-factor registry (source, version, region, validity window), and a category taxonomy for the 15 Scope 3 classes from Greenhouse Gas Protocol. Existing frontend patterns (React modular components) and data bindings in the MVP support extension for rapid delivery.  



## Overall Goal 3: Integrated Challenge Management
Allow institutions to design challenges and enable seamless real-time synchronisation with the consumer app, reinforcing user participation and institutional reporting.

### Sub-goals
- **3.1 Challenge Creation & Management:** Provide institutions with the ability to create sustainability challenges directly from the dashboard interface.  
- **3.2 Real-Time Synchronisation:** Ensure each newly created challenge is automatically synchronised to the consumer app without delays or manual intervention.  
- **3.3 Participation Feedback Loop:** Capture consumer participation data from the customer-facing side and feed it back into the enterprise dashboard to support engagement tracking.  

### Functional Requirements
- Institutions can create, edit, and delete challenges with fields such as name, description, start/end date, and reward values.  
- Uploaded participant lists (CSV/Excel/API) are validated and mapped to app accounts.  
- Challenge updates must sync to the consumer app within 10 seconds and reflect changes immediately in both systems.  

### Non-Functional Requirements
- Synchronisation processes must be idempotent, and handle retries gracefully to prevent duplicate or inconsistent records.  
- Audit logs must record all challenge changes (who, when, what) to ensure transparency and traceability.  

### Related User Stories
- [US4](User-Stories#us4-sustainability-challenge-creation) Sustainability Challenge Creation
- [US5](User-Stories#us5-upload-participant-list) Upload Participant List


### Rationale & Feasibility Justification
- US4 covers challenge creation/management, US5 covers participant onboarding, while NFRs ensure integrity and transparency in cross-system sync.  
- Achievable through a new API-driven integration between the dashboard and consumer app, with message queues or webhooks to guarantee near real-time synchronisation. Existing database schemas and participant data models already support as a template of these flows.  
- Idempotent sync, retry mechanisms, and audit logging mitigate risks of data loss or duplication, ensuring a reliable feedback loop. The scope is validated as both goal-aligned and feasible for delivery within planned sprints.  




## Overall Goal 4: Actionable Insights for Engagement
Provide institutions with meaningful visibility into participation, carbon reduction, and SDG progress, enabling data-driven decision-making and stronger stakeholder engagement.

### Sub-goals
- **4.1 Engagement Statistics:** Offer detailed statistics at both departmental and individual levels to highlight sustainability engagement across the institution.  
- **4.2 Carbon Reduction Tracking:** Display progress on carbon reduction over time, helping stakeholders monitor performance against institutional goals.  
- **4.3 SDG Mapping:** Map actions and outcomes to relevant SDG indicators, making sustainability progress traceable to global frameworks.  

### Functional Requirements
- Provide real-time dashboards with visualisations of participation metrics (departmental and individual).  
- Track and display carbon reduction trends over time with filters for date range and activity type.  
- Map user actions and outcomes to SDG indicators, ensuring alignment with global frameworks.  

### Non-Functional Requirements
- All charts must refresh daily and display valid fallback states when data is missing.  
- Visualisations must load within reasonably short response time for cached queries.  

### Related User Stories
- [US 8](User-Stories#us8-scope-3-emissions-overview--trend-tracking) Scope 3 Overview & Trends
- [US 9](User-Stories#us9-sustainability-challenges-overview--impact-tracking) Challenges Overview & Impact
- [US 10](User-Stories#us10-sustainable-actions-tracking--impact-analysis) Sustainable Actions Tracking
- [US 11](User-Stories#us11-carbon-credit--esg-reporting-insights) Carbon Credit & ESG Insights
- [US 12](User-Stories#us12-sdg-progress-tracking) SDG Progress Tracking
- [US 13](User-Stories#us13-track-community-program--policy-tied-carbon-trends) Gov: Community Program & Policy-Tied Trends
- [US 14](User-Stories#us14-view-sustainability-roi-dashboard-for-esg-financial-value-tracking) Corp: Sustainability ROI Dashboard  
- [US 15](User-Stories#us15-view-sustainability-engagement-metrics-segmented-by-academic-major) Edu: Engagement by Academic Major


### Rationale & Feasibility Justification
- Realisation of the user stories enable institutions to translate raw engagement and emissions data into actionable insights, covering participation trends, carbon reduction, behavioural patterns, and departmental engagement for SDG traceability.  
- Implementation leverages sample data streams (activity logs, carbon calculators, participation datasets) and standard charting frameworks, requiring primarily data integration and visualisation layer development, hence feasible to complete within the planned development timeframe.  




## Overall Goal 5: Advanced Visualisation and Reporting
Display clear and customisable data visualisations (user trends, CO₂ reduction, departmental engagement, SDG mapping), and enable sector-specific ESG/SDG reports generation to support compliance and strategic communication.

### Sub-goals
- **5.1 Multiple Visualisation Types:** Provide at least four types of visualisations (user trends, CO₂ reduction, action distribution, departmental engagement) to represent sustainability data.  
- **5.2 Sector-Specific Reporting:** Support the export of ESG/SDG reports tailored to the needs of Government, Business, and Education stakeholders.  
- **5.3 Multi-Format Outputs:** Enable reports to be exported in multiple formats (PDF, Excel, Slides) with support for charts, tables, and raw data.  

### Functional Requirements
- Provide configurable charts with filtering options across at least four visualisation types.  
- Allow users to generate sector-specific reports, pre-populated with relevant dashboard data.  
- Support export in multiple formats (PDF, Excel, Slides), including charts, tables, and raw data.  

### Non-Functional Requirements
- Report generation must complete within P95 ≤ 10 seconds for standard data ranges.  
- All exports must comply with accessibility and branding guidelines (suggested corporate templates).  

### Related User Stories
- [US16](User-Stories#us16-sector-specific-sustainability-report-download) Sector-Specific Sustainability Report Download  

### Rationale & Feasibility Justification
- Most development effort will focus on database schema design, sample dataset preparation, and report content structuring. However, the implementation of PDF export can be supported by existing charting libraries (e.g., Recharts, D3) and established export pipelines (PDF, Excel), making delivery feasible within the planned timeframe.  

---

# Traceability Matrix: Goals → Requirements → User Stories

# Traceability Matrix 

| Overall Goal | Sub-goals | Key Functional Requirements | Key Non-Functional Requirements | Related User Stories |
|---|---|---|---|---|
| **Goal 1: Sector-Specific Adaptability** | 1.1 Differentiated views for Gov/Business/Edu<br>1.2 Modular components (community, ROI, curriculum)<br>1.3 Visualisations validated with partner | - Route users by role/SSO, persist selection<br>- Differentiable views: KPI tiles, charts, tables, widgets<br>- Bind components to sector-specific datasets | - Graceful “no data/error” states<br>- Acceptable initial render latency | US1 - Secure User Login<br>US2 - User Identity & Role Assignment<br>US3 - Admin Auth & Access Management Customisation |
| **Goal 2: Compliance-Ready Reporting** | 2.1 Scope 3 calculator (15 categories)<br>2.2 Validated emission factors (EPA/Defra/NGER)<br>2.3 Sector-specific prioritisation | - Multi-standard calculation engine<br>- Select all 15 categories, prioritised per sector | - Consistent UI layout/terminology across categories | US6 - Switch Compliance Frameworks<br>US7 - Select Sector-Relevant Scope 3 Categories |
| **Goal 3: Integrated Challenge Management** | 3.1 Challenge creation & management<br>3.2 Real-time synchronisation with app<br>3.3 Feedback loop to dashboard | - Create/edit/delete challenges (name, dates, rewards)<br>- Upload participant lists validated & mapped<br>- Sync updates within 10s across systems | - Idempotent sync with retry<br>- Audit logs of all challenge changes | US 4 Sustainability Challenge Creation<br>US 5 - Upload Participant List |
| **Goal 4: Actionable Insights for Engagement** | 4.1 Engagement statistics (dept & individual)<br>4.2 Carbon reduction tracking<br>4.3 SDG mapping | - Real-time dashboards with participation metrics<br>- Track/display carbon reduction trends<br>- Map actions to SDG indicators | - Charts refresh daily with fallback states<br>- Cached queries must load quickly | US8 - Scope 3 Overview & Trends<br>US9 - Challenges Overview & Impact<br>US10 - Sustainable Actions Tracking<br>US11 - Carbon Credit & ESG Insights<br>US12 - SDG Progress Tracking<br>US13 - Gov: Community Program & Policy-Tied Trends<br>US14 - Corp: Sustainability ROI Dashboard<br>US15 - Edu: Engagement by Academic Major<br> |
| **Goal 5: Advanced Visualisation & Reporting** | 5.1 Multiple visualisation types<br>5.2 Sector-specific reports<br>5.3 Multi-format outputs | - Configurable charts (≥4 types)<br>- Generate sector reports with dashboard data<br>- Export to PDF/Excel/Slides incl. raw data | - Report gen P95 ≤10s<br>- Exports comply with branding & accessibility | US12 Sector-Specific Report |


