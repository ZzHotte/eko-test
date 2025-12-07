# Background

EkoEarn is a climate-tech platform that combines a consumer-facing app and an enterprise-facing dashboard. The platform motivates individuals to adopt sustainable behaviours through gamified challenges and eco-coin rewards, while its enterprise dashboard enables universities, businesses, and governments to monitor participation across departments, measure carbon reduction against Scope 3 standards, and export sustainability progress for ESG and SDG reporting.

A functional minimum viable product (MVP) has already been delivered, demonstrating capabilities in.

* **Individual side**: incorporates gamification mechanics, a digital eco-coin wallet, sustainability challenges, and partner-based reward redemption, offering users tangible incentives to adopt and maintain sustainable behaviours.

* **Enterprise side (organisational dashboard)**: provides institutions integrated views of sustainability engagement by tracking aggregate sustainable actions and carbon reduction, comparing performance across departments and activities, logging recent participation, and mapping results to relevant SDG alignments.

The MVP establishes a strong foundation for tracking and visualising sustainability impacts but remains preliminary, requiring further development to achieve adoption at enterprise scale.


# Current Pain Points

Organisations across education, business, and government increasingly require transparent, auditable, and sector-specific tools to meet sustainability reporting and compliance demands. Key issues to be addressed include:

* **Lack of Sector-Specific Adaptability**: Universities require curriculum-linked engagement data, businesses require ROI-focused ESG metrics, and governments require community and policy outcome tracking. A one-size-fits-all solution appears challenging to satisfy these diverse requirements.
    
* **Compliance Complexity**: Scope 3 emissions calculations aligned with GHG Protocol, EPA, Defra, and NGER standards are not yet integrated, making the platform unsuitable for regulatory reporting and external audits.
    
* **Limited Engagement Data**: Real-time behavioural data from students, staff, or employees is only partially captured, reducing the ability of institutions to drive participation and sustain long-term adoption.
    

Without a configurable and sector-specific enterprise dashboard, these institutions cannot effectively align initiatives with global standards, drive behavioural change, or showcase progress in a transparent way. This gap undermines both engagement and accountability, reducing the overall impact of sustainability programs.



# Major Project Goals

The overall objective of this project is to enhance and fully develop the EkoEarn Enterprise Dashboard into a configurable, compliance-ready, and sector-specific platform that empowers governments, businesses, and educational institutions to design, manage, and track sustainability initiatives. Main objectives include:

* **Sector-Specific Adaptability**: Achieve a flexible dashboard framework that can be tailored to the distinct priorities of government, business, and education stakeholders.
    
* **Compliance-Ready Reporting**: Sustainability data can be audited and aligned with recognised standards (GHG Protocol Scope 3, EPA, Defra, NGER).
    
* **Integrated Challenge Management**: Allow institutions to design challenges and enable seamless real-time synchronisation with the consumer app, reinforcing user participation and institutional reporting.
    
* **Actionable Insights for Engagement**: Provide institutions with meaningful visibility into participation, carbon reduction, and SDG progress, enabling data-driven decision-making and stronger stakeholder engagement.
    
* **Advanced Visualisation and Reporting**: Display clear and customisable data visualisations (user trends, CO₂ reduction, departmental engagement, SDG mapping), and enable sector-specific ESG/SDG reports generation to support compliance and strategic communication.
    


# Rationale and Value Proposition

The development of the EkoEarn Enterprise Dashboard is justified by its strategic, business, technical, and social value.

* **Regulatory Alignment and Risk Reduction**: The project responds to global and local requirements for ESG, SDG, and Scope 3 reporting. By simplifying complex compliance processes, the platform helps organisations reduce manual errors and mitigate regulatory risks while meeting stakeholder expectations for transparency.
    
* **Operational Efficiency and Institutional Benefits**: The dashboard streamlines sustainability reporting by reducing reliance on spreadsheets and siloed systems, lowering costs and labour. It generates ROI-focused ESG metrics for businesses, strengthens universities’ reputation through student engagement, and enables governments to track community participation and policy outcomes effectively.
    
* **Scalable Architecture and Future Integration**: Building on the existing MVP foundation, the platform ensures efficient use of resources while introducing modular, API-ready architecture. This design supports scalability and prepares for future integrations with IoT data sources and third-party ESG systems, making the solution sustainable over time.
    
* **Behavioural Change and Societal Impact**: The platform incentivises individuals—students, staff, and employees—to adopt sustainable habits, creating measurable long-term impact on carbon reduction. It also serves as a real-world educational tool for universities and provides transparent community-level data to governments, supporting evidence-based policymaking and broader societal engagement.
    

