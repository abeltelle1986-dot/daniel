import { useState, useMemo } from 'react';
import './calculator.css';
import MoneyInput from './MoneyInput';
import { calcAmortization, fmtMoney, fmtMoney2 } from '../utils/mortgage';

const todayISO = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
};

export default function AmortizationCalculator() {
  const [loanAmount, setLoanAmount] = useState(250000);
  const [rate, setRate] = useState(6.5);
  const [term, setTerm] = useState(30);
  const [startDate, setStartDate] = useState(todayISO());
  const [showSchedule, setShowSchedule] = useState(false);

  const result = useMemo(
    () =>
      calcAmortization({
        loanAmount,
        annualRate: rate,
        termYears: term,
        startDate,
      }),
    [loanAmount, rate, term, startDate]
  );

  return (
    <div className="calc-tabs card amort-card">
      <div className="refinance-grid">
        <div className="calc-form">
          <div className="form-row">
            <MoneyInput label="Loan Amount" id="al" value={loanAmount} onChange={setLoanAmount} />
            <div className="money-field">
              <label htmlFor="ar">Interest Rate (%)</label>
              <div className="money-input-wrap">
                <input
                  id="ar"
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
              <label htmlFor="at">Loan Term</label>
              <select
                id="at"
                className="select"
                value={term}
                onChange={(e) => setTerm(parseInt(e.target.value, 10))}
              >
                <option value={15}>15 Years</option>
                <option value={20}>20 Years</option>
                <option value={30}>30 Years</option>
              </select>
            </div>
            <div className="money-field">
              <label htmlFor="asd">Start Date</label>
              <input
                id="asd"
                type="month"
                className="input"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
              />
            </div>
          </div>
          <div className="form-row">
            <button
              type="button"
              className="btn btn-primary generate-btn"
              onClick={() => setShowSchedule(true)}
            >
              Generate Schedule
            </button>
          </div>
        </div>

        <aside className="calc-result" aria-live="polite">
          <span className="result-label">Loan Summary</span>
          <div className="result-total">{fmtMoney(result.monthlyPayment)}</div>
          <span className="result-sub">monthly payment</span>

          <dl className="result-breakdown">
            <div>
              <dt>Total Principal</dt>
              <dd>{fmtMoney(result.totalPrincipal)}</dd>
            </div>
            <div>
              <dt>Total Interest</dt>
              <dd>{fmtMoney(result.totalInterest)}</dd>
            </div>
            <div>
              <dt>Total Cost</dt>
              <dd>{fmtMoney(result.totalCost)}</dd>
            </div>
          </dl>

          <div className="result-summary">
            <div>
              <span>First Principal</span>
              <strong>{fmtMoney2(result.firstPrincipal)}</strong>
            </div>
            <div>
              <span>First Interest</span>
              <strong>{fmtMoney2(result.firstInterest)}</strong>
            </div>
          </div>
        </aside>
      </div>

      {showSchedule && (
        <div className="amort-table-wrap">
          <table className="amort-table">
            <thead>
              <tr>
                <th>Month</th>
                <th>Date</th>
                <th>Payment</th>
                <th>Principal</th>
                <th>Interest</th>
                <th>Balance</th>
              </tr>
            </thead>
            <tbody>
              {result.schedule.map((row) => (
                <tr key={row.month}>
                  <td>{row.month}</td>
                  <td>{row.date}</td>
                  <td>{fmtMoney2(row.payment)}</td>
                  <td>{fmtMoney2(row.principal)}</td>
                  <td>{fmtMoney2(row.interest)}</td>
                  <td className="balance">{fmtMoney(row.balance)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {showSchedule && (
        <p className="calc-disclaimer-amort">
          View the full amortization schedule to see how your payment is applied
          over time.
        </p>
      )}
    </div>
  );
}
