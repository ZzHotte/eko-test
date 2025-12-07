# Stakeholder Map

## 1. Core Stakeholders

**Industry Partner – Keith Borholm:** EkoEarn Founder and project sponsor, provides the overall product vision, validates deliverables, and ensures the project remains aligned with EkoEarn’s strategic objectives.  

**Academic Tutor – Can Wang:** Academic supervisor from the University of Melbourne, supervises methodological rigour and artifact quality, provides guidance on Agile implementation, oversees project standards, and validates compliance with COMP90082 requirements.  

**Development Team – Team Koala:** Student development team in COMP90082, delivers the in-scope features of the EkoEarn platform using agile methodology, including dashboard design, feedback integration, technical development, and quality assurance.  



## 2. Primary Users (Enterprise Dashboard Users)

**Government Agencies & Policy Officers:**  
Government professionals and related sector officers who are accountable for designing, monitoring, and evaluating community-level sustainability initiatives. Their key interests lie in tracking public participation, aggregating sustainability behaviour data, and demonstrating alignment with national net-zero targets and regulatory enforcement. They require transparent, policy-ready insights that strengthen accountability, support compliance reporting, and build public trust in government-led sustainability programs.  

**Business Leaders & Sustainability Managers:**   
Corporate executives and sustainability managers who are responsible for measuring ESG performance and ensuring compliance with global reporting standards. Their priorities include tracking Scope 3 emissions across supply chains, monitoring ROI of sustainability initiatives, and producing audit-ready reports that meet the expectations of regulators, investors, and rating agencies. They require standardised and financially relevant ESG insights that not only demonstrate regulatory compliance but also translate sustainability actions into clear business value.  

**University Sustainability Administrators:**   
University leaders and sustainability managers who are responsible for embedding sustainability into teaching, research, and campus operations. Their priorities include tracking curriculum integration, increasing student and staff participation in sustainability challenges, and reducing campus emissions in line with long-term carbon neutrality pledges. They require clear demonstrations of ESG/SDG compliance and progress, as well as evidence of impact from diverse campus campaigns and academic projects among departments.  



## 3. Other Stakeholders

**Individual Users:** Engage in eco-friendly actions (e.g., cycling, recycling, energy reduction) and participate in sustainability challenges via the EkoEarn app. Their actions generate data that feeds into the enterprise dashboard for institutional reporting.

**Regulators (EPA, Defra, NGER):** Define emission factor standards and compliance guidelines for Scope 3 reporting, which the dashboard must follow.



# Stakeholder Needs and Impact Assessment

This section captures the anticipated impacts of the EkoEarn Enterprise Dashboard on each stakeholder group. It links the elicited requirements from stakeholders to their motivations, ensuring that the defined scope addresses real needs and delivers measurable value.

### 1. Industry Partner – EkoEarn Founder (Keith Borholm)
**Motivation / Needs**
* Achieve product–market fit for the enterprise dashboard.
* Demonstrate compliance readiness and reporting capability to potential customers and investors.

**Impacts of In-Scope Features**
* Sector-specific UI → strengthens credibility when demoing to diverse enterprise sectors.
* Scope 3 calculation engine → provides compliance assurance, lowering regulatory risk.
* Reporting & visualisations → supports investor-facing communication and faster enterprise sales cycles.
    
**_Justification:_** Directly addresses the founder’s strategic goal of positioning EkoEarn as a credible, scalable climate-tech platform.


### 2. University Sustainability Administrators (Dashboard Users)
**Motivation / Needs**
* Reliable data on departmental participation and student/staff engagement.
* Compliance-ready reporting for ESG and SDG submissions.
    
**Impacts of In-Scope Features**
* Sector-specific UI → customised views to track departmental activity.
* Scope 3 engine → institutional-level compliance reporting.
* Report exports → reduces reliance on spreadsheets and manual collation.
    
**_Justification:_** Directly supports administrators’ role in strategic planning and institutional reporting, saving time and reducing errors.


### 3. Business Sustainability Managers (Dashboard Users)

**Motivation / Needs**
* ROI-focused ESG metrics and employee sustainability participation tracking.
* Audit-ready evidence for investors and regulators.
    
**Impacts of In-Scope Features**
* Visualisations & reports → enable cost–benefit storytelling and compliance tracking.
* Scope 3 engine → ensures emission reporting accuracy.
    
**_Justification:_** Enhances corporate ESG credibility and supports decision-making around program investment.


### 4. Government Agencies & Policy Officers (Dashboard Users)

