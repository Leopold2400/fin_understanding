export const foundation = `
links|ledger|Harbour service ledger|All amounts £k. One completed contract, no tax, dividends or other activity. Unpaid costs are accrued.|F4-m00025
Fee=80+n|Collected=60|Labour incurred=40|Labour paid=32|Opening cash=12
fee receivable=a-b|accrued payroll=c-d|profit=a-c|cash from operations=b-d|closing cash=e+D|increase in operating working capital=A-B
Which item explains why profit exceeds operating cash here?|Receivables grow more than accruals|The bank balance started positive|The whole contract remains unearned|Accrued wages partly finance the unpaid customer bill. Opening cash affects the closing balance alone.
30 8 50 28 40 22

working|terms|Trade credit review|Annual £k flows on credit, 365 days. Treat balances as averages. A shorter collection period leaves sales unchanged.|F6-m00041
Sales=730|Cost of sales and purchases=365|Receivables=40+2*n|Payables=25|Inventory=45|Target collection days=18
collection days=c/a*365|inventory days=e/b*365|payment days=d/b*365|current funding cycle in days=A+B-C|cash released at target in £k=c-a*f/365
Which downside could offset the release?|Customers leave over shorter terms|Faster collection automatically destroys margin|Every debtor becomes a supplier|Check whether changes in customer behaviour erode the benefit of earlier receipts.
30 45 25 50 24

deferred|passes|Museum membership roll-forward|All amounts £k. Opening liabilities are fully earned this quarter. New passes start on day one and give 12 months of even access. No refunds.|F4-m00027
Opening contract liability=18|New cash subscriptions=80+4*n|Months delivered on new passes=3|Cash running costs=24
new pass revenue=b*c/12|total recognised revenue=a+A|closing contract liability=b-A|operating profit before tax=B-d|net operating receipts=b-d
Which item reconciles operating profit to net receipts?|Change in unearned income|The full closing liability|The current admission price|Opening balances already brought in cash. The change in the liability explains the timing difference.
30 48 90 24 96

taxshield|taxbasis|Fleet tax timing|£k. Tax and book bases start equal. Immediate deduction at the tax rate, no other differences. Book and tax profits are positive.|A11-m67897
Profit before depreciation=90+n|Book charge=12|Tax allowance=30|Tax rate (%)=25|Opening asset basis=100
accounting profit=a-b|taxable profit=a-c|current tax payable=B*d/100|closing tax basis=e-c|deferred tax liability on the taxable difference=(e-b-D)*d/100
What if both charges become equal from inception?|No timing difference arises|Taxable profit falls to zero|Book depreciation becomes cash|Different write-off speeds create the temporary difference. The book expense itself involves no payment.
88 70 17.5 70 4.5

stock|stores|Warehouse moving average|A single purchase precedes all dispatches. Use weighted average cost and ignore tax and write-downs. Values per item are in £.|A10-m67890
Opening units=100|Opening unit cost=8|Units bought=100|Purchase price=10+n/5|Units dispatched=120|Sale price=25
cost available in £=a*b+c*d|weighted unit cost in £=A/(a+c)|cost of dispatches in £=B*e|closing inventory in £=A-C|gross margin in per cent=100*(e*f-C)/(e*f)
How would FIFO affect reported gross profit here?|Higher profit|Lower profit|No change because sales are fixed|FIFO assigns the cheaper opening units first when purchase prices rise. Cash paid to suppliers is unaffected.
2000 10 1200 800 60

quick|liquidity|Wholesale liquidity test|£k. Only cash and receivables are quick assets. The planned current debt payment comes entirely from cash.|F6-m00042
Cash=25+n|Receivables=40|Inventory=30|Prepaid rent=5|Current liabilities=60|Planned payment=20
current assets=a+b+c+d|cash ratio=a/e|current ratio=A/e|quick ratio after payment=(a+b-f)/(e-f)|net current assets after payment=A-f-(e-f)
Which change lifts quick assets without changing current assets?|Sell inventory for cash at cost|Collect an invoice at par|Pay rent in advance from cash|A sale at cost converts excluded stock into qualifying cash. Invoice collection exchanges two qualifying balances.
110 0.58333 1.83333 1.375 50

time|sinking|Equipment reserve|Annual effective interest. Payments are made at each year end for three years. Target and deposits are £k.|F8-m00053
Annual deposit=10+n|Rate (%)=10|Target at year three=100
first deposit value at maturity=a*(1+b/100)^2|interest on second deposit by maturity=a*b/100|total reserve at maturity=A+a+B+a|signed funding gap (target less reserve, negative for a surplus)=c-C|annual deposit required from scratch=c*a/C
What happens if each deposit moves one year earlier?|Every deposit earns one more year|Only the last deposit grows|The target must also increase|Moving all payments to the start of each year adds one compounding period to each deposit.
24.2 2 66.2 33.8 30.21148

fcff|plant|Plant reinvestment plan|Annual figures in £m. NWC tracks sales at the same percentage both years. Use cash taxes on EBIT with no losses.|F5-m00036
Prior sales=100|Current sales=120+n|EBITDA margin (%)=30|Depreciation=8|Cash tax rate (%)=25|Capex=12|NWC intensity (%)=20
EBITDA=b*c/100|operating tax=(A-d)*e/100|incremental operating NWC=(b-a)*g/100|net reinvestment=f-d+C|unlevered free cash flow=A-B-f-C|FCFF as a percentage of EBITDA=100*E/A
Which action releases cash without affecting current EBIT under these assumptions?|Collect receivables faster|Raise depreciation|Issue ordinary shares|Earlier collection reduces required operating capital. A share issue is financing and depreciation changes EBIT.
39 7.75 6 10 13.25 33.97436

wacc|weights|Market financing mix|Only debt and ordinary shares. Use market values and full interest relief. Quotes and rates are annual.|F17-m00108
Shares (m)=20|Price (£)=5|Debt market value (£m)=40+n|Pre-tax debt cost (%)=6|Tax rate (%)=25|Equity return required (%)=12
equity market value in £m=a*b|debt weight in per cent=100*c/(A+c)|after-tax cost of debt in per cent=d*(1-e/100)|equity contribution in percentage points=f*(100-B)/100|blended WACC in per cent=D+B*C/100
What if debt trades below its face value?|Use its market price for weights|Weight the coupon by book equity|Remove debt from the calculation|The weights reflect current capital values. Historical principal does not necessarily price the claim today.
100 33.33333 4.5 8 9.5

terminal|continuation|Two-year DCF|£m. FCFF arrives at year end. Use constant WACC, then stable growth from year three. No non-operating assets.|F11-m00069
Year one FCFF=12|Year two FCFF=10+n|WACC (%)=10|Growth (%)=2|Net debt=30
first continuing cash flow=b*(1+d/100)|continuing value at year two=A*100/(c-d)|present value of forecast flows=a/(1+c/100)+b/(1+c/100)^2|enterprise value today=C+B/(1+c/100)^2|equity value today=D-e
Which test best challenges an unusually large terminal contribution?|Check sustainable margins and reinvestment|Discount only the first two years|Remove the equity bridge|The continuing business must fund its assumed growth. A short forecast can hide an unsustainable final margin.
20.4 255 27.43802 238.18182 208.18182

npv|retrofit|Depot retrofit|£k, no tax. Equipment and working capital are paid today. Savings arrive at each of two year ends. All working capital is released with the scrap proceeds.|F16-m00100
Equipment=100|Opening working capital=15|Annual savings=50+n|Scrap value=12|Discount rate (%)=10
total initial funding=a+b|final year cash inflow=c+b+d|PV of final receipt=B/(1+e/100)^2|project NPV=c/(1+e/100)+C-A|maximum equipment price for zero NPV=a+D
Which item should be excluded from this decision?|An irrevocably paid feasibility fee|Working capital tied up today|Expected disposal proceeds|Only incremental future cash flows and amounts committed by the decision affect the project value.
115 87 71.90083 11.44628 111.44628

fcfe|owners|Equity distribution capacity|Annual £m. Earnings include interest. A minimum reserve constrains dividends. No new shares or other cash flows.|F11-m00069
Net income=30+n|Non-cash charges=7|Capex=25|NWC increase=4|Debt raised=10|Principal paid=16|Opening cash=9|Minimum closing cash=8
net borrowing=e-f|net investment in fixed assets=c-b|cash flow available to equity=a-B-d+A|cash before dividends=g+C|maximum cash dividend under the reserve rule=D-h
Why can dividends exceed this year’s FCFE?|Existing surplus cash is available|Principal is income|D&A is a new loan|Dividends can draw on prior liquidity. Other legal and contractual constraints still need review.
-6 18 12 21 13

comps|peers|Peer range for a logistics firm|£m unless stated. Peer multiples use recurring EBITDA. Remove one exceptional gain and deduct net debt only.|F11-m00067
Reported EBITDA=25+n|Asset sale gain=5|Low multiple=6|High multiple=9|Net debt=45|Shares (m)=15
normalised EBITDA=a-b|low enterprise value=A*c|high equity value=A*d-e|midpoint EV=A*(c+d)/2|midpoint price per share in £=(D-e)/f
What could justify trading near the bottom of the range?|Lower expected growth than peers|A different share count alone|A larger nominal currency unit|Matched multiples still reflect differences in growth, risk and cash conversion across companies.
30 180 225 225 12

precedents|control|Control transaction screen|£m. All shares bought. Debt is assumed and cash is freely available. Compare standalone and buyer-adjusted EBITDA.|F11-m00067
Equity paid=160+n|Debt=60|Cash=20|Standalone EBITDA=30|Recurring savings=5
net debt acquired=b-c|transaction enterprise value=a+A|standalone EV to EBITDA=B/d|multiple including savings=B/(d+e)|standalone multiple less adjusted multiple=C-D
Which denominator is most comparable with unaffected peer trading multiples?|Pre-deal recurring earnings|Earnings after buyer-specific savings|Seller equity proceeds|Including buyer-specific savings in only one denominator confuses operating comparability with execution upside.
40 210 7 6 1

wacc|beta|Equity hurdle review|Annual percentage inputs. CAPM applies to ordinary equity. The project is entirely equity funded and pays once after a year.|F15-m00095
Risk-free rate (%)=3|Market return (%)=8|Equity beta=1+n/20|Upfront cost (£m)=100|Receipt (£m)=113
market premium in points=b-a|systematic premium in points=c*A|required equity return in per cent=a+B|minimum year-end receipt in £m=d*(1+C/100)|project NPV in £m=e/(1+C/100)-d
Which risk determines the CAPM premium?|Covariance with the market|Standalone operating volatility alone|Book value of assets|Diversified shareholders can diversify firm-specific risk. Beta measures exposure to market movements.
5 7.5 10.5 110.5 2.26244

entry|auction|Auction bid limits|£m. A cash-free, debt-free offer is limited by both the valuation ceiling and available funding. Fees are paid at close.|F11-m00067
Reported EBITDA=30|Rejected adjustment=2|Maximum multiple=8|Debt available=120|Equity budget=85+n|Cash fees=5
eligible EBITDA=a-b|value ceiling=A*c|affordable EV=d+e-f|highest feasible bid=min(B,C)|sponsor funds at that bid=D+f-d|effective leverage on eligible EBITDA=d/A
Which constraint can be eased by reducing fees alone?|Funding ceiling|EBITDA multiple ceiling|Underlying earnings quality|Lower fees free up acquisition funds. They do not change the earnings accepted by the bidder.
28 224 210 210 95 4.28571

sources|rollover|Management rollover|£m. Sellers retain a fixed part of the purchase price as equity. Old debt is refinanced and the buyer funds minimum cash.|F17-m00106
Share consideration=200|Rollover (%)=10+n|Old debt repaid=40|New cash reserve=10|Transaction fees=6|New loan=120
rollover value=a*b/100|cash paid to shareholders=a-A|gross uses including rollover=a+c+d+e|sponsor cash contribution=C-f-A|sponsor ownership in per cent at equal terms=100*D/(D+A)
Where does retained equity appear in a gross sources and uses schedule?|Non-cash funding source|New debt interest|Acquisition expense|The gross purchase amount includes the retained stake. Recording that stake as funding avoids overstating sponsor cash.
40 160 256 96 70.58824

sweep|tranche|Two-tranche cash sweep|£m. Pay interest on opening balances. Use remaining cash to retire senior principal first, then junior. No other movements.|F8-m00054
Senior debt=30|Junior debt=20|Senior rate (%)=5|Junior rate (%)=10|Cash before interest=26+n
total interest=a*c/100+b*d/100|cash for principal=e-A|senior repayment=min(a,B)|junior repayment=min(b,B-C)|closing gross debt=a+b-C-D
Which convention avoids circular interest calculations here?|Interest on opening principal|Interest on unknown closing debt|Interest on exit equity|The sweep changes year-end balances only. Opening balances are already known when computing interest.
3.5 32.5 30 2.5 17.5

irr|fund|Fund distribution statement|£m. No fees or carry outside the reported numbers. Use paid-in capital for all three fund multiples. Only the stated calls and distributions have occurred.|F16-m00101
Committed=120|Capital called=80|Cash distributions=30+n|Residual NAV=72
uncalled capital=a-b|distributed to paid-in multiple=c/b|residual to paid-in multiple=d/b|total value to paid-in multiple=C+B|unrealised share of total value in per cent=100*d/(c+d)
Which measure excludes valuation marks entirely?|Distributed to paid-in capital|Total value to paid-in capital|Residual value to paid-in capital|Distributions measure cash already returned. A fund with a high residual value can still have limited realised proceeds.
40 0.5 0.9 1.4 64.28571

leverage|covenant|Covenant cure|£m. Qualifying cash is capped. Equity cure proceeds immediately repay debt without changing EBITDA. Report any breach as a positive shortfall.|F6-m00043
Debt=130+n|Cash=18|Cash cap=10|Reported EBITDA=28|Permitted adjustments=2|Maximum net leverage=4
covenant EBITDA=d+e|eligible net debt=a-min(b,c)|tested leverage multiple=B/A|maximum eligible net debt=A*f|minimum equity cure=max(0,B-D)
What happens to headroom if non-qualifying cash rises further?|No change|Headroom rises pound for pound|Headroom falls pound for pound|Once the cash cap binds, additional excluded cash does not enter the covenant calculation.
30 130 4.33333 120 10

bridge|minority|Consolidated takeover bridge|£m. Operating EV consolidates subsidiaries fully. Preference and outside claims are separate. Non-operating investments are excluded from EV.|F11-m00069
Enterprise value=250+n|Borrowings=90|Excess cash=25|Preference claims=10|Outside interests=15|Non-operating investments=12|Ordinary shares (m)=20
net financial debt=b-c|other senior and outside claims=d+e|total non-operating assets=c+f|ordinary equity value=a-A-B+f|ordinary price per share in £=D/g|net discount of ordinary equity to EV in per cent=100*(a-D)/a
Why deduct the outside interest?|Consolidation includes earnings belonging to other owners|It represents surplus cash|It duplicates the parent’s own ordinary shares|A fully consolidated EV covers all subsidiary operations. The parent cannot distribute the outside stake to its own shareholders.
65 25 37 182 9.1 30

synergy|procure|Procurement combination|Annual £m. A fraction of spend qualifies for savings. Integration is paid today. Savings start in year one and continue level forever.|F8-m00052
Purchasing spend=200|Eligible (%)=60|Saving on eligible spend (%)=2+n/5|Tax (%)=25|Discount rate (%)=9|Integration cost=10
eligible cost base=a*b/100|pre-tax recurring savings=A*c/100|annual net savings=B*(1-d/100)|PV of gross benefits after tax=C*100/e|net value of procurement plan=D-f
Which evidence challenges the eligible base most directly?|Binding supplier exclusivity clauses|The target’s share count|The acquirer’s stock ticker|Contract restrictions can prevent renegotiation. Applying the discount to all spending overstates the savings.
120 4.8 3.6 40 30

eps|mixedbid|Mixed consideration|Annual £m, full year of ownership. Buyer finances all cash with new debt. Interest and incremental amortisation are deductible. Both earnings inputs are after tax.|F6-m00044
Buyer profit=60|Buyer shares (m)=30|Target profit=12+n|Cash portion=100|Debt rate (%)=6|Pre-tax amortisation=4|Tax (%)=20|New shares (m)=5
buyer standalone EPS in £=a/b|after-tax finance cost=d*e/100*(1-g/100)|combined profit=a+c-B-f*(1-g/100)|combined EPS in £=C/(b+h)|signed EPS change in per cent=100*(D/A-1)
Why include the extra shares for the full year?|The scenario assumes ownership from day one|All acquisitions must use year-end counts|Issuing shares reduces combined profit|The numerator and share denominator must reflect the same ownership period.
2 4.8 74 2.11429 5.71429

goodwill|allocation|Acquisition allocation|£m. Full purchase without prior stake. Unchanged tax bases give rise to deferred tax on both uplifts. No other adjustments.|A11-m67899
Consideration=150+n|Book net assets=90|Land uplift=20|New identifiable technology=30|Tax rate (%)=20|Technology life in years=5
gross fair value uplift=c+d|deferred tax liability=A*e/100|adjusted identifiable net assets=b+A-B|residual acquisition goodwill=a-C|annual straight-line technology expense with zero residual=d/f
Why does recognising the liability increase goodwill?|It reduces identifiable net assets|It increases cash consideration|It removes the technology asset|At fixed consideration, a larger recognised liability leaves a larger residual after deducting identifiable net assets.
50 10 130 30 6

exchange|stockbid|All-share exchange|Use unaffected prices and ignore market reactions. The fixed entitlement is in buyer shares per target share.|F6-m00044
Buyer price (£)=20|Target price (£)=8|Buyer shares (m)=50|Target shares (m)=20+n|Entitlement=0.5
implied bid per target share in £=a*e|offer premium in per cent=100*(A/b-1)|buyer shares issued in millions=d*e|enlarged share count in millions=c+C|legacy buyer ownership in per cent=100*c/D
What protects a fixed-ratio buyer from issuing more shares if its price drops?|The share entitlement is contractually fixed|The target automatically owes a cash top-up|The target price sets a new ratio each day|A fixed ratio fixes the number issued for a given target share count. The market value delivered can still move.
10 25 15 65 76.92308

margin|mix|Factory mix bridge|Two products. Quantities are in thousands. Costs and prices are £ per unit. Monthly fixed costs are shared.|M3-m68115
Basic volume=40|Premium volume=10+n|Basic price=12|Premium price=20|Basic variable cost=8|Premium variable cost=9|Fixed costs (£k)=180
basic contribution in £k=a*(c-e)|premium contribution in £k=b*(d-f)|combined revenue in £k=a*c+b*d|premium share of contribution in per cent=100*B/(A+B)|operating margin in per cent=100*(A+B-g)/C
Which action raises contribution at unchanged total volume and constant unit economics?|Shift sales to premium|Shift sales to basic|Reallocate fixed costs to premium|Premium earns a larger spread per unit. Reallocating fixed costs has no effect on the combined contribution.
160 220 880 57.89474 22.72727

break|venues|Concert economics|One show. Commission applies to ticket revenue only. Each attendee also contributes a fixed amount from catering. Use whole attendees.|M3-m68116
Ticket price (£)=40|Commission (%)=10|Catering contribution (£)=6|Other variable cost per guest (£)=12|Venue fee (£)=9000|Bookings=300+5*n
net ticket receipt in £=a*(1-b/100)|total unit contribution in £=A+c-d|minimum paid attendance=ceil(e/B)|operating profit at bookings in £=B*f-e|bookings that can be lost before a loss=f-C
What if commission rises with no price change?|More guests are required to cover rent|Rent becomes variable|Break-even attendance falls|Commission reduces contribution on each sale, leaving less to pay for the venue.
36 30 300 1500 50

buy|subcontract|Overflow order|A factory can make or outsource the entire batch. Shared head office allocations continue. Only outsourcing releases the machine for an alternative job.|M10-m68083
Batch size=1000|Materials per unit (£)=6|Labour avoided per unit (£)=4|Supplier quote per unit (£)=12|Alternative contribution (£)=2000+100*n|Allocated overhead (£)=4000
avoidable internal outlay in £=a*(b+c)|supplier bill in £=a*d|opportunity-adjusted make cost in £=A+e|signed advantage of buying in £=C-B|maximum supplier price per unit in £=C/a
Which evidence would remove the opportunity cost?|The alternative order was cancelled|Head office raised its allocation|The supplier requests a deposit|Only a real forgone alternative creates opportunity cost. A fixed allocation does not disappear on outsourcing.
10000 12000 13000 1000 13

pricing|menus|Menu price experiment|Two comparable stores run different prices for one week. Use the same variable cost and no changes in overheads.|M3-m68118
Old price (£)=10|Test price (£)=12|Variable cost (£)=6|Old transactions=1000|Test transactions=700+10*n
old weekly contribution in £=(a-c)*d|test weekly contribution in £=(b-c)*e|signed revenue change in £=b*e-a*d|signed contribution change in per cent=100*(B/A-1)|minimum test transactions to match old contribution=ceil(A/(b-c))
Which issue most weakens causal attribution?|Different local footfall during the test|Equal opening hours|Identical menu availability|Unequal local traffic can change volumes independently of the price treatment.
4000 4800 -400 20 667

sizing|tickets|City ticketing opportunity|Monthly figures. Each eligible commuter uses one pass and each paying customer is counted once. The platform retains a fee per payment.|E3-m63601
Workers (thousands)=200|Commute by rail (%)=30|Eligible for platform (%)=50|Expected adoption (%)=10+n|Pass cost (£)=80|Fee (%)=2
rail commuters in thousands=a*b/100|addressable commuters in thousands=A*c/100|monthly paying users in thousands=B*d/100|gross payment volume in £k=C*e|platform fee revenue in £k=D*f/100
Which line belongs in a fee-only revenue forecast?|Retained fees|All fares processed|Total commuter wages|Most passenger payments pass through to the operator. A platform earning only a commission retains the fee.
60 30 6 480 9.6

entrymarket|clinic|Clinic launch|Annual patient volumes. Each patient visits once. Exclude financing and taxes. Start-up costs are additional to operating expenses.|M3-m68116
Local patients=20000|Reachable (%)=40|Expected share of reachable (%)=10+n|Visit capacity=2100|Contribution per visit (£)=50|Annual rent (£)=60000|Launch spend (£)=30000
reachable demand=a*b/100|visits served=min(d,A*c/100)|annual contribution in £=B*e|first year cash surplus after launch in £=C-f-g|minimum reachable share to cover recurring rent in per cent=100*f/(e*A)
Which assumption limits the benefit of very high market share?|Appointment capacity|Historic launch spending|The legal name of the clinic|Once all appointments are filled, extra demand cannot produce more visits without additional resources.
8000 1600 80000 -10000 15

retention|cohort|Subscription cohort|£k monthly recurring revenue. Losses, downgrades and upgrades refer to opening clients. New clients join at month end.|F18-m00114
Opening revenue=100|Churned revenue=n|Downgrades=6|Upgrades=12|New bookings=15
retained revenue before upgrades=a-b-c|gross retention in per cent=100*A/a|net retention in per cent=100*(A+d)/a|closing recurring revenue=A+d+e|new bookings needed to keep revenue flat=max(0,a-A-d)
If revenue from opening clients shrinks, how could total revenue still grow?|New bookings can more than offset lost revenue|Upgrades are included in gross retention|New customers count as retained customers|New sales can conceal deterioration in the original cohort. Track existing accounts separately.
84 84 96 111 4

capacity|lathe|Lathe schedule|Two parts use one scarce lathe. Produce whole parts to maximise contribution. Demand for A is unlimited, with no changeover costs.|M10-m68086
Hours available=1200|Hours per A=4|Hours per B=2|Contribution per A (£)=80|Contribution per B (£)=60|Demand limit for B=200+2*n
contribution per hour of A in £=d/b|contribution per hour of B in £=e/c|optimal B volume=min(f,floor(a/c))|remaining whole A volume=floor((a-C*c)/b)|maximum contribution in £=C*e+D*d
What is the next use of time once B demand is met?|Produce A within available hours|Keep building B with no buyers|Stop even if A generates positive contribution|The higher return per hour applies only while a sale is available. The next feasible sale determines marginal value.
20 30 220 190 28400

expected|probability|Project payoff distribution|Three exhaustive states. Payoffs are net of investment in £k. Report losses with a minus sign.|F13-m00082
Slump probability (%)=10+n|Boom probability (%)=30|Slump payoff=-40|Normal payoff=20|Boom payoff=70
normal state probability in per cent=100-a-b|weighted downside in £k=a*c/100|expected gain from positive states in £k=(A*d+b*e)/100|expected net payoff in £k=B+C|conditional mean given a positive payoff in £k=100*C/(100-a)
Which statistic excludes the downside state by definition?|Conditional mean given a gain|Unconditional expected value|Population variance|Conditional analysis resizes the remaining probability weights. Dropping losses without rescaling understates the conditional mean.
50 -8 31 23 38.75

credit|book|Two-segment loan book|One-year £m exposure. Use constant exposure at default, no discounting and no fees. Loss rates apply conditional on default.|F10-m00064
Retail exposure=80|Business exposure=30+n|Retail PD (%)=2|Business PD (%)=5|Retail LGD (%)=25|Business LGD (%)=60
expected retail defaults by exposure=a*c/100|expected retail loss=A*e/100|expected business loss=b*d*f/10000|portfolio expected loss rate in per cent=100*(B+C)/(a+b)|business share of expected loss in per cent=100*C/(B+C)
What can higher default dependence change with fixed marginal loss assumptions?|Concentration of severe losses|The arithmetic sum of expected losses|Contractual exposure today|The sum of expectations is linear. Dependence can increase the chance that losses arrive together.
1.6 0.4 1.2 1.33333 75

variance|covar|Balanced mandate|Annual simple returns. Use percentage points for volatility and squared percentage points for variance. No fees.|F15-m00094
Equity weight (%)=60|Equity volatility (%)=10+n|Bond volatility (%)=10|Correlation=0.25
bond weight in per cent=100-a|equity variance contribution before covariance=(a*b/100)^2|bond variance contribution before covariance=(A*c/100)^2|cross term including both ordered pairs=2*a*A*b*c*d/10000|portfolio volatility in per cent=sqrt(B+C+D)
Which change eliminates just the cross term while keeping exposures unchanged?|Set correlation to zero|Set correlation to one|Double both volatilities|Zero correlation removes covariance. Both assets still contribute standalone variance.
40 144 16 24 13.56466

tail|losses|Historical tail sample|Ten equally likely daily losses in £k. Four are zero. The other six are below. At 80% confidence use the smaller loss of the two worst days as VaR.|F13-m00080
Loss one=1|Loss two=2|Loss three=3|Loss four=4|Loss five=6+n/5|Loss six=10+n
probability of positive loss in per cent=100*6/10|mean loss=(a+b+c+d+e+f)/10|stated 80% VaR=e|expected shortfall at 80%=(e+f)/2|tail mean in excess of VaR=D-C
What if only the single worst loss rises?|Shortfall rises while this VaR stays flat|Both measures fall|VaR rises by the entire increase|The cutoff stays at the second worst loss under the specified convention. A tail average includes the worst day.
60 3.8 8 14 6

statistics|tracking|Benchmark tracking|Three equally weighted annual observations in per cent. Use population variance. Active return is fund less benchmark.|F13-m00079
Fund year one=8|Index year one=6|Fund year two=4|Index year two=6|Fund year three=8+n|Index year three=8
first active return in points=a-b|second active return in points=c-d|third active return in points=e-f|mean active return in points=(A+B+C)/3|tracking error in points=sqrt(((A-D)^2+(B-D)^2+(C-D)^2)/3)
What happens to tracking error if a constant fee is subtracted each year?|It is unchanged|It rises by the fee|It falls to zero|A constant fee shifts the mean and each observation equally. Dispersion about the mean stays fixed.
2 -2 10 3.33333 4.98888

sharpe|ratios|Fund mandate comparison|Annual simple returns and volatility in percentage points. A fixed fee is deducted from the fund return without changing risk.|F15-m00096
Gross return (%)=12|Annual fee (%)=1|Risk-free rate (%)=3|Volatility (%)=10+n|Benchmark Sharpe=0.5
net return in per cent=a-b|net risk premium in points=A-c|gross Sharpe ratio=(a-c)/d|net Sharpe ratio=B/d|gross return required to match the benchmark Sharpe in per cent=e*d+c+b
Why use after-fee returns for a client comparison?|Fees reduce realised excess return|Fees automatically raise volatility|Benchmark risk is always zero|A deterministic annual charge lowers the numerator of the Sharpe ratio even with unchanged risk.
11 8 0.45 0.4 14

duration|convex|Yield stress memo|Use modified duration and convexity for a parallel rise. Use decimal yield changes inside the approximation. No accrued interest change.|F10-m00062
Market value (£m)=50|Modified duration=6|Convexity=50|Shock (bp)=40+n
shock in percentage points=d/100|linear price change in per cent=-b*A|convexity correction in percentage points=0.5*c*(A/100)^2*100|combined estimated price change in per cent=B+C|estimated ending value in £m=a*(1+D/100)
Which calculation would check the approximation most directly?|Reprice the cash flows at shifted yields|Add duration and convexity in years|Compare the coupon with the face amount|A local approximation can miss higher-order effects. Full repricing uses the new discount factors on each cash flow.
0.5 -3 0.0625 -2.9375 48.53125

options|collar|Export currency collar|Per unit of foreign currency in domestic pence. Long one unit, buy a put and sell a call. Ignore funding and counterparty risk.|F20-m00129
Spot at expiry=68+n|Put strike=75|Call strike=85|Put premium=3|Call premium received=1
net premium cost=d-e|put payoff=max(0,b-a)|signed short call payoff=-max(0,a-c)|net converted proceeds=a+B+C-A|maximum possible net proceeds=c-A
What is the price of capping the premium bill by selling the call?|Giving up upside beyond the call strike|Losing the put floor|Guaranteeing a higher spot rate|The call premium offsets part of the put cost but the written call transfers gains above its strike.
2 0 0 76 83

bond|gilt|Short gilt valuation|Annual coupons. Valuation immediately after a coupon, two payments remaining. Redeem at face value. Apply one flat annual effective yield.|F10-m00062
Face value (£)=100|Coupon rate (%)=5|Yield (%)=2+n/5
annual coupon in £=a*b/100|final receipt in £=a+A|PV of first coupon in £=A/(1+c/100)|PV of maturity payment in £=B/(1+c/100)^2|clean price in £=C+D|signed premium to par in £=E-a
Why do clean and dirty prices coincide here?|Accrued interest is zero|The yield always equals the coupon|Government securities have no price risk|On the stipulated coupon boundary there is no accrued amount to add to the clean quote.
5 105 4.80769 97.0784 101.88609 1.88609

fx|cross|European cross rate|Quotes give units per euro. Ignore spreads. The UK importer owes dollars and holds pounds. Keep unrounded exchange rates.|E29-m64200
USD per EUR=1.2|GBP per EUR=0.8|Dollar invoice (millions)=20+n|Pound cash (millions)=30
USD per GBP=a/b|GBP per USD=b/a|invoice equivalent in EUR millions=c/a|pound cost in millions=c*B|remaining pound cash in millions=d-D
Which movement reduces the sterling cost of this fixed invoice?|A rise in dollars per pound|A fall in dollars per pound|A rise in the number of dollars owed|A stronger pound buys more dollars per unit. Both legs of a cross rate must refer to the same point in time.
1.5 0.66667 25 20 10

real|basket|Fixed household basket|Prices are £ per unit. Use the same quantities for both periods, with the old basket indexed to 100.|E22-m64146
Food units=10|Energy units=5|Old food price=4|Old energy price=12|New food price=5|New energy price=10+n/5
old basket cost in £=a*c+b*d|new basket cost in £=a*e+b*f|new price index=100*B/A|inflation in per cent=C-100|food contribution to inflation in points=100*a*(e-c)/A
What is omitted by fixed quantities?|Substitution towards cheaper goods|The food price change|Energy expenditure in the old period|Fixed weights isolate price movements but cannot reflect households changing their consumption mix.
100 110 110 10 10

curve|steep|Curve movement|Annual yield quotes in per cent. Add the indicated shocks in basis points. The slope is ten-year less two-year yield.|F10-m00063
Initial two-year=4|Initial ten-year=3.5|Short shock (bp)=-60-n|Long shock (bp)=20
initial slope in bp=100*(b-a)|new short yield in per cent=a+c/100|new long yield in per cent=b+d/100|new slope in bp=100*(C-B)|signed slope change in bp=D-A
How should this curve movement be classified?|Steepening with opposite yield moves|Parallel upward shock|Flattening with both yields falling|The long yield rises while the short yield falls, increasing the long-minus-short spread.
-50 3.3 3.7 40 90

policy|reset|Bank repricing gap|£m balances stay fixed over a year. A rate increase passes through immediately at different rates on floating loans and deposits. Ignore defaults.|E28-m63941
Floating loans=500|Deposits=400|Rate increase (bp)=80+2*n|Loan pass-through (%)=90|Deposit pass-through (%)=50
loan rate increase in bp=c*d/100|deposit rate increase in bp=c*e/100|annual extra loan income in £m=a*A/10000|annual extra deposit cost in £m=b*B/10000|signed change in net interest income in £m=C-D
Which behaviour could erode the projected gain?|Depositors migrate to higher-paying accounts|Loan balances remain unchanged|Deposit pricing remains as assumed|Competition for funding can raise the actual rate paid to retain deposits beyond the assumed pass-through.
90 50 4.5 2 2.5

fiscal|budget|Treasury financing plan|£bn. All spending is cash. Deficits are positive. Refinance maturities at par. No asset sales or changes in cash.|E30-m63972
Revenue=300|Primary spending=310+n|Interest=15|Maturing debt=40|Opening debt=500|GDP=1000
primary deficit=b-a|total deficit=A+c|gross borrowing requirement=B+d|closing debt=e+C-d|closing debt to GDP in per cent=100*D/f
Why is gross issuance larger than the deficit?|Existing bonds must be refinanced|Interest is excluded from all spending|GDP is a financing source|Replacing maturing principal raises gross borrowing without adding the same amount to the outstanding stock.
20 35 75 535 53.5

cycle|output|Quarterly output release|Seasonally adjusted real output in £bn. Use compound annualisation over four quarters and measure the output gap against potential.|F3-m00020
Previous quarter=200|Current quarter=200+n/5|Prior year same quarter=195|Potential output=210
quarterly growth in per cent=100*(b/a-1)|annualised quarterly pace in per cent=100*((b/a)^4-1)|year-on-year growth in per cent=100*(b/c-1)|output shortfall in £bn=d-b|signed output gap in per cent=100*(b/d-1)
How can growth be positive with a negative output gap?|Output is rising but still below potential|All growth is inflation|Potential output must be zero|Growth is a change over time. The gap compares actual output with a separate estimate of capacity.
1 4.0604 3.58974 8 -3.80952

equities|indexreturn|Total shareholder return|A single share is held for one year. The cash dividend is paid at year end. No fees, tax or reinvestment.|F15-m00093
Purchase price (£)=50|Closing price (£)=48+n|Cash dividend (£)=2|Benchmark total return (%)=9
price gain in £=b-a|income yield on cost in per cent=100*c/a|total return in per cent=100*(A+c)/a|active return in points=C-d|closing price needed to match the benchmark in £=a*(1+d/100)-c|dividend share of the total cash gain in per cent=100*c/(A+c)
Which comparison is consistent with the fund return?|A total-return benchmark over the same dates|A price index excluding distributions|A forecast yield for next year|Include income on both sides and align the holding period to avoid a spurious performance advantage.
8 4 20 11 52.5 20
`;
