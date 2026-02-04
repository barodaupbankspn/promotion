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
                </ul>

                <h3>Audit Types & Periodicity</h3>
                <ul>
                    <li><strong>RBIA (Risk Based Internal Audit):</strong> High Risk (9 mo), Medium (12 mo), Low (15-18 mo).</li>
                    <li><strong>Concurrent Audit:</strong> Covers 50% of risk/deposits by volume. Mandatory for Large/Main branches.</li>
                    <li><strong>Revenue Audit:</strong> Half-yearly. Checks for income leakage (Interest/Charges).</li>
                    <li><strong>IS Audit:</strong> Annual audit of IT systems/infrastructure by CERT-In empaneled auditors.</li>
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
                        </ul>
                    </li>
                    <li><strong>Tandon Committee Methods:</strong> Method 1 (MPBF = 75% of WC gap) - used for SME units.</li>
                </ul>

                <h3>Important Banking Laws</h3>
                <ul>
                    <li><strong>Gresham's Law:</strong> 'Bad money drives out good'. People hoard precious-metal coins and spend debased ones when face value is same.</li>
                    <li><strong>Section 131 NI Act:</strong> Protection to collecting banker for crossed cheques.</li>
                    <li><strong>Section 124 NI Act:</strong> Special Crossing (Bank name with/without lines).</li>
                </ul>
            `
        }
    ],
    questions: [
        {
            id: 1,
            q: "Who is the Nominee Director from NABARD on our Board of Directors?",
            options: ["Shri Manmohan", "Shri N.L.Sahoo", "Shri R.K. Gupta", "Shri S.K. Singh"],
            correct: 1,
            explanation: "Shri N.L.Sahoo is the current Nominee Director from NABARD on the Board of UPGB."
        },
        {
            id: 50,
            q: "What is Gresham's Law?",
            options: ["Good money drives out bad money", "Bad money drives out good money", "Supply creates demand", "Risk equals Reward"],
            correct: 1,
            explanation: "Gresham's Law states that 'Bad money drives out good money' from circulation when legal tender laws fix their exchange value."
        },
        {
            id: 201,
            q: "What is the subvented ROI for a 'Regular' KCC account up to ₹3 Lacs?",
            options: ["4.00%", "7.00%", "9.00%", "10.00%"],
            correct: 1,
            explanation: "KCC loans up to ₹3 Lacs attract a 7% interest rate if handled regularly (subvented by NABARD/Govt)."
        },
        {
            id: 202,
            q: "What is the maximum repayment period for a Car Loan in UPGB?",
            options: ["36 months", "60 months", "84 months", "120 months"],
            correct: 2,
            explanation: "Car loans in UPGB have a maximum repayment period of 84 months (7 years)."
        },
        {
            id: 203,
            q: "What is the provision requirement for the 'Secured' portion of a D1 category NPA?",
            options: ["15%", "25%", "40%", "100%"],
            correct: 1,
            explanation: "Doubtful Category 1 (D1) requires a 25% provision on the secured portion and 100% on the unsecured portion."
        },
        {
            id: 204,
            q: "What is the Benchmark Prime Lending Rate (BPLR) of Uttar Pradesh Gramin Bank as per recent circulars?",
            options: ["10.50%", "12.00%", "14.25%", "15.00%"],
            correct: 2,
            explanation: "The current Benchmark Prime Lending Rate (BPLR) for UPGB is 14.25%."
        },
        {
            id: 205,
            q: "For a housing loan greater than ₹75 Lacs, what is the maximum LTV (Loan to Value) ratio allowed?",
            options: ["90%", "80%", "75%", "60%"],
            correct: 2,
            explanation: "For loans > ₹75 Lacs, the margin required is 25%, meaning the maximum LTV is 75%."
        }
    ]
};