**Motivation / Needs**
* Evidence of community participation in sustainability programs.
* SDG alignment and policy outcome tracking.
    
**Impacts of In-Scope Features**
* Visualisations & SDG mapping → enable transparent tracking of net-zero progress.
* Report generation → provides standardised data for cross-agency comparison.
    
**_Justification:_** Strengthens policy evaluation and public accountability, improving trust and transparency.


### 5. Individual Users

**Motivation / Needs**
* Seamless participation in sustainability challenges.
* Recognition through eco-coin rewards and confidence that contributions are recorded.
   
**Impacts of In-Scope Features**
* Challenge integration → ensures activities are synced in real time between app and dashboard.
* Visualisations → institutions can showcase impact back to individuals, reinforcing motivation.
    
**_Justification:_** Increases long-term engagement and ensures the behavioural data feeding the enterprise dashboard is accurate and complete.


### 6. Regulators (EPA, Defra, NGER)

**Motivation / Needs**
* Consistency in Scope 3 calculation methods and emission factor usage.
**Impacts of In-Scope Features**
* Scope 3 engine with validated emission factors ensures compliance with international standards.
    
**_Justification:_** Reduces risk of emission factor calculation credibility for institutions reporting through EkoEarn.


### 7. Development Team & Academic Supervisor

**Motivation / Needs**
* Achieve deliverables within time, budget, and academic quality constraints.
* Ensure artefacts meet industry and academic standards.
   
**Impacts of In-Scope Features**
* Well-defined, high-value scope ensures feasibility within one semester.
* Clear success criteria provide measurable checkpoints.
    
**_Justification:_** Balances ambition with feasibility, allowing the team to deliver meaningful outcomes while fulfilling academic requirements.


# Stakeholder Engagement Analysis

| Stakeholder | Interest / Expectation | Influence | Engagement Approach |
| --- | --- | --- | --- |
| EkoEarn Founder (Industry Partner) | Scalable, compliance-ready enterprise dashboard | Very High | Regular sprint reviews, demos |
| Academic Tutor (Supervisor) | Academic quality, timely delivery | Very High | Weekly stand-ups, milestone presentations, documentation reviews |
| Development Team | Clear requirements, achievable scope, technical feasibility | High | Agile ceremonies, weekly stand-ups |
| Sustainability Administrator Users | Reliable dashboard data, exportable reports | High | Desk research, secondary data review, proxy validation with partner/supervisor |
| Business Manager Users | ROI-focused ESG reporting, compliance | High | Desk research, secondary data review, proxy validation with partner/supervisor |
| Government Agencies & Policy Officer Users | Community data, policy tracking, SDG alignment | High | Desk research, secondary data review, proxy validation with partner/supervisor |
| Individual Users | Earn eco-coins, redeem rewards, easy-to-use app | Low | Desk research, secondary data review, proxy validation with partner/supervisor |
| Regulators (EPA/Defra/NGER) | Accurate Scope 3 calculations, audit-ready outputs | Low | Regular policy compliance checks, align formulas with standards |


# Team RACI Matrix

Detailed role descriptions are provided on the [Team Roles](Team-Working-Agreement) page.   
Detailed in-scope deliverables are analysed and listed separately (see Project [Background & Scope page](Project-Background-&-Scope)).


**Team Members:** Yuang Pan, Yuchen Ni, Xiaoxuan Bi, Wenqi Zhang, Zichen Xu


| Deliverable / Activity | Responsible (R) | Accountable (A) | Consulted (C) | Informed (I) |
| --- | --- | --- | --- | --- |
| Dashboard modules with sector-specific UI | Developers, UI/UX Designers | Product Owner | Industry Partner, University Administrators | Scrum Master, Academic Tutor |
| Scope 3 emissions calculation engine | Developers, Tech Lead | Product Owner | Regulators (EPA/Defra/NGER), Industry Partner | Academic Tutor, Scrum Master |
| Integration with consumer app (challenges, tracking, sync) | Developers | Product Owner | Industry Partner, End Users (via desk research/proxy) | Scrum Master, Academic Tutor |
| Visualisation dashboards (activity, CO₂, SDG mapping) | Developers, UI/UX Designers | Product Owner | University Administrators, Business Managers, Government Officers | Academic Tutor, Scrum Master |
| ESG/SDG report generation & export | Developers, QA Lead | Product Owner | Industry Partner, University Administrators, Business Managers, Regulators | Academic Tutor, Scrum Master |



# Communication Framework

Please refer to page [Communication Plan](Communication-Plan#communication-framework).
