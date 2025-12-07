# Sprint 3 - Cybersecurity Threat Model Report

## Introduction

This document outlines the threat modeling performed for the Sustainability Ecosystem Platform during Sprint 3, using the **STRIDE framework** (Spoofing, Tampering, Repudiation, Information Disclosure, Denial of Service, Elevation of Privilege) to identify and mitigate core security risks.

## Threat Identification with STRIDE

The Sustainability Ecosystem Platform processes sensitive institutional data, including emission calculations and user authentication. We focus on the threats related to the Authentication, Data Submission, and API Layer.

| **ID** | **STRIDE Category**        | **Affected Component**        | **Threat Description**                                       | **Potential Impact**                                         | **Likelihood (1-5)**        |
| ------ | -------------------------- | ----------------------------- | ------------------------------------------------------------ | ------------------------------------------------------------ | --------------------------- |
| **T1** | **Spoofing**               | Authentication Module         | Impersonation of a legitimate user/administrator via stolen credentials or spoofed SSO requests (e.g., CSRF). | High - Unauthorized access, data modification, and reputational damage. | 4 - Feasible with access    |
| **T2** | **Tampering**              | Emission & Challenge API      | Lack of input validation on data submission forms (e.g., calculation values, challenge details). | High - Data corruption, invalid emission reports, and system instability (e.g., SQL injection). | 3 - Requires moderate skill |
| **T3** | **Information Disclosure** | Client Session / API          | JWT session token is leaked via a Cross-Site Scripting (XSS) vulnerability or insecure URL transmission. | Critical - Session hijacking, leading to full account takeover and data exposure. | 5 - Easy to detect          |
| **T4** | **Denial of Service**      | Authentication Endpoints      | Brute-force attacks or request flooding on login, registration, and password reset endpoints. | Medium - Temporary service downtime for legitimate users, resource exhaustion. | 3 - Moderate effort         |
| **T5** | **Elevation of Privilege** | Backend API / Admin Interface | Weak server-side role checks allow a standard user to access and execute administrative functions (e.g., editing emission factors). | Critical - Unauthorized system control, permanent data corruption, and regulatory risk. | 4 - Feasible with access    |
| **T6** | **Repudiation**            | Audit Logging / Emission Data | An administrator denies having made a critical change to global emission factors or deleted a challenge. | High - Inability to audit changes, regulatory non-compliance, breakdown of trust. | 2 - Moderate effort         |
| **T7** | **Denial of Service**      | File Upload Endpoint          | Malicious upload of an excessively large or malformed CSV/Excel file in the Challenge Creation interface. | Medium - API crashes, resource exhaustion, or successful **XXE attack** during file parsing. | 4 - Easy with tools         |

## Mitigations and Validation

We addressed each identified threat with specific controls, focusing on the core security features implemented in Sprint 3.

| **ID** | **Planned Mitigations**                                      | **Integration with Sprint 3**                                | **Status**  | **Validation Results**                                       |
| ------ | ------------------------------------------------------------ | ------------------------------------------------------------ | ----------- | ------------------------------------------------------------ |
| **T1** | Implement Google OAuth SSO with **CSRF protection** (signed state validation); implement a **Fallback Authentication** flow (password setting for SSO users); strengthen **JWT secret validation**. | **Development:** Completed SSO flow, Fallback authentication logic, and enhanced JWT validation. | Implemented | Passed authentication tests simulating credential stuffing and CSRF attempts. |
| **T2** | Implement strict **Schema Validation** and sanitization on all incoming API payloads, including emission and challenge data. | **Development:** Added structured code layers for robust data validation middleware (e.g., Zod/Joi) on critical API routes. | Implemented | Blocked attempted API payloads containing malicious scripts and invalid data structures. |
| **T3** | **Remove URL tokens**; switch session management to **HTTP-only cookies**; implement **Helmet middleware** for secure HTTP headers. | **Deployment/Development:** Updated session logic to use HTTP-only cookies; deployed Helmet middleware (HSTS, X-Frame-Options). | Implemented | Verified via browser tools and network sniffers; no JWT tokens exposed in client-side scripts. |
| **T4** | Enable **Rate Limiting** middleware on all authentication-related routes. | **Development:** Integrated and configured a rate limiting library across all login, sign-up, and password reset endpoints. | Implemented | Stress-tested endpoints; requests exceeding limits were blocked, ensuring service availability under load. |
| **T5** | Implement and enforce strict **Role-Based Access Control (RBAC)** checks on the server-side for all sensitive API endpoints. | **Development:** Server-side middleware checks the user's role before processing requests to admin functions (e.g., factor updates). | Implemented | Successfully blocked unauthorized users from accessing admin functions during privilege escalation tests. |
| **T6** | Implement cryptographic integrity checks on the Audit Log service (e.g., log chaining/hashing) to ensure **non-repudiation** of critical administrative actions. | **Development:** Enhanced Audit Log with integrity features, focusing on Factor and Challenge changes. | Implemented | Verified log entries cannot be modified or deleted without detection; non-repudiation established. |
| **T7** | Implement strict file size and type validation; use a secure, non-vulnerable parser for CSV/Excel; implement file scanning. | **Development:** Added pre-processing checks for file size (<10MB) and type; ensured library handles external entities securely. | Implemented | Blocked oversized and unexpected file types; parser proved resilient against basic injection tests. |

## Comments and Rationale

- **Omitted Columns:** The **Attack Vector** column was omitted from the main table as the **Threat Description** and **Affected Component** together provide sufficient context for immediate mitigation planning in an agile environment.
- **Prioritization:** The team prioritized **Spoofing (T1)** and **Information Disclosure (T3)** due to the high regulatory and reputational impact of losing user/institutional data and the sensitive nature of the Education Sector data.

##  Lessons Learned and Client Impact

| **Security Improvement Achieved in Sprint 3**                | **Concrete Benefit to the Client**                           | **Actionable Insight for Sprint 4**                          |
| ------------------------------------------------------------ | ------------------------------------------------------------ | ------------------------------------------------------------ |
| Fixed **Information Disclosure** (T3) by adopting **HTTP-only cookies** and removing URL tokens. | Ensures **GDPR/CCPA compliance** for user privacy and prevents token theft via XSS, establishing a trustworthy platform foundation. | Fully integrate a **Static Application Security Testing (SAST)** tool into the CI/CD pipeline to catch similar code vulnerabilities automatically. |
| Implemented **Rate Limiting** (T4) on all auth endpoints and enhanced JWT validation (T1). | Protects against **brute-force attacks**, ensuring high **uptime** and system availability, which is critical during peak enrollment or reporting periods. | Formalize the remaining bulk upload CSV/Excel support, ensuring file processing uses secure libraries to prevent **XML External Entity (XXE)** attacks. |
| Developed a layered code structure using **dotenv** and clear router/middleware separation. | Reduces the risk of **hardcoded credentials** and makes the code base easier to audit, lowering the total cost of future security maintenance. | Prioritize the completion and testing of the **SAML / Azure AD integration interfaces** to ensure enterprise-level security is ready for the Business/Government sector rollout. |