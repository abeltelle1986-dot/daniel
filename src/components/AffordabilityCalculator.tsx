import { useState, useMemo } from 'react';
import './calculator.css';
import MoneyInput from './MoneyInput';
import { calcAffordability, fmtMoney, fmtPct } from '../utils/mortgage';

export default function AffordabilityCalculator() {
  const [income, setIncome] = useState(90000);
  const [debts, setDebts] = useState(500);
  const [down, setDown] = useState(60000);
  const [rate, setRate] = useState(6.5);
  const [term, setTerm] = useState(30);

  const result = useMemo(
    () =>
      calcAffordability({
        annualIncome: income,
        monthlyDebts: debts,
        downPayment: down,
        annualRate: rate,
        termYears: term,
      }),
    [income, debts, down, rate, term]
  );

  return (
    <div className="calc-tabs card">
      <div className="calc-grid">
        <div className="calc-form">
          <div className="form-row">
            <MoneyInput label="Annual Income" id="a-in" value={income} onChange={setIncome} />
            <MoneyInput
              label="Monthly Debts"
              id="a-db"
              value={debts}
              onChange={setDebts}
              hint="Car loans, credit cards, student loans, etc."
            />
          </div>
          <div className="form-row">
            <MoneyInput label="Down Payment" id="a-dn" value={down} onChange={setDown} />
            <div className="money-field">
              <label htmlFor="a-rate">Interest Rate (%)</label>
              <div className="money-input-wrap">
                <input
                  id="a-rate"
                  type="number"
                  step="0.01"
                  className="input money-input"
                  value={rate}
                  onChange={(e) => setRate(parseFloat(e.target.value) || 0)}
                />
                <span className="affix suffix">%</span>
              </div>
            </div>
          </div>
          <div className="form-row">
            <div className="money-field">
              <label htmlFor="a-term">Loan Term (Years)</label>
              <select id="a-term" className="select" value={term} onChange={(e) => setTerm(parseInt(e.target.value, 10))}>
                <option value={15}>15 Years</option>
                <option value={20}>20 Years</option>
                <option value={30}>30 Years</option>
              </select>
            </div>
          </div>
        </div>

        <aside className="calc-result" aria-live="polite">
          <span className="result-label">You Can Afford</span>
          <div className="result-total">{fmtMoney(result.homePrice)}</div>
          <span className="result-sub">home price</span>
          <dl className="result-breakdown">
            <div>
              <dt>Loan Amount</dt>
              <dd>{fmtMoney(result.loanAmount)}</dd>
            </div>
            <div>
              <dt>Down Payment</dt>
              <dd>{fmtMoney(down)}</dd>
            </div>
            <div>
              <dt>Monthly Payment</dt>
              <dd>{fmtMoney(result.monthlyPayment)}</dd>
            </div>
          </dl>
          <div className="result-summary">
            <div>
              <span>Debt-to-Income Ratio</span>
              <strong>{fmtPct(result.backEndDti)}</strong>
            </div>
          </div>
          <p className="refi-note">
            Based on 28% front-end and 36% back-end debt ratios.
          </p>
        </aside>
      </div>
    </div>
  );
}
