# Interview Notes & Research Summaries

## Key Insights from Industry Partner Interview

> *Interview content details could be referred in the [initial client meeting minutes](Client-Meeting-20250813))*

- **Regional Standards & Compliance:** ESG dashboards must comply with international market rules, requiring integration of industry-standard emission factors and reporting frameworks across different regions (e.g., Australia – NGER, United States – EPA, Global – Defra). This ensures adaptability and credibility in varied regulatory contexts.
- **Organisational Goal Alignment:** ESG dashboards should not only measure emissions but also directly support organisations in tracking, managing, and achieving their sustainability goals. The emphasis is on enabling actionable insights that help institutions manage their Scope 3 emissions and broader carbon reduction commitments.

## Background Research on Key Knowledge Base

### 1. Scope 3 Emissions – Industry Context

**Definition:** Scope 3 covers all indirect emissions in an organisation’s value chain, both upstream (suppliers, logistics, business travel, commuting, waste) and downstream (product use, disposal, franchises, investments).

**Materiality:** Typically accounts for 70–90% of a company’s carbon footprint, making it the most significant yet complex scope to measure.

**Purpose:**
- Provides a comprehensive view of an organisation’s environmental impact beyond its direct operations (Scope 1) and purchased energy (Scope 2).
- Enables organisations to identify carbon hotspots across the value chain, supports demonstrating progress towards net-zero commitments.
- Forms the foundation for ESG and sustainability reporting, increasingly required by regulators, investors, and rating agencies.

**Best Practice:** [GHG Protocol](https://ghgprotocol.org/sites/default/files/standards/Scope3_Calculation_Guidance_0.pdf) mandates 15 mutually exclusive categories to ensure reporting is complete, comparable, and auditable.

### 2. Scope 3 Categories – Standardised Emission Accounting Protocol

**Upstream (Categories 1–8):** Purchased goods/services, capital goods, fuel- and energy-related activities, transportation & distribution, waste, business travel, employee commuting, upstream leased assets.

**Downstream (Categories 9–15):** Transportation & distribution, processing of sold products, use of sold products, end-of-life treatment, downstream leased assets, franchises, investments.

**Methodological Approaches (Ranked by Specificity)**
- Supplier-specific (most accurate, high effort).
- Hybrid (mix of supplier and average data).
- Average-data (industry emission factors).
- Spend-based (financial spend × EEIO factors).

**Practical Application of Calculation Methods**

In practice, data availability determines which method is applied, since each approach requires different input types:
- **Fuel & Energy (Cat. 3, 11):** Requires actual consumption quantities (litres, kWh, tonnes).
- **Business Travel (Cat. 6):** Requires travel distance + transport mode (air/road/rail/sea).
- **Employee Commuting (Cat. 7):** Requires commute distance/mode mix, often sourced from employee surveys.
- **Procurement (Cat. 1):** Requires spend or quantity purchased; defaults to spend-based if supplier data is unavailable.
- **Waste (Cat. 5, 12):** Requires waste mass + treatment type (landfill, recycling, incineration).
- **Logistics (Cat. 4, 9):** Requires tonne-km or passenger-km + transport mode.

**Implications for System Requirements:**
- Each category’s calculation module must explicitly map:
  - Required inputs (spend, distance, energy, mass, usage assumptions),
  - Emission factor source (EPA, Defra, NGER),
  - Output format (tCO₂e per category, confidence rating).

### 3. Emission Factor Databases

Emission factor databases such as the US EPA, Australia’s NGER, and the UK’s Defra provide the authoritative reference values needed to convert activity data (e.g., litres of fuel, kWh of electricity, kilometres travelled, tonnes of waste) into greenhouse gas emissions.

#### 3.1 NGER - National Greenhouse and Energy Reporting scheme (Australia)

- **Publisher:** Clean Energy Regulator.
- **Strengths:** Compliance-mandated, region-specific electricity, fuels, and waste factors.
- **Limitations:** Limited global coverage; not sufficient for multinational supply chains.
- **Use Case:** Mandatory for Australian corporates; dashboards must support NGER for local compliance.

#### 3.2 EPA - United States Environmental Protection Agency (US, 2024)

- **Publisher:** Environmental Protection Agency.
- **Strengths:** Comprehensive coverage for fuels, transport, and waste; compliance-grade for US reporting.
- **Limitations:** US-centric; grid and transport intensities not globally transferable.
- **Use Case:** Required for US-based entities; essential for alignment with US regulations.

#### 3.3 Defra - Department for Environment, Food & Rural Affairs (UK, 2023)

- **Publisher:** Department for Environment, Food & Rural Affairs.
- **Strengths:** Globally recognised dataset; detailed transport, energy, and product life-cycle factors; widely used for CDP and SBTi.
- **Limitations:** Some factors UK-specific; electricity grid averages require regional adjustment.
- **Use Case:** Default dataset for multinational reporting; investor-grade credibility.

### 4. ESG – Strategic Context

**Definition:** ESG (Environmental, Social, Governance) is a corporate performance framework capturing non-financial risks and opportunities.

**Why It Matters:**
- **Regulatory:** Disclosure is becoming mandatory (EU CSRD, US SEC Climate Rule, Australia NGER).
- **Investor:** ESG scores affect access to capital and cost of financing.
- **Stakeholder:** Employees, customers, and communities demand ethical and sustainable practices.

**Pillars:**
- **E (Environment):** Climate, emissions, energy, waste, biodiversity.
- **S (Social):** Human rights, workforce, community, diversity & inclusion.
- **G (Governance):** Board oversight, compliance, transparency.

**Industry Trend:** ESG is moving from voluntary CSR reporting to audited, investor-grade disclosures.

### 5. SDGs – Global Development Context

**Definition:** The UN Sustainable Development Goals (SDGs) are 17 global objectives under the 2030 Agenda, covering social, environmental, and economic dimensions.

**Purpose:** Provide a universal benchmark to align government, business, and institutional sustainability strategies.

**Relevance:**
- **Governments:** Integrate SDGs into national sustainability and climate policies.
- **Businesses:** Map ESG activities (e.g., Scope 3 reduction, supply chain due diligence) to SDGs for investor disclosures.
- **Education:** Universities align campus operations, research, and student engagement with SDG priorities.

**Structure:**
- **People:** No Poverty, Zero Hunger, Good Health, Education, Gender Equality.
- **Planet:** Clean Water, Clean Energy, Responsible Consumption, Climate Action, Biodiversity.
- **Prosperity:** Decent Work, Innovation, Reduced Inequalities, Sustainable Cities.
- **Peace & Partnership:** Strong Institutions, Partnerships for the Goals.

**Link to ESG:**
- **E →** SDGs 6, 7, 12, 13, 14, 15  
- **S →** SDGs 1–5, 8, 10, 11  
- **G →** SDGs 16, 17

ESG is the corporate reporting lens, SDGs are the global policy compass; mapping between the two enhances legitimacy and comparability.
