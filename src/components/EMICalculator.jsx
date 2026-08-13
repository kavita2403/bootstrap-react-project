import { useMemo, useState } from "react";
import "../css/emi-calculator.css";

const formatINR = (amount) => `₹${Math.round(amount).toLocaleString("en-IN")}`;

// EMICalculator — a real, working home-loan EMI calculator seeded with the
// Budget page's total cost. This is the kind of tool an actual real-estate
// or builder site would ship (not just a portfolio flourish): a visitor can
// drag the down payment, rate and tenure and immediately see what their
// monthly payment would look like.
const EMICalculator = ({ totalBudget }) => {
  const [downPaymentPercent, setDownPaymentPercent] = useState(20);
  const [interestRate, setInterestRate] = useState(8.5);
  const [tenureYears, setTenureYears] = useState(20);

  const { loanAmount, downPayment, emi, totalInterest, totalPayable, principalShare } = useMemo(() => {
    const dp = (totalBudget * downPaymentPercent) / 100;
    const principal = totalBudget - dp;
    const monthlyRate = interestRate / 12 / 100;
    const months = tenureYears * 12;

    const monthlyEmi =
      monthlyRate === 0
        ? principal / months
        : (principal * monthlyRate * (1 + monthlyRate) ** months) / ((1 + monthlyRate) ** months - 1);

    const payable = monthlyEmi * months;
    const interest = payable - principal;

    return {
      loanAmount: principal,
      downPayment: dp,
      emi: monthlyEmi,
      totalInterest: interest,
      totalPayable: payable,
      principalShare: payable > 0 ? Math.round((principal / payable) * 100) : 100,
    };
  }, [totalBudget, downPaymentPercent, interestRate, tenureYears]);

  return (
    <div className="emi-calculator">
      <span className="eyebrow">Plan Your Financing</span>
      <h2 className="section-heading emi-calculator__heading">Home loan EMI calculator</h2>
      <p className="section-lede">
        Starting from the {formatINR(totalBudget)} total above — adjust the down payment,
        interest rate and tenure to see what the monthly payment looks like.
      </p>

      <div className="row g-4 mt-2">
        <div className="col-lg-7">
          <div className="emi-calculator__field">
            <div className="emi-calculator__field-label">
              <label htmlFor="downPayment">Down Payment</label>
              <span>{downPaymentPercent}% · {formatINR(downPayment)}</span>
            </div>
            <input
              type="range"
              className="form-range"
              id="downPayment"
              min="10"
              max="60"
              step="5"
              value={downPaymentPercent}
              onChange={(event) => setDownPaymentPercent(Number(event.target.value))}
            />
          </div>

          <div className="emi-calculator__field">
            <div className="emi-calculator__field-label">
              <label htmlFor="interestRate">Interest Rate</label>
              <span>{interestRate}% p.a.</span>
            </div>
            <input
              type="range"
              className="form-range"
              id="interestRate"
              min="6"
              max="14"
              step="0.1"
              value={interestRate}
              onChange={(event) => setInterestRate(Number(event.target.value))}
            />
          </div>

          <div className="emi-calculator__field">
            <div className="emi-calculator__field-label">
              <label htmlFor="tenure">Loan Tenure</label>
              <span>{tenureYears} years</span>
            </div>
            <input
              type="range"
              className="form-range"
              id="tenure"
              min="5"
              max="30"
              step="1"
              value={tenureYears}
              onChange={(event) => setTenureYears(Number(event.target.value))}
            />
          </div>
        </div>

        <div className="col-lg-5">
          <div className="emi-calculator__result">
            <span className="emi-calculator__result-label">Estimated Monthly EMI</span>
            <span className="emi-calculator__result-value">{formatINR(emi)}</span>

            <div className="progress emi-calculator__split" role="progressbar" aria-label="Principal vs interest split">
              <div className="progress-bar emi-calculator__split-principal" style={{ width: `${principalShare}%` }} />
              <div className="progress-bar emi-calculator__split-interest" style={{ width: `${100 - principalShare}%` }} />
            </div>
            <div className="emi-calculator__legend">
              <span><i /> Principal · {principalShare}%</span>
              <span><i /> Interest · {100 - principalShare}%</span>
            </div>

            <dl className="emi-calculator__breakdown">
              <div>
                <dt>Loan Amount</dt>
                <dd>{formatINR(loanAmount)}</dd>
              </div>
              <div>
                <dt>Total Interest</dt>
                <dd>{formatINR(totalInterest)}</dd>
              </div>
              <div>
                <dt>Total Payable</dt>
                <dd>{formatINR(totalPayable)}</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>

      <p className="emi-calculator__disclaimer">
        Estimate only — actual rates and eligibility depend on your lender.
      </p>
    </div>
  );
};

export default EMICalculator;
