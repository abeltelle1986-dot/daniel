import { useState, useMemo } from 'react';
import './calculator.css';
import MoneyInput from './MoneyInput';
import { calcPayment, fmtMoney } from '../utils/mortgage';

export default function PaymentCalculator() {
  const [homePrice, setHomePrice] = useState(350000);
  const [downPayment, setDownPayment] = useState(70000);
  const [rate, setRate] = useState(6.5);
  const [term, setTerm] = useState(30);
  const [tax, setTax] = useState(4200);
  const [insurance, setInsurance] = useState(1800);

  const result = useMemo(
    () =>
      calcPayment({
        homePrice,
        downPayment,
        annualRate: rate,
        termYears: term,
        annualTax: tax,
        annualInsurance: insurance,
        monthlyHoa: 0,
      }),
    [homePrice, downPayment, rate, term, tax, insurance]
  );

  return (
    <div className="calc-tabs card">
      <div className="calc-grid">
        <div className="calc-form">
          <div className="form-row">
            <MoneyInput label="Home Price" id="p-hp" value={homePrice} onChange={setHomePrice} />
            <MoneyInput label="Down Payment" id="p-dp" value={downPayment} onChange={setDownPayment} />
          </div>
          <div className="form-row">
            <div className="money-field">
              <label htmlFor="p-rate">Interest Rate (%)</label>
              <div className="money-input-wrap">
                <input
                  id="p-rate"
                  type="number"
                  step="0.01"
                  className="input money-input"
                  value={rate}
                  onChange={(e) => setRate(parseFloat(e.target.value) || 0)}
                />
                <span className="affix suffix">%</span>
              </div>
            </div>
            <div className="money-field">
              <label htmlFor="p-term">Loan Term (Years)</label>
              <select id="p-term" className="select" value={term} onChange={(e) => setTerm(parseInt(e.target.value, 10))}>
                <option value={15}>15 Years</option>
                <option value={20}>20 Years</option>
                <option value={30}>30 Years</option>
              </select>
            </div>
          </div>
          <div className="form-row">
            <MoneyInput label="Property Taxes (Annual)" id="p-tax" value={tax} onChange={setTax} />
            <MoneyInput label="Home Insurance (Annual)" id="p-ins" value={insurance} onChange={setInsurance} />
          </div>
        </div>

        <aside className="calc-result" aria-live="polite">
          <span className="result-label">Estimated Monthly Payment</span>
          <div className="result-total">{fmtMoney(result.totalMonthly)}</div>
          <span className="result-sub">per month</span>
          <dl className="result-breakdown">
            <div>
              <dt>Principal &amp; Interest</dt>
              <dd>{fmtMoney(result.monthlyPI)}</dd>
            </div>
            <div>
              <dt>Property Tax</dt>
              <dd>{fmtMoney(result.monthlyTax)}</dd>
            </div>
            <div>
              <dt>Home Insurance</dt>
              <dd>{fmtMoney(result.monthlyInsurance)}</dd>
            </div>
          </dl>
          <p className="refi-note">
            This is an estimate. Actual payment may vary based on loan terms and
            other factors.
          </p>
        </aside>
      </div>
    </div>
  );
}