Together, these factors demonstrate that the EkoEarn Enterprise Dashboard is not only feasible but also highly relevant and impactful, delivering lasting value across strategic, business, technical, and social dimensions.


# Project Scope Definition


## In Scope Features

The following features will be developed within the project, as they are feasible within the available timeframe and resources, directly support the overall objectives, and address the key problems identified:

* **Development of enterprise dashboard modules with sector-specific UI customisation**  
    _Justification_: Enables governments, businesses, and universities to tailor the dashboard to their distinct needs. This directly addresses the lack of sector-specific adaptability and ensures feasibility as the team can extend the existing MVP with modular UI components.
    
* **Implementation of Scope 3 emissions calculations using standard emission factors**  
    _Justification_: Provides organisations with audit-ready reporting aligned with international standards (GHG Protocol, EPA, Defra, NGER). This resolves the compliance complexity problem while remaining feasible through use of documented emission factor libraries.
    
* **Integration with the consumer app for challenge creation, participation tracking, and data synchronisation**  
    _Justification_: Connects institutional dashboards with individual behaviour, ensuring real-time data flow between challenges and participation logs. This helps address the limited engagement data issue, and is feasible as APIs between the existing app and dashboard can be extended.
    
* **Visualisation dashboards (user activity trends, CO₂ reduction, departmental engagement, SDG mapping)**  
    _Justification_: Provides actionable insights for institutions through intuitive visualisations. This directly supports the objective of enabling data-driven decision-making and stakeholder engagement. Feasible with standard data visualisation frameworks and the existing MVP foundation.
    
* **Report generation and export in formats suitable for ESG/SDG reporting**  
    _Justification_: Automates institutional reporting, reducing reliance on manual spreadsheets and fragmented systems. This solves the fragmented reporting problem and is feasible within scope by implementing templated report exports per sector (Gov/Business/Education).
    

## Out-of-Scope Features

The following features are explicitly excluded from the project, as they are either not feasible within the timeframe/resources or do not directly contribute to the core objectives of this phase:

* **Redevelopment of the consumer app’s core functionalities (eco-coin wallet, marketplace, reward system)**  
    _Justification_: These functions are already operational in the MVP and are not the primary pain points identified for institutions. Redevelopment would be redundant, increase workload significantly, and not directly address the objectives of sector-specific dashboards or compliance-ready reporting.
    
* **Large-scale external system integrations beyond MVP scope (e.g., full LMS, IoT device networks, multiple external APIs)**  
    _Justification_: While potentially valuable in the future, such integrations would introduce high technical complexity and are not feasible within a single academic semester. They are deprioritised to avoid scope creep and ensure the project team focuses on features that immediately deliver compliance, adaptability, and actionable insights for institutions.
    



# Current Settings and Constraints

* **Time**: Development must be completed within the second academic semester of 2025 at the University of Melbourne. This constraint requires the team to prioritise high-value features and avoid scope creep to meet academic deadlines.
    
* **Budget**: Resources are limited to the capacity of the student development team, with no assumption of additional external funding. The project will maximise output within existing skills and manpower.
    
* **Compliance**: The enterprise dashboard must adhere to internationally recognised sustainability standards, including the GHG Protocol Scope 3 guidelines, and emission factor sources from EPA, Defra, and NGER. This ensures outputs are auditable and credible for institutional reporting.
    
* **Technical**: Development will build upon the existing EkoEarn codebase, maintained within the University of Melbourne’s COMP90082 subject repository and migrated to Replit for delivery.
    


# Project Overall Success Criteria

* **Sector-Specific Dashboard Design**: The enterprise dashboard provides differentiated UI for government, business, and education sectors, with validated usability against each sectors’ customised needs.
    
* **Scope 3 Emissions Calculations**: All 15 Scope 3 categories defined in the GHG Protocol are implemented, with outputs validated against recognised emission factor sources (EPA 2024, Defra 2023, NGER 2023).
    
* **Challenge Management Integration**: Institutions can create sustainability challenges in the dashboard, which synchronise in real time with the consumer app; live testing confirms bi-directional data flow (creation and updates).
    
* **Data Visualisation & Insights**: At least four categories of visualisations (active user trends, carbon reduction, action distribution, departmental engagement) are implemented, and each graph demonstrably supports SDG alignment and sustainability progress tracking.
    
* **Sector-Specific Reporting**: Downloadable ESG/SDG reports are generated successfully for each sector (Government, Business, Education), with sample reports reviewed and validated.
    
* **Architecture & Scalability**: The codebase and system architecture are designed with scalability principles and structured to support future API integration, following modular coding practices.
    
