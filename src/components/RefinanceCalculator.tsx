import { useState, useMemo } from 'react';
import './calculator.css';
import MoneyInput from './MoneyInput';
import { calcRefinance, fmtMoney } from '../utils/mortgage';

export default function RefinanceCalculator() {
  const [balance, setBalance] = useState(250000);
  const [currentRate, setCurrentRate] = useState(7);
  const [currentTerm, setCurrentTerm] = useState(28);
  const [newRate, setNewRate] = useState(5.5);
  const [newTerm, setNewTerm] = useState(30);
  const [closingCosts, setClosingCosts] = useState(5000);

  const result = useMemo(
    () =>
      calcRefinance({
        currentBalance: balance,
        currentRate,
        currentTermYears: currentTerm,
        newRate,
        newTermYears: newTerm,
        closingCosts,
      }),
    [balance, currentRate, currentTerm, newRate, newTerm, closingCosts]
  );

  const makesSense = result.monthlySavings > 0 && result.breakEvenMonths > 0;

  return (
    <div className="calc-tabs card refinance-card">
      <div className="refinance-grid">
        <div className="calc-form">
          <div className="calc-section-label">Current Loan</div>
          <div className="form-row">
            <MoneyInput label="Remaining Balance" id="rb" value={balance} onChange={setBalance} />
            <div className="money-field">
              <label htmlFor="cr">Current Interest Rate (%)</label>
              <div className="money-input-wrap">
                <input
                  id="cr"
                  type="number"
                  step="0.01"
                  className="input money-input"
                  value={currentRate}
                  onChange={(e) => setCurrentRate(parseFloat(e.target.value) || 0)}
                />
                <span className="affix suffix">%</span>
              </div>
            </div>
          </div>
          <div className="form-row">
            <div className="money-field">
              <label htmlFor="ct">Remaining Term (Years)</label>
              <input
                id="ct"
                type="number"
                step="1"
                className="input"
                value={currentTerm}
                onChange={(e) => setCurrentTerm(parseFloat(e.target.value) || 0)}
              />
            </div>
          </div>

          <div className="calc-section-label" style={{ marginTop: '1.25rem' }}>
            New Loan
          </div>
          <div className="form-row">
            <div className="money-field">
              <label htmlFor="nr">New Interest Rate (%)</label>
              <div className="money-input-wrap">
                <input
                  id="nr"
                  type="number"
                  step="0.01"
                  className="input money-input"
                  value={newRate}
                  onChange={(e) => setNewRate(parseFloat(e.target.value) || 0)}
                />
                <span className="affix suffix">%</span>
              </div>
            </div>
            <div className="money-field">
              <label htmlFor="nt">New Loan Term</label>
              <select
                id="nt"
                className="select"
                value={newTerm}
                onChange={(e) => setNewTerm(parseInt(e.target.value, 10))}
              >
                <option value={15}>15 Years</option>
                <option value={20}>20 Years</option>
                <option value={30}>30 Years</option>
              </select>
            </div>
          </div>
          <div className="form-row">
            <MoneyInput label="Closing Costs" id="cc" value={closingCosts} onChange={setClosingCosts} />
          </div>
        </div>

        <aside className="calc-result" aria-live="polite">
          <span className="result-label">Refinance Savings</span>
          <div className="result-total">{fmtMoney(result.monthlySavings)}</div>
          <span className="result-sub">monthly savings</span>

          <div className="calc-compare">
            <div>
              <span>Current Payment</span>
              <strong>{fmtMoney(result.currentPayment)}</strong>
            </div>
            <div>
              <span>New Payment</span>
              <strong>{fmtMoney(result.newPayment)}</strong>
            </div>
            <div className="savings">
              <span>Total Savings (Lifetime)</span>
              <strong>{fmtMoney(result.totalSavings)}</strong>
            </div>
            <div className="savings">
              <span>Break-Even Point</span>
              <strong>{Math.ceil(result.breakEvenMonths)} months</strong>
            </div>
          </div>

          <p className="refi-note">
            {makesSense
              ? 'Refinancing may make sense if you plan to stay in your home beyond the break-even point.'
              : 'Based on these inputs, refinancing may not produce monthly savings. Try adjusting the new rate or term.'}
          </p>
        </aside>
      </div>
    </div>
  );
}
