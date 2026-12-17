export const expandedCases = `
prepaid|cover|Fleet insurance renewal|£k. The opening policy runs out on 31 August and is fully consumed this year. Pay for a new twelve-month policy on 1 September. Cover is even. Year end is 31 December. Ignore tax and other transactions.|A4-m67850
Opening prepayment=6|New premium=12*(10+n)|Term in months=12|Months of new cover used=4
monthly cost of the new policy=b/c|total insurance expense including old cover=a+A*d|closing prepaid asset=b-A*d|signed increase in prepaid assets=C-a|signed operating cash flow from insurance=-B-D
Why is the cash outflow larger than this year’s insurance expense?|Part of the new payment funds future cover|The old policy creates a second cash payment|The premium is a financing cost|The increase in the prepaid asset equals the excess of cash paid over expense. The opening balance was funded in an earlier year.
20 86 160 154 -240

dupont|returnsplit|Precision tools returns|Annual £m. Only ordinary shareholders have claims on profit. Use simple averages of opening and closing balances. All profit is after tax.|F6-m00045
Sales=200|Net income=10+n|Opening assets=150|Closing assets=170|Opening equity=75|Closing equity=85
net margin in per cent=100*b/a|asset turnover in times=2*a/(c+d)|equity multiplier in times=(c+d)/(e+f)|return on average equity in per cent=A*B*C|return on average assets in per cent=A*B
A peer has the same positive ROE with a smaller positive equity multiplier. What follows?|Its return on average assets is higher|Its net margin must be lower|Its turnover must be identical|ROE equals return on assets times the equity multiplier. A smaller multiplier needs a larger asset return. Margin and turnover can offset each other.
10 1.25 2 25 12.5

capm|hurdleprice|Fund purchase screen|One year. Prices and dividends in £ per share. Use CAPM for the required total return. The expected sale price excludes the dividend, both received at year end. Ignore fees and tax.|F15-m00095
Risk-free rate (%)=3|Expected market return (%)=9|Equity beta=0.5+n/20|Purchase price=50|Expected dividend=2|Expected sale price=52
market premium in percentage points=b-a|required return in per cent=a+c*A|expected total return in per cent=100*(e+f-d)/d|signed expected return less required return in points=C-B|sale price needed to earn the required return in £=d*(1+B/100)-e
Which input would directly change the required return if both market rates stay fixed?|An updated estimate of equity beta|A revision to the dividend alone|A change in the analyst’s expected sale price alone|Beta determines exposure to the market premium. Dividend and sale price estimates affect the expected holding return and can change the decision without changing the hurdle.
6 9 8 -1 52.5

annuity|rentalplan|Equipment rental bids|£k. Identical cover, no residual value or tax. Plan A has two equal year-end payments. Plan B costs one amount today. Use annual effective discounting. For the timing sensitivity move both A payments one year earlier.|F8-m00053
Annual rental=10+n|Discount rate (%)=10|Plan B upfront fee=35
PV of the first payment=a/(1+b/100)|PV of the second payment=A/(1+b/100)|Plan A total present cost=A+B|signed saving from choosing A over B=c-C|Plan A present cost with payments at years zero and one=a+A
What happens to the original Plan A present cost if the positive discount rate rises?|It falls|It rises|It equals the undiscounted sum|Both payments occur after today, so a higher rate lowers both present values. The upfront fee is unaffected.
18.181818 16.528926 34.710744 0.289256 38.181818

debtservice|termcover|Acquisition loan review|Annual £m. Cash generated before taxes and reinvestment excludes financing. Deduct cash tax and required reinvestment to find cash available. Interest applies to opening debt and principal is due at year end. Ignore reserves and new funding.|F8-m00054
Cash generated=10+n|Cash tax=3|Reinvestment=5|Opening loan=50|Interest (%)=8|Principal due=6|Minimum cover (times)=1.25
cash available before financing=a-b-c|cash interest=d*e/100|total scheduled debt service=B+f|debt service cover in times=A/C|signed cash headroom above the minimum cover requirement=A-g*C
What if cover exceeds 1× but misses the contractual minimum?|Scheduled payments are covered but the ratio test fails|Principal cannot be paid in full from available cash|The lender must forgive the loan|Payment capacity and compliance are different tests. Review the agreement for cure rights and waiver requirements before forecasting the consequences.
12 4 10 1.2 -0.5

pik|rolledloan|Capitalising acquisition tranche|£m. PIK interest compounds annually on the full opening balance. No cash coupons or principal repayments before disposal just after year two. Deduct all debt and add excess cash. No fees or other claims.|F7-m00048
Original PIK principal=20+n|Annual PIK (%)=10|Cash at exit=5|Senior debt at exit=40|Exit enterprise value=120
first year interest=a*b/100|opening PIK balance for year two=a+A|second year interest=B*b/100|PIK balance at disposal=B+C|sponsor proceeds=e+c-d-D
What does a model using simple interest on the original PIK amount miss?|Interest on the first year’s interest|A cash coupon in the first year|A mandatory reduction of the senior loan|The year-two charge applies to original principal plus accrued interest. Missing the compounding understates exit debt and overstates residual equity here.
3 33 3.3 36.3 48.7

concentration|retailmerge|Local pharmacy combination|Four operators supply the entire defined market. Use market shares expressed as numbers out of 100. A and B combine. Hold demand and rival shares constant. HHI is a screening measure only.|E11-m63887
Operator A (%)=10+n|Operator B (%)=15|Operator C (%)=30|Operator D (%)=45-n
two merging firms’ combined share in per cent=a+b|HHI before the deal=a^2+b^2+c^2+d^2|HHI after the deal=A^2+c^2+d^2|increase in HHI points=C-B|HHI contribution of the two remaining rivals=c^2+d^2
Which evidence would most directly reveal whether the parties constrain each other’s prices?|How many customers switch between A and B after local price changes|The total number of the buyer’s directors|The accounting value of the target’s buildings|Switching evidence helps assess how closely the firms compete. Market shares alone cannot tell the team which rival customers would choose.
35 2750 3350 600 2125

epsneutral|financinggap|Mixed offer earnings test|£m and millions of ordinary shares. Close on day one. Earnings are full-year after tax. Interest is deductible, savings taxable at the same rate. Ignore fees, amortisation changes and other adjustments. New debt and shares fund the purchase.|A14-m67921
Buyer earnings=80|Buyer shares=40|New shares=10|Target earnings=10+n|New debt=100|Debt rate (%)=8|Tax rate (%)=25
standalone buyer EPS in £=a/b|incremental after-tax interest=e*f/100*(1-g/100)|combined earnings before savings=a+d-B|signed after-tax earnings gap to EPS neutrality (negative for surplus)=A*(b+c)-C|minimum pre-tax savings to avoid dilution=max(0,D/(1-g/100))
Management expects to realise only half the annual savings in year one. How should the year-one test be run?|Use only the savings realised during year one|Include two years of full savings|Halve the new share count instead|Only savings recognised in the relevant period contribute to its earnings. The shares are issued at closing and remain outstanding all year.
2 6 94 6 8

highlow|dispatch|Dispatch cost budget|Monthly activity and £. Treat both observations as representative of a single linear cost relationship. The budget uses the same process, team and capacity. No change in prices.|M2-m68111
Quiet month parcels=100|Quiet month cost=1500+100*n|Busy month parcels=400|Busy month cost=1500+400*n|Budget parcels=250
increase in parcels=c-a|increase in monthly cost=d-b|variable cost per parcel=B/A|estimated monthly fixed cost=b-a*C|forecast total cost at budget volume=D+e*C
A third observation lies well above the estimated line. What is the most useful next step?|Investigate exceptional charges and the relevant activity range|Treat the first estimate as an accounting identity|Remove all fixed costs from the forecast|Two points always fit a line. Another month can reveal a repair, a threshold in staffing or a different mix of parcels.
300 3000 10 1500 4000

specialorder|printbid|Print works tender|One shift. Units use identical capacity. The factory can only accept the full tender. Unfilled regular orders are lost. There is no overtime. Costs in £. No change in other overheads.|M10-m68082
Capacity=500|Regular orders=400+4*n|Tender units=100|Tender price=24|Variable cost per tender unit=14|Regular contribution per unit=12|Extra set-up=100
idle units before the tender=a-b|regular sales displaced in units=max(0,c-A)|lost regular contribution=B*f|signed incremental profit=c*(d-e)-g-C|minimum tender price per unit to avoid a loss=e+(g+C)/c
Which change would reduce the minimum tender price if the same regular orders are displaced?|A lower incremental set-up cost|A higher contribution on regular sales|An increase in allocated rent with no change in cash cost|A smaller set-up bill lowers the amount the tender must recover. More valuable displaced work raises the opportunity cost. A reallocation alone changes neither cash flow.
60 40 480 420 19.8

conditional|watchlist|Credit watchlist review|A one-year cohort of loans with known outcomes. Every account is either flagged at the start or unflagged. Each loan counts once. The figures describe this sample only.|S3-m46935
Loans=1000|Flagged=100|Total defaults=50|Flagged defaults=10+n
flagged loans that repaid=b-d|defaults outside the flagged group=c-d|default rate among flagged loans in per cent=100*d/b|default rate among unflagged loans in per cent=100*B/(a-b)|percentage of all defaults captured=100*d/c
Can the difference in observed rates alone show that flagging causes defaults?|No, baseline risk can affect both the flag and default|Yes, any higher rate proves a causal effect|Yes, because every outcome is known|Selection can explain the difference. Borrowers with weak finances may be more likely both to receive a flag and to default.
80 30 20 3.333333 40

factorfit|fundstress|Equity mandate attribution|All returns and contributions in monthly percentage points. Use a single linear market factor. The stress changes the factor only. The intercept and slope stay fixed unless specified.|F14-m00087
Intercept=-0.2|Market slope=0.8|Observed market return=n-12|Observed fund return=-3|Stress market return=-15|Alternative slope=1.1
signed market contribution=b*c|fitted return for the observed month=a+A|signed residual for the observed month=d-B|fitted return under stress=a+b*e|signed change in stress return from using the alternative slope=a+f*e-D
What does a negative residual establish about a month?|The fund earned less than the fitted value|Every holding lost money|The market exposure must have been zero|The residual measures performance relative to a specific prediction. Additional position data would be needed to identify the cause.
-1.6 -1.8 -1.2 -12.2 -4.5

labour|jobsurvey|Regional labour survey|Counts in thousands. The working-age population stays fixed. Some unemployed people stop looking for work and become inactive. No one enters employment or changes status in any other way.|E21-m64100
Working-age population=1000|Employed=720|Unemployed=80|People leaving the search=n
initial labour force=b+c|initial unemployment rate in per cent=100*c/A|new labour force=A-d|new unemployment rate in per cent=100*(c-d)/C|new participation rate in per cent=100*C/a
Which indicator would expose a misleading claim that the lower unemployment rate proves job creation?|An unchanged employment count|A fall in the number of jobseekers alone|An unchanged working-age population alone|The same number of people hold jobs at the start and end. The measured decline in unemployment comes from people leaving the labour force.
800 10 790 8.860759 79

deflator|outputindex|National accounts briefing|Nominal GDP in £bn. Both deflator readings use the same fixed base of 100. Use the ratio of index levels to calculate the price change. Report signed growth rates.|E19-m63724
Prior nominal GDP=550|Current nominal GDP=550+5*n|Prior deflator=110|Current deflator=120
prior real GDP=a*100/c|current real GDP=b*100/d|nominal growth in per cent=100*(b/a-1)|deflator growth in per cent=100*(d/c-1)|real growth in per cent=100*(B/A-1)
How could rising nominal GDP coincide with falling real GDP?|The deflator rises proportionately faster than nominal output|The price level is unchanged|Nominal output and the deflator rise at identical rates|Compare growth factors. If the denominator grows faster than the numerator, the ratio falls even as measured spending grows.
500 500 9.090909 9.090909 0
`;
