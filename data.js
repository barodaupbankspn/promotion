const studyData = {
    title: "Promotion Interview Knowledge Base (2025-26)",
    policies: [
        {
            id: "retail_loans",
            title: "1. Retail Loan Schemes & Interest Rates",
            content: `
                <p><strong>Overview:</strong> Key retail schemes focusing on quantum, eligibility, margins, and the latest Rate of Interest (ROI).</p>
                
                <h3>Rate of Interest (Advances) - Quick Reference</h3>
                <table style="width:100%; border-collapse: collapse; margin-bottom: 20px;">
                    <tr style="background:#f2f2f2; text-align:left;">
                        <th style="padding:10px; border:1px solid #ddd;">Scheme Name</th>
                        <th style="padding:10px; border:1px solid #ddd;">Rate of Interest (ROI)</th>
                    </tr>
                    <tr><td style="padding:10px; border:1px solid #ddd;">Car Loan (Salaried/Fixed Income)</td><td style="padding:10px; border:1px solid #ddd;">8.85% - 12.10%</td></tr>
                    <tr><td style="padding:10px; border:1px solid #ddd;">Housing Loan</td><td style="padding:10px; border:1px solid #ddd;">8.25% - 11.00%</td></tr>
                    <tr><td style="padding:10px; border:1px solid #ddd;">Kisan Credit Card (KCC) up to ₹3 Lacs</td><td style="padding:10px; border:1px solid #ddd;">7.00% (Subvented/Regular) / 10.00%</td></tr>
                    <tr><td style="padding:10px; border:1px solid #ddd;">Personal Loan (Clean)</td><td style="padding:10px; border:1px solid #ddd;">10.50% Onwards</td></tr>
                    <tr><td style="padding:10px; border:1px solid #ddd;">Agri Mechanization (Tractor Loan)</td><td style="padding:10px; border:1px solid #ddd;">9.00% (up to 3L) / 10.50% (>3L)</td></tr>
                    <tr><td style="padding:10px; border:1px solid #ddd;">MSME Loans</td><td style="padding:10px; border:1px solid #ddd;">9.50% - 15.00% (Based on Rating)</td></tr>
                    <tr><td style="padding:10px; border:1px solid #ddd;">Gold Loan</td><td style="padding:10px; border:1px solid #ddd;">8.50% - 10.00%</td></tr>
                    <tr><td style="padding:10px; border:1px solid #ddd;">Education Loan</td><td style="padding:10px; border:1px solid #ddd;">8.50% - 11.50%</td></tr>
                    <tr><td style="padding:10px; border:1px solid #ddd;">Benchmark Prime Lending Rate (BPLR)</td><td style="padding:10px; border:1px solid #ddd;">14.25%</td></tr>
                </table>

                <h3>Car Loan Scheme Details</h3>
                <ul>
                    <li><strong>Eligibility:</strong> Min Age 21 (Applicant), 18 (Co-applicant). Max Age: Retirement or 65. Applicable to Salaried, Self-employed, and Agriculturists with stable income.</li>
                    <li><strong>Quantum for Salaried:</strong>
                        <ul>
                            <li>GMI < 50k: 24 times Gross Monthly Income.</li>
                            <li>GMI 50k - 1.5L: 30 times Gross Monthly Income.</li>
                            <li>GMI > 1.5L: 36 times Gross Monthly Income.</li>
                        </ul>
                    </li>
                    <li><strong>Quantum for Non-Salaried:</strong> 4 times Gross Annual Income (GAI).</li>
                    <li><strong>Margin:</strong> 15% on-road price. <strong>Repayment:</strong> Up to 84 months (7 years).</li>
                    <li><strong>Documentation:</strong> Income proof, ID/Address proof, quotation, insurance papers.</li>
                </ul>

                <h3>Housing Loan Scheme Details</h3>
                <ul>
                    <li><strong>Purpose:</strong> Purchase of new/old flat/house, construction, extension, or renovation. Also for purchase of plot (max 75% of cost).</li>
                    <li><strong>Quantum:</strong> Need-based for construction/purchase. Maximum ₹500 Lakh. </li>
                    <li><strong>Margin/LTV Slabs:</strong>
                        <ul>
                            <li>Loan ≤ ₹30L: 10% Margin (90% LTV).</li>
                            <li>Loan ₹30L to ₹75L: 20% Margin (80% LTV).</li>
                            <li>Loan > ₹75L: 25% Margin (75% LTV).</li>
                        </ul>
                    </li>
                    <li><strong>Repayment:</strong> Up to 30 years. EMI should not exceed 60% of monthly income.</li>
                </ul>

                <h3>Education Loan</h3>
                <ul>
                    <li><strong>Purpose:</strong> Higher education in India and abroad (graduation, post-graduation, professional courses).</li>
                    <li><strong>Quantum:</strong> Up to ₹10 Lacs (India), Up to ₹20 Lacs (Abroad).</li>
                    <li><strong>Margin:</strong> Nil for loans up to ₹4 Lacs. 5% for ₹4-7.5L. 15% for above ₹7.5L.</li>
                    <li><strong>Moratorium:</strong> Course duration + 1 year OR 6 months after getting job, whichever is earlier.</li>
                </ul>
            `
        },
        {
            id: "recovery_npa",
            title: "2. Recovery, NPA & Provisioning",
            content: `
                <p><strong>Goal:</strong> Maintaining asset quality through rigorous monitoring and following IRAC norms for provisioning.</p>
                
                <h3>SMA & NPA Classification</h3>
                <ul>
                    <li><strong>SMA (Special Mention Accounts):</strong>
                        <ul>
                            <li>SMA-0: Overdue 1-30 days.</li>
                            <li>SMA-1: Overdue 31-60 days.</li>
                            <li>SMA-2: Overdue 61-90 days.</li>
                        </ul>
                    </li>
                    <li><strong>NPA status:</strong> Overdue period exceeding 90 days for Term Loans, Bills, and CC/OD (Out of Order).</li>
                    <li><strong>Out of Order:</strong> CC/OD account where outstanding balance remains in excess of sanctioned limit/drawing power continuously for 90 days.</li>
                </ul>

                <h3>NPA Categories</h3>
                <ul>
                    <li><strong>Sub-standard Asset:</strong> NPA for period ≤ 12 months.</li>
                    <li><strong>Doubtful Asset:</strong> Sub-standard for > 12 months. Further classified as D1, D2, D3.</li>
                    <li><strong>Loss Asset:</strong> Asset identified as loss by bank/auditor but not fully written off.</li>
                </ul>

                <h3>Provisioning Rates (Detailed)</h3>
                <ul>
                    <li><strong>Standard Assets:</strong>
                        <ul>
                            <li>Direct Agri/SME: 0.25%</li>
                            <li>Commercial Real Estate (CRE): 1.00%</li>
                            <li>Other general loans: 0.40%</li>
                        </ul>
                    </li>
                    <li><strong>Sub-standard Assets:</strong> 15% (Secured) / 25% (Unsecured/Total).</li>
                    <li><strong>Doubtful Assets (Secured portion):</strong>
                        <ul>
                            <li>D1 (up to 1 yr): 25%</li>
                            <li>D2 (1-3 yrs): 40%</li>
                            <li>D3 (> 3 yrs): 100%</li>
                        </ul>
                    </li>
                    <li><strong>Unsecured Portion of Doubtful/Loss Assets:</strong> 100%.</li>
                </ul>

                <h3>Recovery Mechanisms</h3>
                <ul>
                    <li><strong>SARFAESI Act 2002:</strong> Enables banks to enforce security without court intervention for loans ≥ ₹1 Lakh (NPA for ≥60 days). Bank can take possession and sell secured assets.</li>
                    <li><strong>DRT (Debt Recovery Tribunal):</strong> For recovery of debts ≥ ₹20 Lacs (earlier ₹10 Lacs, amended in 2016).</li>
                    <li><strong>Lok Adalat:</strong> Alternative dispute resolution mechanism for speedy settlement of claims.</li>
                    <li><strong>IBC (Insolvency & Bankruptcy Code):</strong> Corporate insolvency resolution process initiated by financial creditors for default ≥ ₹1 Crore (reduced from ₹1 Lakh during COVID).</li>
                </ul>
            `
        },
        {
            id: "audit_inspection",
            title: "3. Audit, Inspection & Compliance",
            content: `
                <h3>Internal Control Framework</h3>
                <p>The bank follows the <strong>Three Lines of Defense</strong> model: 1. Business Units (Source), 2. Compliance/Risk (Monitoring), 3. Internal Audit (Independent Assurance).</p>

                <h3>Compliance Function</h3>
                <ul>
                    <li><strong>Role:</strong> Chief Compliance Officer (CCO) manages compliance risk. <strong>Testing:</strong> HO conducts testing on 25% of branches every quarter.</li>
                    <li><strong>KYC Cycles:</strong> High Risk (re-KYC every 2 yrs), Medium Risk (8 yrs), Low Risk (10 yrs).</li>
                    <li><strong>AML (Anti-Money Laundering):</strong> Continuous monitoring of transactions, reporting suspicious activities to FIU-IND.</li>
                </ul>

                <h3>Audit Types & Periodicity</h3>
                <ul>
                    <li><strong>RBIA (Risk Based Internal Audit):</strong> High Risk (9 mo), Medium (12 mo), Low (15-18 mo).</li>
                    <li><strong>Concurrent Audit:</strong> Covers 50% of risk/deposits by volume. Mandatory for Large/Main branches.</li>
                    <li><strong>Revenue Audit:</strong> Half-yearly. Checks for income leakage (Interest/Charges).</li>
                    <li><strong>IS Audit:</strong> Annual audit of IT systems/infrastructure by CERT-In empaneled auditors.</li>
                    <li><strong>Statutory Audit:</strong> Annual external audit by Chartered Accountants appointed by shareholders/RBI.</li>
                </ul>

                <h3>Inspection Framework</h3>
                <ul>
                    <li><strong>RBI Inspection:</strong> Periodic inspection by Reserve Bank to assess financial health, compliance, risk management.</li>
                    <li><strong>NABARD Inspection:</strong> For RRBs, NABARD conducts supervisory inspections to ensure adherence to rural banking norms.</li>
                    <li><strong>Internal Inspection:</strong> Surprise inspections by Regional Offices to check operations, cash, records.</li>
                </ul>
            `
        },
        {
            id: "general_banking",
            title: "4. General Banking & Operations",
            content: `
                <h3>Customer Service & Operations</h3>
                <ul>
                    <li><strong>Locker Rules:</strong> Lockers must be operated at least once a year. Nomination forms: <strong>SL1/SL1A</strong> (Add), <strong>SL2</strong> (Cancel), <strong>SL3</strong> (Change).</li>
                    <li><strong>KYC Standards:</strong> 
                        <ul>
                            <li>CTR (Cash Transaction Report): Cumulative cash >₹10 Lacs in a month.</li>
                            <li>STR (Suspicious Transaction Report): Within 7 days of confirmation.</li>
                            <li>NTR (Non-profit Transaction Report): For NGOs, trusts, charitable organizations.</li>
                        </ul>
                    </li>
                    <li><strong>Tandon Committee Methods:</strong> Method 1 (MPBF = 75% of WC gap) - used for SME units.</li>
                    <li><strong>Cheque Validity:</strong> 3 months from date of issue (as per RBI guidelines).</li>
                </ul>

                <h3>Important Banking Laws</h3>
                <ul>
                    <li><strong>Gresham's Law:</strong> 'Bad money drives out good'. People hoard precious-metal coins and spend debased ones when face value is same.</li>
                    <li><strong>Section 131 NI Act:</strong> Protection to collecting banker for crossed cheques.</li>
                    <li><strong>Section 124 NI Act:</strong> Special Crossing (Bank name with/without lines).</li>
                    <li><strong>Section 138 NI Act:</strong> Dishonor of cheque for insufficiency of funds - criminal offense (punishment: fine up to 2x cheque amount or imprisonment up to 2 years).</li>
                </ul>

                <h3>Account Types</h3>
                <ul>
                    <li><strong>Savings Account:</strong> Individual/Joint accounts with limited transactions. Interest calculated daily, credited quarterly/half-yearly.</li>
                    <li><strong>Current Account:</strong> For businesses. Unlimited transactions, no interest (per RBI norms). Overdraft facility available.</li>
                    <li><strong>Fixed Deposit:</strong> Lump sum deposit for fixed tenure. Higher interest than savings. Premature withdrawal with penalty.</li>
                    <li><strong>Recurring Deposit:</strong> Fixed monthly deposit for fixed tenure. Interest similar to FD. Builds savings discipline.</li>
                </ul>
            `
        },
        {
            id: "credit_assessment",
            title: "5. Credit Assessment & Risk Rating",
            content: `
                <h3>Credit Scoring & CIBIL</h3>
                <ul>
                    <li><strong>CIBIL Score Range:</strong> 300 to 900. Score >750 considered excellent for retail lending.</li>
                    <li><strong>Credit Information Companies:</strong> CIBIL, Equifax, Experian, CRIF High Mark (licensed by RBI).</li>
                    <li><strong>Negative Markers:</strong> Defaults, Settlements, Write-offs reduce creditworthiness significantly.</li>
                    <li><strong>Factors Affecting Score:</strong> Payment history (35%), Credit utilization (30%), Credit history length (15%), Credit mix (10%), New credit inquiries (10%).</li>
                </ul>

                <h3>Internal Risk Rating Models</h3>
                <ul>
                    <li><strong>For Retail/SME:</strong> Risk ratings AAA (Low Risk) to D (Default). Interest rates vary based on rating.</li>
                    <li><strong>Parameters Assessed:</strong>
                        <ul>
                            <li>Financial - Income stability, debt-to-income ratio, existing obligations</li>
                            <li>Business - Nature of business, cash flow, industry risk</li>
                            <li>Conduct - Past repayment behavior, relationship with bank</li>
                            <li>Management - Experience, integrity, succession planning</li>
                        </ul>
                    </li>
                    <li><strong>Risk-Based Pricing:</strong> Better rated customers get lower ROI; higher risk = higher pricing.</li>
                </ul>

                <h3>Financial Analysis</h3>
                <ul>
                    <li><strong>Key Ratios:</strong> Debt-to-Equity, Current Ratio, DSCR (Debt Service Coverage Ratio), Interest Coverage Ratio.</li>
                    <li><strong>DSCR:</strong> (Net Operating Income / Total Debt Service). Minimum 1.5x preferred for term loans.</li>
                    <li><strong>Cash Flow Analysis:</strong> Operating cash flow should adequately cover debt obligations.</li>
                </ul>

                <h3>Collateral Valuation</h3>
                <ul>
                    <li><strong>Property Valuation:</strong> Done by bank-empaneled valuers. Forced Sale Value (FSV) = 75% of Fair Market Value.</li>
                    <li><strong>LTV Caps:</strong> RBI mandates maximum Loan-to-Value ratios for various asset classes to control risk exposure.</li>
                    <li><strong>Collateral Security:</strong> Primary (charged asset), Collateral (additional security), Guarantee (personal/corporate).</li>
                </ul>
            `
        },
        {
            id: "priority_sector",
            title: "6. Priority Sector Lending (PSL)",
            content: `
                <h3>PSL Targets for RRBs</h3>
                <ul>
                    <li><strong>Overall Target:</strong> 75% of Adjusted Net Bank Credit (ANBC) or Credit Equivalent Amount of Off-Balance Sheet Exposure (CEOBE), whichever is higher.</li>
                    <li><strong>Agriculture:</strong> 18% of ANBC (includes agri infrastructure, ancillary activities)</li>
                    <li><strong>Micro Enterprises:</strong> 7.5% of ANBC</li>
                    <li><strong>Weaker Sections:</strong> 12% of ANBC (SC/ST borrowers, small/marginal farmers, artisans)</li>
                </ul>

                <h3>PSL Categories (Key Segments)</h3>
                <ul>
                    <li><strong>Agriculture:</strong> Loans to farmers (crop, equipment, allied activities), agri-infrastructure, Kisan Credit Card.</li>
                    <li><strong>MSME:</strong> Manufacturing (investment up to ₹50 Cr), Services (investment up to ₹20 Cr).</li>
                    <li><strong>Education:</strong> Loans for vocational/higher education up to ₹10 Lacs in India, ₹20 Lacs abroad.</li>
                    <li><strong>Housing:</strong> Loans up to ₹35 Lacs in metropolitan areas, ₹25 Lacs in other areas (for houses up to certain carpet area).</li>
                    <li><strong>Others:</strong> Loans to Self-Help Groups (SHGs), Renewable Energy projects, Social Infrastructure.</li>
                </ul>

                <h3>Compliance & Penalties</h3>
                <ul>
                    <li><strong>Shortfall:</strong> Banks failing to achieve PSL targets must contribute shortfall amount to RIDF (Rural Infrastructure Development Fund) managed by NABARD.</li>
                    <li><strong>PSL Certificates (PSLC):</strong> Banks can trade PSL certificates to meet targets through inter-bank market.</li>
                    <li><strong>Categories of PSLC:</strong> PSLC-Agriculture, PSLC-SF/MF (Small & Marginal Farmers), PSLC-Micro Enterprise, PSLC-General.</li>
                </ul>

                <h3>Special Programs</h3>
                <ul>
                    <li><strong>SHG-Bank Linkage:</strong> Microfinance through Self-Help Groups. Groups of 10-20 members get group loans.</li>
                    <li><strong>JLG (Joint Liability Group):</strong> Small farmers form groups for collective lending without collateral.</li>
                    <li><strong>Kisan Credit Card (KCC):</strong> Revolving credit for crop production, allied activities. Interest subvention available.</li>
                </ul>
            `
        },
        {
            id: "digital_banking",
            title: "7. Digital Banking & CBS Operations",
            content: `
                <h3>Core Banking System (CBS)</h3>
                <ul>
                    <li><strong>Definition:</strong> CBS is a centralized banking platform where all branches are connected. Customers can operate accounts from any branch (Anywhere Banking).</li>
                    <li><strong>Key Features:</strong> Real-time processing, centralized database, 24x7 availability, multi-channel access.</li>
                    <li><strong>Maker-Checker Concept:</strong> Critical transactions require dual authorization (one initiates, another approves) to prevent fraud.</li>
                    <li><strong>Benefits:</strong> Reduced operational costs, faster service, better MIS, enhanced customer experience.</li>
                </ul>

                <h3>Digital Payment Systems</h3>
                <ul>
                    <li><strong>UPI (Unified Payments Interface):</strong> Real-time payment system developed by NPCI. Instant fund transfer using VPA (Virtual Payment Address).</li>
                    <li><strong>NEFT (National Electronic Funds Transfer):</strong> Batch processing (half-hourly settlements). Available 24x7 from Dec 2019.</li>
                    <li><strong>RTGS (Real Time Gross Settlement):</strong> Real-time high-value transfers. Minimum ₹2 Lacs. Settlement happens individually and immediately.</li>
                    <li><strong>IMPS:</strong> Immediate Payment Service. 24x7 instant fund transfer using mobile/internet banking.</li>
                    <li><strong>BHIM:</strong> Bharat Interface for Money. UPI-based mobile app for digital payments.</li>
                </ul>

                <h3>Digital Initiatives</h3>
                <ul>
                    <li><strong>Aadhaar eKYC:</strong> Paperless account opening using Aadhaar authentication and biometric verification.</li>
                    <li><strong>Video KYC:</strong> Remote account opening via video call with customer consent and live geo-tagging.</li>
                    <li><strong>Mobile Banking:</strong> Banking services on smartphone apps (balance inquiry, fund transfer, bill payments).</li>
                    <li><strong>Bharat QR Code:</strong> Interoperable QR code for merchant payments across UPI/Cards.</li>
                    <li><strong>DigiLocker:</strong> Digital document storage linked to Aadhaar for KYC purposes.</li>
                </ul>

                <h3>Cyber Security Best Practices</h3>
                <ul>
                    <li><strong>Password Policy:</strong> Regular password changes, strong passwords (alphanumeric + special chars), no sharing.</li>
                    <li><strong>Phishing Awareness:</strong> Verify sender emails, don't click suspicious links, never share OTP/PIN.</li>
                    <li><strong>System Audits:</strong> Regular IS audits, vulnerability assessments, penetration testing.</li>
                    <li><strong>Two-Factor Authentication:</strong> OTP/biometric authentication for critical transactions.</li>
                </ul>
            `
        },
        {
            id: "govt_schemes",
            title: "8. Government Schemes & Financial Inclusion",
            content: `
                <h3>PMJDY (Pradhan Mantri Jan Dhan Yojana)</h3>
                <ul>
                    <li><strong>Objective:</strong> Universal access to banking facilities with at least one basic bank account for every household.</li>
                    <li><strong>Features:</strong> Zero balance, RuPay debit card, accident insurance cover ₹1 Lakh, overdraft facility up to ₹10,000 (after satisfactory operation for 6 months).</li>
                    <li><strong>Target:</strong> Financial inclusion, Direct Benefit Transfer (DBT) enablement.</li>
                </ul>

                <h3>MUDRA (Micro Units Development & Refinance Agency)</h3>
                <ul>
                    <li><strong>Shishu:</strong> Loans up to ₹50,000</li>
                    <li><strong>Kishore:</strong> Loans from ₹50,001 to ₹5 Lacs</li>
                    <li><strong>Tarun:</strong> Loans from ₹5 Lacs to ₹10 Lacs</li>
                    <li><strong>Purpose:</strong> Support micro enterprises in non-farm sectors (manufacturing, trading, services).</li>
                    <li><strong>No Collateral:</strong> Loans are collateral-free, focus on viability of business.</li>
                </ul>

                <h3>Stand-Up India Scheme</h3>
                <ul>
                    <li><strong>Beneficiaries:</strong> SC/ST and Women entrepreneurs.</li>
                    <li><strong>Loan Range:</strong> ₹10 Lacs to ₹1 Crore for greenfield enterprises (manufacturing, services, trading).</li>
                    <li><strong>Margin:</strong> Maximum 25%. Repayment: Up to 7 years.</li>
                </ul>

                <h3>PM SVANidhi (Street Vendors Scheme)</h3>
                <ul>
                    <li><strong>Beneficiaries:</strong> Street vendors affected by COVID-19 lockdown.</li>
                    <li><strong>Loan Amount:</strong> ₹10,000 (1st tranche), ₹20,000 (2nd), ₹50,000 (3rd) based on timely repayment.</li>
                    <li><strong>Interest Subsidy:</strong> 7% interest subsidy on regular repayment. Digital transactions incentivized with cashback.</li>
                </ul>

                <h3>Atal Pension Yojana (APY)</h3>
                <ul>
                    <li><strong>Target:</strong> Unorganized sector workers (age 18-40 years).</li>
                    <li><strong>Pension Amount:</strong> Guaranteed pension of ₹1,000 to ₹5,000 per month after age 60, based on contribution.</li>
                    <li><strong>Government Co-contribution:</strong> 50% of contribution (max ₹1,000 per year) for eligible subscribers for 5 years (scheme launched in 2015).</li>
                </ul>

                <h3>Interest Subvention Schemes</h3>
                <ul>
                    <li><strong>Agriculture:</strong> Short-term crop loans up to ₹3 Lacs get interest subvention. Effective ROI can be as low as 4% for prompt repayers (additional 3% incentive).</li>
                    <li><strong>Purpose:</strong> Make credit affordable for farmers and boost agricultural productivity.</li>
                    <li><strong>Animal Husbandry:</strong> Subvention extended to dairy, poultry, fisheries loans.</li>
                </ul>
            `
        },
        {
            id: "grievance_redressal",
            title: "9. Customer Grievance Redressal & Banking Ombudsman",
            content: `
                <h3>Internal Grievance Mechanism</h3>
                <ul>
                    <li><strong>First Level:</strong> Branch Manager or designated Grievance Officer at branch.</li>
                    <li><strong>Second Level:</strong> Nodal Officer at Regional/Zonal Office.</li>
                    <li><strong>Third Level:</strong> Principal Nodal Officer at Head Office.</li>
                    <li><strong>Timeline:</strong> Complaint acknowledgment within 7 days, resolution within 30 days. If not resolved, escalate to Banking Ombudsman.</li>
                </ul>

                <h3>Banking Ombudsman Scheme</h3>
                <ul>
                    <li><strong>Introduction:</strong> RBI-appointed independent authority to resolve customer complaints against banks.</li>
                    <li><strong>Eligibility:</strong> Complaint must be filed within 1 year from bank's reply (or 1 year + 30 days if no reply received).</li>
                    <li><strong>Scope:</strong> Covers deposit accounts, loans, credit/debit cards, internet banking, ATM issues, levy of charges, non-adherence to RBI directives.</li>
                    <li><strong>Award Limit:</strong> Up to ₹20 Lacs as compensation (increased from ₹10 Lacs in 2017). Can also include ₹1 Lakh for mental agony/harassment.</li>
                    <li><strong>Cost:</strong> Free of charge for customers. No court fees or legal representation needed.</li>
                    <li><strong>Process:</strong> File complaint online/offline. BO investigates, conducts hearing if needed, passes award within 30 days (extendable to 60 days).</li>
                </ul>

                <h3>Common Complaint Categories</h3>
                <ul>
                    <li><strong>Deposit-related:</strong> Non-payment of term deposit proceeds, wrong TDS deduction, delay in account opening.</li>
                    <li><strong>Loan-related:</strong> Non-observance of MCLR guidelines, delays in loan sanction/disbursement, improper recovery practices.</li>
                    <li><strong>Card-related:</strong> Unauthorized transactions, denial of insurance claims, improper billing.</li>
                    <li><strong>Service Issues:</strong> ATM failures, non-adherence to home loan transfer guidelines, delay in issuing statements/passbooks.</li>
                </ul>

                <h3>Customer Protection Principles</h3>
                <ul>
                    <li><strong>Fair Treatment:</strong> No discrimination based on gender, religion, caste, or disability.</li>
                    <li><strong>Transparency:</strong> Clear disclosure of fees, charges, penalties, terms & conditions in vernacular language.</li>
                    <li><strong>Suitability:</strong> Recommend products suitable to customer needs and risk profile (KYC customer).</li>
                    <li><strong>Privacy:</strong> Maintain confidentiality of customer data as per IT Act and RBI guidelines.</li>
                    <li><strong>Grievance Redressal:</strong> Accessible, responsive mechanism with defined turnaround times.</li>
                </ul>
            `
        }
    ],
    questions: [
        { id: 1, q: "Who is the Nominee Director from NABARD on our Board of Directors?", options: ["Shri Manmohan", "Shri N.L.Sahoo", "Shri R.K. Gupta", "Shri S.K. Singh"], correct: 1, explanation: "Shri N.L.Sahoo is the current Nominee Director from NABARD on the Board of UPGB." },
        { id: 2, q: "What is Gresham's Law?", options: ["Good money drives out bad money", "Bad money drives out good money", "Supply creates demand", "Risk equals Reward"], correct: 1, explanation: "Gresham's Law states that 'Bad money drives out good' from circulation when legal tender laws fix their exchange value." },
        { id: 3, q: "What is the subvented ROI for a 'Regular' KCC account up to ₹3 Lacs?", options: ["4.00%", "7.00%", "9.00%", "10.00%"], correct: 1, explanation: "KCC loans up to ₹3 Lacs attract a 7% interest rate if handled regularly (subvented by NABARD/Govt)." },
        { id: 4, q: "What is the maximum repayment period for a Car Loan in UPGB?", options: ["36 months", "60 months", "84 months", "120 months"], correct: 2, explanation: "Car loans in UPGB have a maximum repayment period of 84 months (7 years)." },
        { id: 5, q: "What is the provision requirement for the 'Secured' portion of a D1 category NPA?", options: ["15%", "25%", "40%", "100%"], correct: 1, explanation: "Doubtful Category 1 (D1) requires a 25% provision on the secured portion and 100% on the unsecured portion." },
        { id: 6, q: "What is the Benchmark Prime Lending Rate (BPLR) of Uttar Pradesh Gramin Bank as per recent circulars?", options: ["10.50%", "12.00%", "14.25%", "15.00%"], correct: 2, explanation: "The current Benchmark Prime Lending Rate (BPLR) for UPGB is 14.25%." },
        { id: 7, q: "For a housing loan greater than ₹75 Lacs, what is the maximum LTV (Loan to Value) ratio allowed?", options: ["90%", "80%", "75%", "60%"], correct: 2, explanation: "For loans > ₹75 Lacs, the margin required is 25%, meaning the maximum LTV is 75%." },
        { id: 8, q: "What is the overdue period for SMA-2 classification?", options: ["1-30 days", "31-60 days", "61-90 days", "Above 90 days"], correct: 2, explanation: "SMA-2 (Special Mention Account-2) classification applies when account is overdue for 61-90 days." },
        { id: 9, q: "What is the minimum CIBIL score generally considered good for retail lending?", options: [" 600", "650", "700", "750"], correct: 3, explanation: "A CIBIL score above 750 is considered excellent for retail lending purposes." },
        { id: 10, q: "What is the Priority Sector Lending target for Agriculture in RRBs?", options: ["12%", "15%", "18%", "25%"], correct: 2, explanation: "RRBs must maintain 18% of ANBC towards agriculture lending as per PSL norms." },
        { id: 11, q: "Which payment system requires a minimum transaction amount of ₹2 Lacs?", options: ["NEFT", "IMPS", "RTGS", "UPI"], correct: 2, explanation: "RTGS (Real Time Gross Settlement) has a minimum transaction limit of ₹2 Lacs for high-value transfers." },
        { id: 12, q: "What is the maximum loan amount under MUDRA Tarun category?", options: ["₹50,000", "₹5 Lacs", "₹10 Lacs", "₹20 Lacs"], correct: 2, explanation: "MUDRA Tarun category provides loans from ₹5 Lacs to ₹10 Lacs for micro enterprises." },
        { id: 13, q: "What is the maximum award limit of Banking Ombudsman?", options: ["₹10 Lacs", "₹15 Lacs", "₹20 Lacs", "₹25 Lacs"], correct: 2, explanation: "The Banking Ombudsman can award compensation up to ₹20 Lacs (increased from ₹10 Lacs in 2017)." },
        { id: 14, q: "For how many months is a cheque valid from the date of issue?", options: ["1 month", "2 months", "3 months", "6 months"], correct: 2, explanation: "As per RBI guidelines, a cheque is valid for 3 months from the date of issue." },
        { id: 15, q: "What is the provision percentage for Standard Assets in Agriculture sector?", options: ["0.25%", "0.40%", "1.00%", "1.50%"], correct: 0, explanation: "Standard assets in Direct Agriculture and SME sectors require 0.25% provisioning." },
        { id: 16, q: "What is the minimum age for opening an APY (Atal Pension Yojana) account?", options: ["16 years", "18 years", "21 years", "25 years"], correct: 1, explanation: "Atal Pension Yojana is available for unorganized sector workers aged 18-40 years." },
        { id: 17, q: "Which Section of NI Act provides protection to collecting banker for crossed cheques?", options: ["Section 124", "Section 131", "Section 138", "Section 141"], correct: 1, explanation: "Section 131 of the Negotiable Instruments Act provides protection to collecting banker for crossed cheques." },
        { id: 18, q: "What is the re-KYC cycle for High Risk customers?", options: ["Every year", "Every 2 years", "Every 5 years", "Every 8 years"], correct: 1, explanation: "High Risk customers must undergo re-KYC every 2 years as per KYC norms." },
        { id: 19, q: "What is the RBIA periodicity for Medium Risk branches?", options: ["6 months", "9 months", "12 months", "15 months"], correct: 2, explanation: "Medium Risk branches undergo Risk Based Internal Audit (RBIA) every 12 months." },
        { id: 20, q: "What is the maximum education loan amount for studies abroad?", options: ["₹5 Lacs", "₹10 Lacs", "₹15 Lacs", "₹20 Lacs"], correct: 3, explanation: "Education loans for studies abroad can be sanctioned up to ₹20 Lacs." },
        { id: 21, q: "What is the margin requirement for housing loan between ₹30-75 Lacs?", options: ["10%", "15%", "20%", "25%"], correct: 2, explanation: "Housing loans between ₹30-75 Lacs require 20% margin (80% LTV)." },
        { id: 22, q: "What is the CTR (Cash Transaction Report) threshold amount?", options: ["₹5 Lacs", "₹10 Lacs", "₹20 Lacs", "₹50 Lacs"], correct: 1, explanation: "CTR must be filed when cumulative cash transactions exceed ₹10 Lacs in a month." },
        { id: 23, q: "What is the provision percentage for Commercial Real Estate (CRE) standard assets?", options: ["0.25%", "0.40%", "0.75%", "1.00%"], correct: 3, explanation: "Commercial Real Estate (CRE) standard assets require 1.00% provisioning." },
        { id: 24, q: "What is the minimum DSCR (Debt Service Coverage Ratio) preferred for term loans?", options: ["1.0x", "1.25x", "1.5x", "2.0x"], correct: 2, explanation: "A minimum DSCR of 1.5x is preferred for term loan sanctioning to ensure adequate repayment capacity." },
        { id: 25, q: "What is the overdraft limit under PMJDY after 6 months of satisfactory operation?", options: ["₹5,000", "₹10,000", "₹15,000", "₹20,000"], correct: 1, explanation: "PMJDY accounts offer an overdraft facility up to ₹10,000 after satisfactory operation for 6 months." },
        { id: 26, q: "For SARFAESI Act application, what is the minimum NPA overdue period?", options: ["30 days", "60 days", "90 days", "120 days"], correct: 1, explanation: "SARFAESI Act can be invoked for NPAs with overdue period of 60 days or more." },
        { id: 27, q: "What is the minimum loan amount for DRT (Debt Recovery Tribunal) jurisdiction?", options: ["₹10 Lacs", "₹15 Lacs", "₹20 Lacs", "₹25 Lacs"], correct: 2, explanation: "DRT handles recovery of debts ≥ ₹20 Lacs (amended from ₹10 Lacs in 2016)." },
        { id: 28, q: "What is the PSL target for Weaker Sections in RRBs?", options: ["10%", "12%", "15%", "18%"], correct: 1, explanation: "RRBs must lend 12% of ANBC to Weaker Sections (SC/ST, small farmers, etc.) under PSL." },
        { id: 29, q: "What is the overall PSL target for RRBs?", options: ["40%", "60%", "75%", "85%"], correct: 2, explanation: "Regional Rural Banks must achieve 75% PSL target of ANBC or CEOBE, whichever is higher." },
        { id: 30, q: "What is the Forced Sale Value (FSV) as percentage of Fair Market Value?", options: ["50%", "60%", "75%", "80%"], correct: 2, explanation: "Forced Sale Value (FSV) is typically calculated as 75% of the Fair Market Value for property valuation." },
        { id: 31, q: "What does CBS stand for in banking?", options: ["Central Banking System", "Core Banking Solution", "Customer Banking Service", "Commercial Banking Standard"], correct: 1, explanation: "CBS stands for Core Banking Solution - a centralized banking platform connecting all branches." },
        { id: 32, q: "Which organization developed the UPI payment system?", options: ["RBI", "NPCI", "SEBI", "NABARD"], correct: 1, explanation: "UPI (Unified Payments Interface) was developed by NPCI (National Payments Corporation of India)." },
        { id: 33, q: "What is the maximum loan range under Stand-Up India Scheme?", options: ["₹10 L - ₹50 L", "₹10 L - ₹1 Cr", "₹1 Cr - ₹5 Cr", "₹5 Cr - ₹10 Cr"], correct: 1, explanation: "Stand-Up India provides loans ranging from ₹10 Lacs to ₹1 Crore for SC/ST and Women entrepreneurs." },
        { id: 34, q: "What is the provision for Sub-standard unsecured assets?", options: ["15%", "20%", "25%", "40%"], correct: 2, explanation: "Sub-standard unsecured assets require 25% provisioning as per IRAC norms." },
        { id: 35, q: "What is the maximum period for education loan moratorium?", options: ["Course + 6 months", "Course + 1 year", "Course + 2 years", "Course + 3 years"], correct: 1, explanation: "Education loan moratorium is Course duration + 1 year OR 6 months after getting job, whichever is earlier." },
        { id: 36, q: "What is the minimum SARFAESI loan amount threshold?", options: ["₹50,000", "₹1 Lakh", "₹5 Lacs", "₹10 Lacs"], correct: 1, explanation: "SARFAESI Act can be invoked for secured loans of ₹1 Lakh and above that are NPA for 60+ days." },
        { id: 37, q: "What is the PSL target for Micro Enterprises in RRBs?", options: ["5%", "7.5%", "10%", "12%"], correct: 1, explanation: "RRBs must maintain 7.5% of ANBC towards Micro Enterprises lending under PSL norms." },
        { id: 38, q: "What is the maximum housing loan amount eligible for PSL in metropolitan cities?", options: ["₹25 Lacs", "₹28 Lacs", "₹35 Lacs", "₹50 Lacs"], correct: 2, explanation: "Housing loans up to ₹35 Lacs in metropolitan areas qualify for Priority Sector Lending." },
        { id: 39, q: "How many branches does HO test for compliance every quarter?", options: ["10%", "25%", "50%", "100%"], correct: 1, explanation: "Head Office conducts compliance testing on 25% of branches every quarter." },
        { id: 40,q: "What is the maximum margin for education loans above ₹7.5 Lacs?", options: ["5%", "10%", "15%", "20%"], correct: 2, explanation: "Education loans above ₹7.5 Lacs require 15% margin from the student/guardian." },
        { id: 41, q: "A Sub-standard asset becomes Doubtful after how many months?", options: ["6 months", "12 months", "18 months", "24 months"], correct: 1, explanation: "An asset that remains Sub-standard for more than 12 months gets classified as Doubtful." },
        { id: 42, q: "What is the MUDRA Shishu loan limit?", options: ["Up to ₹50,000", "Up to ₹1 Lac", "Up to ₹3 Lacs","Up to ₹5 Lacs"], correct: 0, explanation: "MUDRA Shishu category provides loans up to ₹50,000 for micro enterprises." },
        { id: 43, q: "What is the provision for D3 (Doubtful-3) secured assets?", options: ["25%", "40%", "75%", "100%"], correct: 3, explanation: "Doubtful-3 category (doubtful for >3 years) requires 100% provision even on secured portion." },
        { id: 44, q: "Which locker nomination form is used to ADD a nominee?", options: ["SL1", "SL2", "SL3", "SL4"], correct: 0, explanation: "Form SL1/SL1A is used to add/register a nominee for locker facilities." },
        { id: 45, q: "What is the maximum quantum multiplier for salaried with GMI > ₹1.5L for car loans?", options: ["24x", "30x", "36x", "48x"], correct: 2, explanation: "Salaried individuals with Gross Monthly Income > ₹1.5 Lacs can get car loans up to 36 times their GMI." },
        { id: 46, q: "NEFT settlements happen at what frequency?", options: ["Hourly", "Half-hourly", "15 minutes", "Real-time"], correct: 1, explanation: "NEFT operates on half-hourly batch processing settlements, though available 24x7 since Dec 2019." },
        { id: 47, q: "What is the maximum compensation for mental agony under Banking Ombudsman?", options: ["₹50,000", "₹1 Lakh", "₹5 Lacs", "₹10 Lacs"], correct: 1, explanation: "Banking Ombudsman can award up to ₹1 Lakh specifically for mental agony/harassment in addition to other compensation." },
        { id: 48, q: "What is the IBC minimum default amount for initiating insolvency?", options: ["₹1 Lakh", "₹10 Lacs", "₹1 Crore", "₹10 Crores"], correct: 2, explanation: "Currently, Insolvency & Bankruptcy Code can be initiated for defaults of ₹1 Crore or more." },
        { id: 49, q: "How many times must a locker be operated minimally per year?", options: ["Once", "Twice", "Four times", "No minimum"], correct: 0, explanation: "As per locker rules, lockers must be operated at least once a year." },
        { id: 50, q: "What is the PMJDY accident insurance cover amount?", options: ["₹50,000", "₹1 Lakh", "₹2 Lacs", "₹5 Lacs"], correct: 1, explanation: "PMJDY accounts come with RuPay debit card having ₹1 Lakh accident insurance cover." },
        { id: 51, q: "Which committee's method is used for working capital assessment with MPBF = 75% of WC gap?", options: ["Nayak Committee", "Tandon Committee", "Narasimham Committee", "Rangarajan Committee"], correct: 1, explanation: "Tandon Committee Method 1 uses MPBF = 75% of Working Capital gap for SME financing." },
        { id: 52, q: "What is the penalty under Section 138 NI Act for cheque dishonor?", options: ["Fine only", "Imprisonment only", "Fine up to 2x amount OR imprisonment up to 2 yrs", "Only civil liability"], correct: 2, explanation: "Section 138 prescribes punishment of fine up to twice the cheque amount OR imprisonment up to 2 years for dishonor due to insufficient funds." },
        { id: 53, q: "What is the maximum education loan amount for studies in India?", options: ["₹5 Lacs", "₹7.5 Lacs", "₹10 Lacs", "₹15 Lacs"], correct: 2, explanation: "Education loans for studies in India can be sanctioned up to ₹10 Lacs." },
        { id: 54, q: "What is the margin requirement for car loans?", options: ["10%", "15%", "20%", " 25%"], correct: 1, explanation: "Car loans require 15% margin on the on-road price of the vehicle." },
        { id: 55, q: "When was NEFT made available 24x7?", options: ["Jan 2018", "Dec 2019", "Mar 2020", "Jan 2021"], correct: 1, explanation: "NEFT (National Electronic Funds Transfer) was made available 24x7 from December 2019." },
        { id: 56, q: "What is the re-KYC period for Low Risk customers?", options: ["2 years", "5 years", "8 years", "10 years"], correct: 3, explanation: "Low Risk customers undergo re-KYC every 10 years as per KYC norms." },
        { id: 57, q: "What percentage of branches require concurrent audit coverage by volume?", options: ["25%", "40%", "50%", "75%"], correct: 2, explanation: "Concurrent Audit must cover 50% of risk/deposits by volume and is mandatory for Large/Main branches." },
        { id: 58, q: "How often is Revenue Audit conducted?", options: ["Quarterly", "Half-yearly", "Annually", "Bi-annually"], correct: 1, explanation: "Revenue Audit is conducted half-yearly to check for income leakage in Interest and Charges." },
        { id: 59, q: "What is the MUDRA Kishore loan range?", options: ["Up to ₹50,000", "₹50,001 - ₹5 Lacs", "₹5 Lacs - ₹10 Lacs", "Above ₹10 Lacs"], correct: 1, explanation: "MUDRA Kishore category provides loans from ₹50,001 to ₹5 Lacs." },
        { id: 60, q: "What is the provision for D2 (Doubtful-2) secured assets?", options: ["15%", "25%", "40%", "100%"], correct: 2, explanation: "Doubtful-2 category (doubtful for 1-3 years) requires 40% provision on secured portion." }
    ]
};
