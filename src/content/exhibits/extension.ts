export const extension = `
capex|replacement|Replacement equipment|£k. The old machine is sold on day one. Fresh equipment is installed and available immediately. Capitalise installation and depreciate straight line over five years. No tax.|A11-m67897
Old cost=90|Accumulated charge=60|Sale proceeds=20+n|New equipment=100|Installation=10|New residual=5
old carrying value=a-b|signed disposal gain=c-A|new capitalised cost=d+e|net investing outflow as a positive amount=C-c|first full year charge=(C-f)/5|closing equipment value=C-E
Why reverse any disposal gain or loss when reconciling profit to operating cash?|Sale proceeds belong in investing flows|The buyer pays no cash|Gains are a financing flow|Subtracting a gain or adding back a loss prevents double counting when the whole cash receipt appears in investing flows.
30 0 110 80 21 89

impairment|recover|Asset recovery test|£m. A single asset uses the higher of value in use and fair value less disposal costs. Ignore tax. Depreciate the post-test amount equally over four years with no residual.|A11-m67899
Original cost=160|Depreciation to date=40|Fair value=90+n|Disposal costs=6|Value in use=98
pre-test carrying amount=a-b|fair value net of exit costs=c-d|recoverable amount=max(B,e)|expense required=max(0,A-C)|next annual charge=(A-D)/4
If recoverable amount exceeds carrying value in an initial cost-model test, what is the impairment expense?|Zero|The excess is a negative expense|The entire carrying value|An initial impairment test recognises a shortfall only. Excess recovery capacity does not automatically create a revaluation gain.
120 94 98 22 24.5

issuance|amortise|Term loan at par|£k. Annual interest uses opening debt. Equal principal is paid at each year end for four years. Ignore fees.|F8-m00054
Initial borrowing=80+4*n|Annual rate (%)=8|Original term (years)=4
annual principal instalment=a/c|first year cash interest=a*b/100|first total payment=A+B|second year interest=(a-A)*b/100|total cash paid over the first two years=C+A+D
How do scheduled payments evolve?|Total payments decline|Principal rises each period|Interest stays constant|Principal instalments stay fixed while interest declines with outstanding principal.
30 9.6 39.6 7.2 76.8

links|allowance|Receivables provision|£k. All sales are on credit. Write-offs use the opening loss allowance. Top it up to the required percentage of closing gross balances. No recoveries.|A9-m67882
Opening gross=80|Sales=100+n|Collections=90|Write-offs=4|Opening allowance=6|Required allowance (%)=5
closing gross receivables=a+b-c-d|allowance before the top-up=e-d|required closing allowance=A*f/100|impairment expense for the period=C-B|net receivables at close=A-C
How does a fully provided write-off affect net receivables at that instant?|No change|Net receivables rise|They fall by the full write-off|The gross receivable and its allowance decline equally. A later provision update is a separate entry.
96 2 4.8 2.8 91.2

working|discount|Supplier early payment option|£k. Discount applies to the whole invoice. Use 365 days and simple annualisation of the period return. Funding is available at the stated simple rate.|F19-m00121
Invoice=100|Discount (%)=2|Early payment day=10|Standard due day=40+n|Funding rate (%)=8
early remittance=a*(1-b/100)|funding days saved by paying late=d-c|period return on paying early in per cent=100*(a-A)/A|simple annualised return in per cent=C*365/B|net benefit after borrowing to pay early=a-A-A*e/100*B/365
What is the correct denominator for the discount return?|Cash actually advanced early|Full-year sales|Interest on unrelated debt|Compare the saving with the smaller amount that must be paid early and held out of cash for the extra days.
98 40 2.04082 18.62245 1.14082

deferred|unbilled|Agency cut-off|£k. Fees are earned evenly over the six-month contract. Conditional unbilled work is a contract asset. Invoices are unconditional. Opening balances are zero.|F4-m00025
Contract fee=120+6*n|Elapsed months=4|Invoiced=80|Paid=60|Costs incurred and paid=50
fees earned=a*b/6|unconditional receivable=c-d|unbilled contract asset=A-c|gross profit=A-e|cash received as a percentage of earned fees=100*d/A
What moves when earned unbilled work is invoiced?|A contract asset becomes a receivable|Revenue is earned again|Cash arrives immediately|The right becomes unconditional on invoicing under these terms. Collection still requires payment.
120 20 40 70 50

time|ratequote|Deposit quote comparison|A bank compounds monthly. Compare with an annual effective alternative. Ignore tax, fees and withdrawals.|F8-m00055
Deposit (£k)=100|Nominal annual rate (%)=3+n/10|Alternative effective (%)=4|Years=2
monthly interest rate in per cent=b/12|first month interest in £=a*1000*A/100|annual effective rate in per cent=100*((1+A/100)^12-1)|two-year balance in £k=a*(1+A/100)^(12*d)|signed advantage over alternative in £k=D-a*(1+c/100)^d
Which rate should be compared across compounding conventions?|Effective annual rate|Monthly rate versus annual rate|Deposit balance alone|Convert both offers to the same period and compounding basis before comparing yields.
0.33333 333.33333 4.07415 108.3143 0.1543

npv|ration|Capital rationing|£m. Three indivisible independent projects. The choice is between A alone or B and C together. PVs are gross of initial costs.|F16-m00103
A cost=100|A inflow PV=110+n|B cost=60|B inflow PV=75|C cost=40|C inflow PV=52
NPV of A=b-a|B profitability index=d/c|C profitability index=f/e|joint NPV of B and C=d+f-c-e|incremental NPV of B and C over A=D-A
What should drive the decision at equal total cost?|Higher combined NPV|Largest individual receipt|Lowest average initial cost per project|The feasible projects must be compared as complete portfolios. Ranking by individual scale can miss the better combination.
20 1.25 1.3 27 7

terminal|dividend|Stable dividend model|Annual per-share amounts in £. The dividend was paid today. Growth is permanent. Use a constant cost of equity exceeding growth.|F11-m00068
Just-paid dividend=1+n/10|Annual growth (%)=3|Equity return (%)=8|Observed price=40
next dividend=a*(1+b/100)|model intrinsic value=A*100/(c-b)|forward dividend yield on observed price in per cent=100*A/d|implied required return at observed price in per cent=C+b|signed valuation upside in per cent=100*(B/d-1)
Why use the cost of equity?|Dividends are shareholder cash flows|Dividends are paid to lenders first|Growth cancels financial risk|Cash flows available only to equity should be matched with a shareholder discount rate.
2.06 41.2 5.15 8.15 3

fcff|forecast|Operating forecast bridge|£m. Cost of sales moves directly with revenue. Other overheads are fixed. Depreciation is excluded from both cost lines.|F18-m00115
Base sales=200|Volume growth (%)=n|Price growth (%)=5|Cost of sales (%)=60|Cash overheads=30|Depreciation=8
sales at old prices=a*(1+b/100)|forecast sales=A*(1+c/100)|gross profit=B*(1-d/100)|EBIT after overheads=C-e-f|operating leverage proxy as gross profit divided by EBIT=C/D
Why does adding growth percentages understate forecast revenue here?|Higher prices apply to additional units too|Fixed costs change sales volume|Price growth is tax deductible|Positive volume and price changes interact. Multiplying the two growth factors includes their cross term.
220 231 92.4 54.4 1.69853

fcfe|payout|Buyback capacity|£m except share price. Dividends are paid on opening shares before the repurchase. Ignore transaction costs and fractional share limits.|F5-m00034
Opening cash=30|Current FCFE=20+n|Required reserve=25|Dividend per share (£)=0.5|Opening shares (m)=40|Buyback price (£)=5
cash dividends=d*e|available repurchase budget=a+b-c-A|shares repurchased in millions=B/f|shares outstanding after repurchase in millions=e-C|total payout as a percentage of FCFE=100*(A+B)/b
Why can the payout ratio exceed 100% in this exercise?|Cash held above the reserve is drawn down|Repurchases create operating cash|FCFE excludes all financing by definition|Prior excess cash is available in addition to this period’s cash flow. A recurring distribution needs a sustainable source.
20 15 3 37 116.66667

comps|growthpeer|Forward peer screen|£m except multiple. Peer values are enterprise values. Estimate a target using the simple mean of two forward EV to sales multiples.|F11-m00067
Peer A EV=240|Peer A sales=120|Peer B EV=360|Peer B sales=120|Target forward sales=60+n|Target EBITDA margin (%)=20
first revenue multiple=a/b|second revenue multiple=c/d|simple mean multiple=(A+B)/2|indicated target EV=e*C|implied target EV to EBITDA=D/(e*f/100)
Which difference particularly weakens EV to sales comparability?|Structurally different profit margins|Different reporting fonts|Different numbers of shares issued|Similar sales can generate very different cash earnings where margins diverge. Screen for comparable cost structures.
2 3 2.5 175 12.5

wacc|spread|Return on invested capital|Annual £m. Capital is measured at the start of the period. All operating taxes are paid. Economic profit uses a WACC charge on capital.|F17-m00108
Invested capital=200|Operating profit=20+n|Tax (%)=20|WACC (%)=9
after-tax operating profit=b*(1-c/100)|ROIC in per cent=100*A/a|return spread in points=B-d|annual capital charge=a*d/100|economic profit=A-D
What can occur with positive NOPAT but ROIC below WACC?|Negative economic profit|Negative revenue is required|Capital earns its required return|A positive accounting result need not cover the opportunity cost of capital employed.
24 12 3 18 6

npv|leasebuy|Lease or own|£k. Both choices deliver the same service for two years. Pay rentals at year end. The owned machine has annual upkeep and a final resale receipt. No tax.|F16-m00100
Purchase price=100|Rental per year=45+n|Annual upkeep=8|Resale value=20|Discount rate (%)=10
two-payment annuity factor=1/(1+e/100)+1/(1+e/100)^2|PV of lease costs=b*A|PV of resale receipt=d/(1+e/100)^2|PV of ownership costs=a+c*A-C|maximum annual rent matching ownership cost=D/A
Why deduct resale proceeds in the cost model?|They offset ownership costs|They are paid by the owner|They reduce lease payments automatically|Resale is a terminal inflow that reduces the present cost borne by the owner.
1.73554 95.45455 16.52893 97.35537 56.09524

precedents|dealnorm|Historical deal normalisation|£m. Headline equity consideration excludes deferred cash. Pay that amount after one year with certainty. Adjust acquired EBITDA for a non-recurring charge.|F11-m00067
Immediate consideration=100|Deferred amount=12+n|Discount rate (%)=10|Net debt=30|Reported EBITDA=20|One-off cost=5
PV of deferred cash=b/(1+c/100)|total equity price today=a+A|gross acquisition EV today=B+d|normalised EBITDA=e+f|adjusted transaction multiple=C/D
What is the effect of using the undiscounted deferred sum here?|The multiple is overstated|The multiple is understated|EBITDA falls|At a positive rate a future fixed payment is worth less today than its face amount. The denominator is unchanged.
20 120 150 25 6

exitbridge|attribution|Sponsor value attribution|£m. Attribute the EV change first to EBITDA at the entry multiple and then to repricing on exit EBITDA. No interim distributions or fees.|F11-m00067
Entry EBITDA=20|Exit EBITDA=20+n|Entry multiple=7|Exit multiple=8|Entry net debt=90|Exit net debt=50
entry sponsor equity=a*c-e|operating value created=(b-a)*c|multiple-driven uplift=b*(d-c)|deleveraging benefit=e-f|net gain to sponsor=B+C+D|exit MOIC=(A+E)/A
What depends on the specified attribution order?|Allocation of the growth and multiple interaction|Actual cash proceeds|Contractual interest rate|The interaction between EBITDA and multiple changes can be assigned to different drivers without changing total proceeds.
50 70 30 40 140 3.8

hurdle|reverse|Reverse buyout pricing|£m. Hold for three years with no interim flows. Entry fees are a fraction of enterprise value. New debt is fixed at close.|F16-m00101
Exit EBITDA=30+n|Exit multiple=8|Exit net debt=60|Gross target IRR (%)=20|Entry debt=100|Entry fee (%)=2
forecast sale equity=a*b-c|maximum initial equity=A/(1+d/100)^3|maximum uses including fees=B+e|maximum affordable entry EV=C/(1+f/100)|fees at the ceiling=D*f/100
Which change reduces affordable entry EV at fixed exit proceeds?|A longer holding period at the same positive hurdle|More fixed borrowing at close with unchanged exit assumptions|Lower fees|More time raises the compounding required on each pound of equity, reducing the cheque the sponsor can write.
260 150.46296 250.46296 245.55192 4.91104

downside|stressdeal|Debt-service stress|£m, annual. Apply the shock to EBITDA. Other cash uses are fixed. Principal amortisation is mandatory. No opening cash.|F6-m00043
Base EBITDA=40|Decline (%)=10+n|Tax and reinvestment=12|Interest=9|Amortisation=10
stressed EBITDA=a*(1-b/100)|cash available for debt service=A-c|total scheduled debt service=d+e|debt service coverage multiple=B/C|signed liquidity buffer after service=B-C
What should be tested first if debt service exceeds cash available?|Committed liquidity and covenant terms|Changing the historic entry multiple|Raising the forecast exit multiple|A distant sale price does not finance an immediate payment. Check accessible cash and binding lender terms.
32 20 19 1.05263 1

sources|discountloan|Debt issued below par|£m. The loan is drawn at a discount to face value. The contractual coupon applies to face value. All fees are paid in cash at closing.|A13-m67913
Face debt=100|Issue price per 100=98|Coupon (%)=7|Purchase price=170+n|Fees=4
cash proceeds=a*b/100|cash shortfall versus par=a-A|equity funding need=d+e-A|annual cash interest=a*c/100|cash coupon divided by proceeds in per cent=100*D/A
Which balance determines the amount due at bullet maturity here?|Face principal|Initial discounted proceeds|Sponsor equity|A discount reduces cash proceeds at issue. Redemption at par still requires repayment of the face amount.
98 2 86 7 7.14286

sweep|reserve|Restricted cash sweep|£m. Preserve minimum cash first. Sweep the contractual percentage of surplus, capped at opening principal. Interest is already paid.|F8-m00054
Opening cash=8|Operating cash after all other uses=10+n|Required reserve=12|Sweep (%)=75|Opening debt=18
cash before sweep=a+b|cash eligible for sweep=max(0,A-c)|principal swept=min(e,B*d/100)|cash retained at close=A-C|closing net debt including reserve cash=e-C-D
What is the immediate effect of a cash-funded debt sweep on net debt when all cash is included?|No change|Net debt falls by the principal paid|Net debt doubles|Cash and debt decline together. Future interest may fall even though net debt is unchanged at the payment date.
28 16 12 16 -10

premium|walkaway|Bid negotiation|£m. Standalone equity is the seller alternative. All integration outlays are immediate. The buyer must retain its required share of the net value created.|F16-m00100
Standalone equity=200|Gross synergy PV=40+n|Integration cost=10|Required buyer share (%)=40|Proposed bid=225
net combination value=b-c|minimum buyer benefit=A*d/100|maximum acceptable premium=A-B|walk-away price=a+C|signed headroom over the proposed bid=D-e|buyer benefit at proposed price=A-(e-a)
What if two bidders have different cost-saving opportunities?|Their rational price ceilings can differ|Standalone earnings must differ|The higher bidder must be overpaying|The same asset can generate different incremental cash flows in different combinations. Test each bidder’s own costs and benefits.
40 16 24 224 -1 15

diligence|quality|Earnings quality review|£m. Start with reported EBITDA after the costs and income below. Only the litigation cost is non-recurring. The owner salary must be replaced at market cost.|F5-m00031
Reported EBITDA=30+n|Litigation expense=4|Recurring launch costs=3|One-off disposal income=5|Owner salary included=1|Market replacement=3|Purchase multiple=8
net staffing adjustment=e-f|adjusted EBITDA=a+b-d+A|seller EBITDA if it also adds back launch costs=B+c|defensible EV at the agreed multiple=B*g|excess EV from accepting the extra adjustment=C*g-D
Which evidence challenges a launch-cost add-back?|Similar costs appear in every annual cycle|The expense was paid in cash|The amount is separately labelled|Repeated spending may be necessary to sustain revenue. A separate label alone does not establish a one-off item.
-2 37 40 296 24

pitch|range|Board valuation page|£m. Use the stated weights on EV midpoints. Convert the weighted EV to ordinary equity after weighting. No preference capital.|F11-m00067
Trading low=120|Trading high=160|DCF low=140|DCF high=180+2*n|Trading weight (%)=40|Net debt=35
trading midpoint=(a+b)/2|DCF midpoint=(c+d)/2|combined EV midpoint=A*e/100+B*(1-e/100)|combined equity midpoint=C-f|DCF range width relative to trading width=(d-c)/(b-a)
What should accompany the blended figure?|Method ranges and weighting rationale|A claim that weights remove all uncertainty|Only the most optimistic outcome|Readers need the dispersion and economic reasons for the weighting to judge the credibility of a blended number.
140 170 158 123 1.5

synergy|overlap|Overlapping savings plans|£m annually. Overlap is included in both teams’ claims. Apply the realisation percentage to unique savings before deducting fixed recurring support costs.|M10-m68081
IT claim=20|Facilities claim=15|Overlap=4+n/2|Realised (%)=80|Support cost=3
unadjusted combined claim=a+b|unique gross opportunity=A-c|realised gross savings=B*d/100|net recurring savings=C-e|gap from original combined claim=A-D
What validates whether the same cost is counted twice?|Reconcile initiatives to invoice and cost-centre IDs|Average the teams’ estimates|Discount both claims at a higher rate|Trace each initiative to a specific expense and owner. A discount rate cannot correct duplicate cash flows.
35 26 20.8 17.8 17.2

exchange|ownership|Control threshold|A buyer wants legacy holders to retain at least 75% of votes. Each share carries one vote. No dilution from options. Use millions of shares.|F6-m00044
Existing shares=90|Target shares=20+n|Proposed ratio=1.2|Minimum legacy share (%)=75|Buyer price (£)=6
proposed issuance=b*c|proposed legacy share in per cent=100*a/(a+A)|maximum new shares consistent with threshold=a*100/d-a|maximum exchange ratio=C/b|cash substitute at quoted price for excess proposed shares in £m=max(0,A-C)*e
What is the immediate effect of replacing excess shares with cash?|Legacy voting dilution falls|Target voting power rises|Voting rights per share double|A smaller share issue reduces the enlarged denominator. The cash substitute creates a separate funding requirement.
36 71.42857 30 1 36

transformation|automation|Service desk automation|Annual £k. Only contractor hours eliminated turn into direct savings. Remaining capacity is redeployed. Assume uniform monthly cash flows and no discounting.|M11-m68090
Cases per year=60000|Minutes saved per case=6+n/5|Contractor share (%)=50|Contractor hourly cost (£)=30|Annual support (£k)=40|Implementation (£k)=160
hours released=a*b/60|contractor hours avoided=A*c/100|gross cash saving in £k=B*d/1000|net annual cash benefit in £k=C-e|simple payback in months=12*f/D
What evidence would confirm actual cash savings?|Reduced contractor invoices|Positive employee survey scores|Theoretical minutes saved alone|A productivity gain becomes a cash benefit only where paid capacity can actually be removed.
8000 4000 120 80 24

margin|variancebridge|Retail profit waterfall|£k profit bridge. Quantities in thousands and prices per item in £. Measure volume first at old margin, then price and cost at new volume.|M3-m68118
Old quantity=100|New quantity=100+n|Old price=12|New price=11|Old variable cost=6|New variable cost=5.5|Increase in fixed costs (£k)=30
volume contribution effect=(b-a)*(c-e)|price contribution effect=b*(d-c)|unit cost effect=b*(e-f)|total contribution change=A+B+C|signed operating profit change=D-g
Why specify the order of effects?|Price and volume interact|Final reported profit depends on ordering|Fixed cost becomes variable|Assigning the cross term differently changes attribution by driver while the reconciled total stays the same.
60 -110 55 5 -25

capacity|yield|Assembly line yield|One shift. No rework or carryover. Each stage loses a percentage of the units reaching it. Report expected units and allow fractions.|M10-m68086
Input units=1000|Forming reject rate (%)=5|Finishing reject rate (%)=n|Inspection reject rate (%)=2|Order size=850
units entering finishing=a*(1-b/100)|units entering inspection=A*(1-c/100)|saleable units=B*(1-d/100)|end-to-end yield in per cent=100*C/a|required expected input volume for the order=e*a/C
Why avoid adding the reject rates?|Each applies to a different surviving base|The inspection happens first|All rejects can be sold at full price|Sequential yields multiply. Downstream rejects apply only to units surviving earlier stages.
950 855 837.9 83.79 1014.44086

buy|segment|Regional branch closure|£k per year. Site rent can be avoided. Central allocations continue after closure. Closing redirects a portion of existing contribution to another site with spare capacity.|M10-m68084
Sales=300|Variable costs=180|Site rent=90|Central allocations=60|Contribution retained (%)=10+n
contribution before fixed costs=a-b|reported operating profit=A-c-d|contribution retained after closure=A*e/100|lost contribution=A-C|signed group benefit from closure=c-D
Which item should be excluded from avoidable savings?|Unchanged central allocations|Cancellable rent|Actual local utility savings|An accounting loss can coexist with a positive contribution to shared costs. Only costs that disappear support closure.
120 -30 24 96 -6

pricing|elastic|Demand sensitivity|Monthly sales. Use midpoint arc elasticity with signed percentage changes and no other demand shifts.|E5-m63916
Old price (£)=20|New price (£)=24|Old volume=1200|New volume=1100-10*n
midpoint percentage change in price=200*(b-a)/(a+b)|midpoint percentage change in volume=200*(d-c)/(c+d)|signed price elasticity=B/A|signed monthly revenue change in £=b*d-a*c|new volume needed to preserve revenue=a*c/b
What is held symmetric by the midpoint method?|The denominator for a reversal of the same move|Every customer’s willingness to pay|The marginal cost per order|The midpoint uses the same average base in both directions. Reversing the move changes both signs together.
18.18182 -18.18182 -1 0 1000

retention|pipeline|Commercial pipeline|A single quarterly funnel. Conversion rates are sequential, contract value is annual and recognised evenly over 12 months. New customers receive one full month of service this quarter.|F18-m00114
Leads=2000|Qualified (%)=40|Demo conversion (%)=50|Demo to sale (%)=10+n|Annual contract (£)=1200|Sales spending (£)=40000
qualified leads=a*b/100|demos completed=A*c/100|customers won=B*d/100|first month revenue in £=C*e/12|acquisition cost per win in £=f/C
Which forecast error overstates quarterly revenue?|Recognising the full annual contract on signature|Applying sequential conversion rates|Spreading the service value over delivery|Signed business measures commitments. Only the delivered month is earned under the stated recognition rule.
800 400 80 8000 500

entrymarket|overlapstore|Store network expansion|£k annually. Local transfers lose the old branch margin but earn the new branch margin. Existing branch fixed costs stay unchanged.|M3-m68115
New site sales=500|Diverted share (%)=10+n|New contribution margin (%)=35|Old contribution margin (%)=25|New fixed costs=120
diverted sales=a*b/100|incremental group sales=a-A|lost contribution at prior site=A*d/100|annual incremental group profit=a*c/100-C-e|maximum diversion rate for non-negative profit in per cent=100*(a*c/100-e)/(a*d/100)
Which data would best estimate cannibalisation?|Customer-level purchases before and after comparable openings|The manager’s target bonus|Total national GDP only|Observe whether existing customers shift their spend between nearby sites, ideally against a comparable control area.
100 400 25 30 44

liquid|haircuts|Collateral call|£m. Bonds can be pledged for same-day cash with separate haircuts. Do not double count pledged assets. The credit line is committed and fully available.|F6-m00042
Cash=6|Government bonds=20|Government haircut (%)=5|Corporate bonds=10|Corporate haircut (%)=10+n|Credit line=8|Call=38
government borrowing capacity=b*(1-c/100)|corporate borrowing capacity=d*(1-e/100)|total cash before line=a+A+B|draw required to meet call=max(0,g-C)|remaining committed line=f-D|total liquidity coverage as a multiple of the call=(C+f)/g
Why discount the bond balances?|Lenders advance only part of collateral value|Haircuts represent cash coupons|The bonds are counted twice|A contractual haircut limits secured borrowing. Report available cash after the haircut and respect settlement deadlines.
19 8 33 5 3 1.07895

operational|incidents|Payments control business case|Expected annual losses in £k. The new control independently reduces both event frequency and average severity. Use a one-year cost comparison.|F13-m00082
Incidents per year=10+n|Cost per incident=15|Frequency reduction (%)=40|Severity reduction (%)=25|Annual control cost=80
uncontrolled expected loss=a*b|residual event count=a*(1-c/100)|residual loss per event=b*(1-d/100)|residual expected annual loss=B*C|net expected savings=A-D-e
Why multiply the two residual factors?|Severity applies only to remaining events|A 40% cut removes every incident|The control cost depends on each event|Adding both reductions would double count losses prevented by both measures. Tail severity may still merit separate review.
300 12 11.25 135 85

simulation|sampling|Simulation precision|Independent trials estimate a breach probability. Use the sample proportion and a normal approximation with a 1.96 multiplier. Express errors and bounds in percentage points.|F13-m00082
Trials=10000|Breaches=400+10*n|Confidence multiplier=1.96
observed breach rate in per cent=100*b/a|estimated standard error in points=100*sqrt((b/a)*(1-b/a)/a)|lower confidence endpoint in per cent=A-c*B|upper confidence endpoint in per cent=A+c*B|standard error in points after quadrupling trials at the same rate=B/2
What does this interval measure under the model?|Sampling uncertainty in the estimated rate|All model specification errors|Maximum future realised loss|The interval describes random estimation noise conditional on the assumptions. It cannot validate the loss model itself.
5 0.21794 4.57283 5.42717 0.10897

stress|currencyshock|Foreign portfolio shock|An unhedged euro investor holds sterling shares. FX is euros per pound. Both shocks occur over the same period. Other assets remain fixed in euros.|E29-m64196
Sterling shares (GBP m)=20|Initial EUR per GBP=1.2|Local price fall (%)=n|Pound fall (%)=5|Other assets (€m)=16
initial foreign position in €m=a*b|stressed sterling position in GBP m=a*(1-c/100)|new EUR per GBP=b*(1-d/100)|stressed portfolio in €m=B*C+e|total portfolio return in per cent=100*(D/(A+e)-1)
What explains the cross term in foreign returns?|The FX move applies to the changed asset value|Both changes use the unshocked euro amount|A hedge is embedded|Convert the post-shock local position at the post-shock exchange rate. Adding percentage moves misses their interaction.
24 18 1.14 36.52 -8.7

credit|revolver|Revolving credit exposure|£m. Apply the conversion factor only to undrawn commitments. Conditional recovery is a fraction of exposure at default. Ignore discounting.|F10-m00064
Credit limit=100|Current draw=40+n|Credit conversion factor (%)=60|Probability of default (%)=3|Recovery (%)=40
undrawn commitment=a-b|additional draw at default=A*c/100|exposure at default=b+B|loss conditional on default=C*(1-e/100)|unconditional expected loss=D*d/100
Which behaviour increases exposure without changing the contractual limit?|Borrowers draw more of the unused line before default|Collateral values rise|The lender changes its accounting year|A higher conversion factor puts more of the unused facility at risk. Recovery affects severity separately.
50 30 80 48 1.44

options|protect|Protective put economics|Own one share and one put on that share until expiry. Ignore dividends, fees and financing. Values are £ per share.|F20-m00129
Purchase price=50|Put strike=48|Premium=2|Expiry share price=36+n
total initial investment=a+c|gross put settlement=max(0,b-d)|combined expiry value=d+B|signed profit on the hedge package=C-A|maximum possible loss as a positive amount=A-b
When the share finishes well above the strike, what is the cost relative to unhedged ownership?|The premium paid|The entire share price|The full strike amount|The put expires unexercised in that state. Its premium is the price of retaining upside with a downside floor.
52 2 48 -4 4

variance|hedgeratio|Minimum variance hedge|A producer holds inventory and shorts futures. Use equal currency exposure units and continuous contracts. Minimise variance of the price change.|F14-m00086
Spot volatility (%)=15+n|Futures volatility (%)=20|Correlation=0.8|Inventory value (£m)=10|Contract value (£k)=100
spot-futures covariance in squared points=a*b*c|futures variance in squared points=b^2|minimum variance hedge ratio=A/B|contracts to short=C*d*1000/e|residual volatility in per cent=a*sqrt(1-c^2)
Why does risk remain at the optimum?|Spot and futures changes are imperfectly correlated|The contract value equals zero|Short futures always amplify the spot shock|The hedge removes the linear component tracked by the contract. Basis variation remains when correlation is imperfect.
400 400 1 100 15

tail|mixture|Discrete loss quantiles|A loss distribution has exactly three outcomes. VaR is the smallest loss with cumulative probability at least 95%. Average precisely the worst 5% for ES, splitting probability mass where necessary.|F13-m00080
Small loss (£k)=1|Medium loss (£k)=8|Large loss (£k)=20+n|Small probability (%)=90|Medium probability (%)=8|Large probability (%)=2
mean loss in £k=(a*d+b*e+c*f)/100|cumulative probability through medium in per cent=d+e|95% VaR in £k=b|medium probability points included in the tail=5-f|95% ES in £k=(D*b+c*f)/5
Why include only part of the medium mass?|The worst tail must total exactly 5%|Medium losses are impossible|VaR excludes all losses at the cutoff|Two percentage points come from the large-loss state. Only three additional points are needed from the medium state.
2.14 98 8 3 16.8

commodity|fuel|Airline hedge settlement|All amounts per barrel in dollars unless stated. A long futures hedge covers part of purchases and closes when physical fuel is bought. Ignore margin funding.|F20-m00128
Barrels=10000|Hedged share (%)=60|Initial futures=80|Closing futures=80+n|Physical spot=82+n
hedged barrels=a*b/100|total futures gain in dollars=A*(d-c)|physical outlay in dollars=a*e|net outlay in dollars=C-B|effective price per barrel=D/a|closing spot minus futures basis=e-d
Why can net cost still rise with a profitable hedge?|Some volume is uncovered and basis remains|Long futures lose when their quote rises|Purchases require no cash|A partial hedge offsets only part of the benchmark movement. Physical and futures prices also differ here.
6000 60000 920000 860000 86 2

fxforward|parity|One-year covered funding|Quote dollars per euro. Borrow dollars, convert at spot, invest euros and sell the euro proceeds forward. No bid-offer spread or credit constraint.|F20-m00129
Dollar borrowing (millions)=120|Spot USD per EUR=1.2|USD rate (%)=5|EUR rate (%)=2|Dealer forward USD per EUR=1.22+n/1000
euros invested in millions=a/b|euro maturity amount in millions=A*(1+d/100)|dollar repayment in millions=a*(1+c/100)|break-even forward USD per EUR=C/B|signed covered funding profit in USD millions=e*B-C
Why can a quoted deviation fail to offer executable profit?|Borrowing spreads and transaction costs absorb the gap|A forward is identical to an option|The euro interest payment disappears|Check actual borrowing and lending rates, collateral costs and executable quotes before interpreting a theoretical parity gap.
100 102 126 1.23529 -0.54

bond|zero|Zero-coupon holding period|Buy a three-year zero and sell one year later with two years remaining. Use annual effective yields. Ignore default, tax and fees.|F10-m00062
Face amount (£)=1000|Purchase yield (%)=5|Sale yield (%)=4+n/10
purchase price in £=a/(1+b/100)^3|discount at purchase in £=a-A|sale price in £=a/(1+c/100)^2|realised one-year return in per cent=100*(C/A-1)|sale yield in per cent that breaks even=100*(sqrt(a/A)-1)
Why can the realised return differ from the original yield?|The bond is sold before maturity at a new yield|The coupon rate reset|The principal amortised monthly|An interim sale exposes the investor to market repricing. Holding the zero to redemption removes the uncertain sale price.
863.8376 136.1624 907.02948 5 7.593

curve|strip|Two-year spot bootstrap|Annual cash flows per £100 face. Use the one-year spot yield to discount the first coupon and solve for the two-year discount factor. Rates are annual effective.|F10-m00063
One-year spot (%)=5|Coupon (£)=5|Two-year clean price (£)=99+n/10|Face value (£)=100
first year discount factor=1/(1+a/100)|first coupon PV in £=A*b|PV allocated to final payment in £=c-B|second year discount factor=C/(b+d)|two-year spot yield in per cent=100*(sqrt(1/D)-1)
Which input prices the first payment under spot discounting?|The yield for its own maturity|The final cash amount|The bond’s stated coupon alone|Each payment is discounted at the spot rate for its date. The final payment identifies the remaining unknown factor.
0.95238 4.7619 95.2381 0.90703 5

policy|expectations|Policy probability tree|Two outcomes only. Interpret the quoted change as a probability-weighted expectation with no premium. Changes are in basis points.|E28-m63941
Current policy rate (%)=4|Cut magnitude (bp)=50|Expected cut (bp)=10+n|Alternative change (bp)=0
implied cut probability in per cent=100*c/b|implied unchanged probability in per cent=100-A|rate after cut in per cent=a-b/100|expected policy rate in per cent=a-c/100|signed rate surprise if cut occurs in bp=c-b
What invalidates a literal probability reading of market prices?|A priced risk premium|Exactly two mutually exclusive outcomes|An announced policy calendar|The calculation assumes a premium-free expectation. Compensation for uncertainty can separate market prices from physical probabilities.
40 60 3.5 3.8 -30

fiscal|debtpath|Debt dynamics|£bn. Apply interest to opening debt only. Add interest and subtract the primary surplus to obtain closing debt. No valuation adjustments.|E30-m63972
Opening debt=800|Opening GDP=1000|Effective interest (%)=5|Nominal GDP growth (%)=2+n/10|Primary surplus=10
annual debt interest=a*c/100|closing GDP=b*(1+d/100)|closing debt=a+A-e|closing debt ratio in per cent=100*C/B|primary surplus required to keep the opening ratio=a+A-B*a/b
Under what condition can a primary surplus coexist with a rising debt ratio?|Interest exceeds the stabilising effect of growth and the surplus|A surplus directly adds to debt|GDP is measured at constant prices here|Compare the effective interest cost with nominal growth. A small primary surplus may be insufficient to stabilise debt.
40 1030 830 80.58252 16

real|linker|Inflation-linked principal|Use a simple indexed bond with no lag or floor. The annual fixed real coupon applies to adjusted principal. Amounts in £.|E22-m64138
Original principal=1000|Base index=200|Current index=200+n|Real coupon (%)=2
index ratio=c/b|adjusted principal=a*A|inflation uplift=B-a|current nominal coupon=B*d/100|current coupon at base-year prices=D/A
Why does the nominal coupon rise here?|The fixed percentage applies to a larger indexed base|The real coupon rate rises with inflation|The coupon is paid twice|Indexation changes the nominal principal. Dividing by the price index ratio restores the coupon’s original purchasing power.
1.05 1050 50 21 20

equities|rights|Rights offering|One new share for every four existing shares. Assume full take-up and no value change beyond cash raised. Ignore fees.|F17-m00106
Existing shares (m)=40|Cum-rights price (£)=20+n|Subscription price (£)=12|Old shares per new share=4
new shares in millions=a/d|gross proceeds in £m=A*c|post-issue equity value in £m=a*b+B|theoretical ex-rights price in £=C/(a+A)|right value per existing share in £=b-D
What can preserve a holder’s ownership percentage?|Subscribe in full pro rata|Let all rights lapse|Sell every right without subscribing|A pro rata subscription grows the holder’s share count at the same rate as the enlarged capital base.
10 120 1320 26.4 3.6

cycle|gdp|Expenditure accounts|Annual nominal flows in £bn. Investment includes inventory accumulation. Government purchases exclude transfers. Consumption includes imported goods.|E19-m63719
Household consumption=600|Fixed investment=150|Inventory addition=n|Government purchases=200|Exports=120|Imports=100|Prior nominal GDP=950
gross domestic investment=b+c|net exports=e-f|domestic expenditure before net exports=a+A+d|nominal GDP=C+B|nominal growth in per cent=100*(D/g-1)|export share of GDP in per cent=100*e/D
Why subtract imports in the expenditure identity?|Remove foreign production included in spending|Imports are always economically harmful|Exports have already been deducted|The measure covers domestic production. Purchases of imported goods may already be included in consumption or investment.
160 20 960 980 3.15789 12.2449
`;
