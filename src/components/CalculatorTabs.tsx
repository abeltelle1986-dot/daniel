import { useState, useMemo } from 'react';
import './calculator.css';
import MoneyInput from './MoneyInput';
import {
  calcPayment,
  calcAffordability,
  fmtMoney,
  fmtPct,
} from '../utils/mortgage';

type Tab = 'payment' | 'affordability';

export default function CalculatorTabs() {
  const [tab, setTab] = useState<Tab>('payment');

  // ---- Payment inputs ----
  const [homePrice, setHomePrice] = useState(350000);
  const [downPayment, setDownPayment] = useState(70000);
  const [payRate, setPayRate] = useState(6.5);
  const [payTerm, setPayTerm] = useState(30);
  const [payTax, setPayTax] = useState(4200);
  const [payInsurance, setPayInsurance] = useState(1800);
  const [payHoa, setPayHoa] = useState(0);

  // ---- Affordability inputs ----
  const [income, setIncome] = useState(90000);
  const [debts, setDebts] = useState(500);
  const [affDown, setAffDown] = useState(50000);
  const [affRate, setAffRate] = useState(6.5);
  const [affTerm, setAffTerm] = useState(30);

  const payResult = useMemo(
    () =>
      calcPayment({
        homePrice,
        downPayment,
        annualRate: payRate,
        termYears: payTerm,
        annualTax: payTax,
        annualInsurance: payInsurance,
        monthlyHoa: payHoa,
      }),
    [homePrice, downPayment, payRate, payTerm, payTax, payInsurance, payHoa]
  );

  const affResult = useMemo(
    () =>
      calcAffordability({
        annualIncome: income,
        monthlyDebts: debts,
        downPayment: affDown,
        annualRate: affRate,
        termYears: affTerm,
      }),
    [income, debts, affDown, affRate, affTerm]
  );

  return (
    <div className="calc-tabs card">
      <div className="calc-tabs-header" role="tablist" aria-label="Calculator mode">
        <button
          role="tab"
          aria-selected={tab === 'payment'}
          className={`calc-tab ${tab === 'payment' ? 'active' : ''}`}
          onClick={() => setTab('payment')}
        >
          Payment Calculator
        </button>
        <button
          role="tab"
          aria-selected={tab === 'affordability'}
          className={`calc-tab ${tab === 'affordability' ? 'active' : ''}`}
          onClick={() => setTab('affordability')}
        >
          Affordability Calculator
        </button>
      </div>

      {tab === 'payment' ? (
        <div className="calc-grid">
          <div className="calc-form">
            <div className="form-row">
              <MoneyInput label="Home Price" id="hp" value={homePrice} onChange={setHomePrice} />
              <MoneyInput
                label="Down Payment"
                id="dp"
                value={downPayment}
                onChange={setDownPayment}
                hint={`${homePrice > 0 ? Math.round((downPayment / homePrice) * 100) : 0}% of home price`}
              />
            </div>
            <div className="form-row">
              <div className="money-field">
                <label htmlFor="pr">Interest Rate (Annual)</label>
                <div className="money-input-wrap">
                  <input
                    id="pr"
                    type="number"
                    step="0.01"
                    className="input money-input"
                    value={payRate}
                    onChange={(e) => setPayRate(parseFloat(e.target.value) || 0)}
                  />
                  <span className="affix suffix">%</span>
                </div>
              </div>
              <div className="money-field">
                <label htmlFor="pt">Loan Term</label>
                <select
                  id="pt"
                  className="select"
                  value={payTerm}
                  onChange={(e) => setPayTerm(parseInt(e.target.value, 10))}
                >
                  <option value={15}>15 years</option>
                  <option value={20}>20 years</option>
                  <option value={30}>30 years</option>
                </select>
              </div>
            </div>
            <div className="form-row">
              <MoneyInput
                label="Annual Property Tax (optional)"
                id="ptax"
                value={payTax}
                onChange={setPayTax}
              />
              <MoneyInput
                label="Annual Home Insurance (optional)"
                id="pins"
                value={payInsurance}
                onChange={setPayInsurance}
              />
            </div>
            <div className="form-row">
              <MoneyInput
                label="Monthly HOA Fees (optional)"
                id="phoa"
                value={payHoa}
                onChange={setPayHoa}
              />
            </div>
          </div>

          <aside className="calc-result" aria-live="polite">
            <span className="result-label">Your Estimated Payment</span>
            <div className="result-total">{fmtMoney(payResult.totalMonthly)}</div>
            <span className="result-sub">
              Principal &amp; Interest + Taxes + Insurance + HOA
            </span>

            <dl className="result-breakdown">
              <div>
                <dt>Principal &amp; Interest</dt>
                <dd>{fmtMoney(payResult.monthlyPI)}</dd>
              </div>
              <div>
                <dt>Property Tax</dt>
                <dd>{fmtMoney(payResult.monthlyTax)}</dd>
              </div>
              <div>
                <dt>Home Insurance</dt>
                <dd>{fmtMoney(payResult.monthlyInsurance)}</dd>
              </div>
              <div>
                <dt>HOA Fees</dt>
                <dd>{fmtMoney(payHoa)}</dd>
              </div>
            </dl>

            <div className="result-summary">
              <div>
                <span>Loan Amount</span>
                <strong>{fmtMoney(payResult.loanAmount)}</strong>
              </div>
              <div>
                <span>Total Interest</span>
                <strong>{fmtMoney(payResult.totalInterest)}</strong>
              </div>
            </div>
          </aside>
        </div>
      ) : (
        <div className="calc-grid">
          <div className="calc-form">
            <div className="form-row">
              <MoneyInput
                label="Annual Gross Income"
                id="ai"
                value={income}
                onChange={setIncome}
              />
              <MoneyInput
                label="Monthly Debt Payments"
                id="md"
                value={debts}
                onChange={setDebts}
                hint="Car loans, credit cards, student loans, etc."
              />
            </div>
            <div className="form-row">
              <MoneyInput
                label="Available Down Payment"
                id="ad"
                value={affDown}
                onChange={setAffDown}
              />
              <div className="money-field">
                <label htmlFor="ar">Expected Interest Rate</label>
                <div className="money-input-wrap">
                  <input
                    id="ar"
                    type="number"
                    step="0.01"
                    className="input money-input"
                    value={affRate}
                    onChange={(e) => setAffRate(parseFloat(e.target.value) || 0)}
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
                  value={affTerm}
                  onChange={(e) => setAffTerm(parseInt(e.target.value, 10))}
                >
                  <option value={15}>15 years</option>
                  <option value={20}>20 years</option>
                  <option value={30}>30 years</option>
                </select>
              </div>
            </div>
          </div>

          <aside className="calc-result" aria-live="polite">
            <span className="result-label">What You Can Afford</span>
            <div className="result-total">{fmtMoney(affResult.homePrice)}</div>
            <span className="result-sub">
              Based on 28% front-end debt-to-income ratio
            </span>

            <dl className="result-breakdown">
              <div>
                <dt>Max Monthly Payment</dt>
                <dd>{fmtMoney(affResult.monthlyPayment)}</dd>
              </div>
              <div>
                <dt>Max Loan Amount</dt>
                <dd>{fmtMoney(affResult.loanAmount)}</dd>
              </div>
              <div>
                <dt>Down Payment</dt>
                <dd>{fmtMoney(affDown)}</dd>
              </div>
            </dl>

            <div className="result-summary">
              <div>
                <span>Front-End DTI</span>
                <strong>{fmtPct(affResult.frontEndDti)}</strong>
              </div>
              <div>
                <span>Back-End DTI</span>
                <strong>{fmtPct(affResult.backEndDti)}</strong>
              </div>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
