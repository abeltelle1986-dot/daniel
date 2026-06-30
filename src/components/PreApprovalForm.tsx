import { useState, type SyntheticEvent } from 'react';
import './preapproval.css';

interface FormState {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  propertyType: string;
  loanType: string;
  purchasePrice: string;
  downPayment: string;
  propertyLocation: string;
  annualIncome: string;
  employmentStatus: string;
  creditScore: string;
  firstTimeBuyer: string;
  message: string;
  contactMethod: 'email' | 'phone' | 'either';
}

const initial: FormState = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  propertyType: '',
  loanType: '',
  purchasePrice: '',
  downPayment: '',
  propertyLocation: '',
  annualIncome: '',
  employmentStatus: '',
  creditScore: '',
  firstTimeBuyer: '',
  message: '',
  contactMethod: 'either',
};

const steps = [
  { n: 1, label: 'Personal' },
  { n: 2, label: 'Property & Loan' },
  { n: 3, label: 'Financial' },
  { n: 4, label: 'Additional' },
];

export default function PreApprovalForm() {
  const [step, setStep] = useState(1);
  const [data, setData] = useState<FormState>(initial);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const update = (field: keyof FormState, value: string) => {
    setData((d) => ({ ...d, [field]: value }));
    setErrors((e) => {
      if (!e[field]) return e;
      const next = { ...e };
      delete next[field];
      return next;
    });
  };

  const validateStep = (s: number): boolean => {
    const e: Record<string, string> = {};
    if (s === 1) {
      if (!data.firstName.trim()) e.firstName = 'Required';
      if (!data.lastName.trim()) e.lastName = 'Required';
      if (!data.email.trim()) e.email = 'Required';
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) e.email = 'Invalid email';
      if (!data.phone.trim()) e.phone = 'Required';
    }
    if (s === 2) {
      if (!data.propertyType) e.propertyType = 'Select one';
      if (!data.loanType) e.loanType = 'Select one';
    }
    if (s === 3) {
      if (!data.employmentStatus) e.employmentStatus = 'Select one';
      if (!data.creditScore) e.creditScore = 'Select one';
      if (!data.firstTimeBuyer) e.firstTimeBuyer = 'Select one';
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const next = () => {
    if (validateStep(step)) setStep((s) => Math.min(4, s + 1));
  };
  const back = () => setStep((s) => Math.max(1, s - 1));

  const submit = (ev: SyntheticEvent<HTMLFormElement>) => {
    ev.preventDefault();
    if (!validateStep(4)) return;
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
    }, 1100);
  };

  if (submitted) {
    return (
      <div className="preform-success" role="status">
        <div className="success-icon" aria-hidden="true">
          <svg viewBox="0 0 48 48" width="48" height="48" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="24" cy="24" r="21" />
            <path d="M15 24l6 6 12-12" />
          </svg>
        </div>
        <h3>Application Received!</h3>
        <p>
          Thank you, {data.firstName}. We&apos;ve received your pre-approval request
          and our team will review your information. We&apos;ll contact you within
          24 business hours at your preferred method of contact.
        </p>
        <button
          className="btn btn-secondary"
          onClick={() => {
            setData(initial);
            setSubmitted(false);
            setStep(1);
          }}
        >
          Submit Another Application
        </button>
      </div>
    );
  }

  return (
    <form className="preform" onSubmit={submit} noValidate>
      {/* Stepper */}
      <ol className="stepper" aria-label="Application progress">
        {steps.map((s) => (
          <li
            key={s.n}
            className={`step ${step === s.n ? 'current' : ''} ${step > s.n ? 'done' : ''}`}
            aria-current={step === s.n ? 'step' : undefined}
          >
            <span className="step-dot">{step > s.n ? '✓' : s.n}</span>
            <span className="step-label">{s.label}</span>
          </li>
        ))}
      </ol>

      <div className="preform-body">
        {step === 1 && (
          <fieldset className="step-fieldset">
            <legend className="step-legend">
              <span className="step-num">1</span> Personal Information
            </legend>
            <div className="preform-grid">
              <div className="field">
                <label htmlFor="firstName">First Name <span className="req">*</span></label>
                <input
                  id="firstName"
                  className="input"
                  value={data.firstName}
                  onChange={(e) => update('firstName', e.target.value)}
                  aria-invalid={!!errors.firstName}
                />
                {errors.firstName && <span className="err">{errors.firstName}</span>}
              </div>
              <div className="field">
                <label htmlFor="lastName">Last Name <span className="req">*</span></label>
                <input
                  id="lastName"
                  className="input"
                  value={data.lastName}
                  onChange={(e) => update('lastName', e.target.value)}
                  aria-invalid={!!errors.lastName}
                />
                {errors.lastName && <span className="err">{errors.lastName}</span>}
              </div>
              <div className="field">
                <label htmlFor="email">Email Address <span className="req">*</span></label>
                <input
                  id="email"
                  type="email"
                  className="input"
                  value={data.email}
                  onChange={(e) => update('email', e.target.value)}
                  aria-invalid={!!errors.email}
                />
                {errors.email && <span className="err">{errors.email}</span>}
              </div>
              <div className="field">
                <label htmlFor="phone">Phone Number <span className="req">*</span></label>
                <input
                  id="phone"
                  type="tel"
                  className="input"
                  value={data.phone}
                  onChange={(e) => update('phone', e.target.value)}
                  aria-invalid={!!errors.phone}
                />
                {errors.phone && <span className="err">{errors.phone}</span>}
              </div>
            </div>
          </fieldset>
        )}

        {step === 2 && (
          <fieldset className="step-fieldset">
            <legend className="step-legend">
              <span className="step-num">2</span> Property &amp; Loan Details
            </legend>
            <div className="preform-grid">
              <div className="field">
                <label htmlFor="propertyType">Property Type <span className="req">*</span></label>
                <select
                  id="propertyType"
                  className="select"
                  value={data.propertyType}
                  onChange={(e) => update('propertyType', e.target.value)}
                  aria-invalid={!!errors.propertyType}
                >
                  <option value="">Select property type</option>
                  <option>Single Family Home</option>
                  <option>Condominium</option>
                  <option>Townhouse</option>
                  <option>Multi-Family</option>
                  <option>Other</option>
                </select>
                {errors.propertyType && <span className="err">{errors.propertyType}</span>}
              </div>
              <div className="field">
                <label htmlFor="loanType">Loan Type <span className="req">*</span></label>
                <select
                  id="loanType"
                  className="select"
                  value={data.loanType}
                  onChange={(e) => update('loanType', e.target.value)}
                  aria-invalid={!!errors.loanType}
                >
                  <option value="">Select loan type</option>
                  <option>Purchase</option>
                  <option>Refinance</option>
                  <option>Home Equity</option>
                </select>
                {errors.loanType && <span className="err">{errors.loanType}</span>}
              </div>
              <div className="field">
                <label htmlFor="purchasePrice">Estimated Purchase Price</label>
                <div className="prefix-wrap">
                  <span className="prefix">$</span>
                  <input
                    id="purchasePrice"
                    type="text"
                    inputMode="decimal"
                    className="input prefixed"
                    placeholder="0"
                    value={data.purchasePrice}
                    onChange={(e) => update('purchasePrice', e.target.value.replace(/[^0-9.]/g, ''))}
                  />
                </div>
              </div>
              <div className="field">
                <label htmlFor="downPayment">Down Payment Amount</label>
                <div className="prefix-wrap">
                  <span className="prefix">$</span>
                  <input
                    id="downPayment"
                    type="text"
                    inputMode="decimal"
                    className="input prefixed"
                    placeholder="0"
                    value={data.downPayment}
                    onChange={(e) => update('downPayment', e.target.value.replace(/[^0-9.]/g, ''))}
                  />
                </div>
              </div>
              <div className="field full">
                <label htmlFor="propertyLocation">Property Location (City, FL)</label>
                <input
                  id="propertyLocation"
                  className="input"
                  placeholder="e.g. Miami, FL"
                  value={data.propertyLocation}
                  onChange={(e) => update('propertyLocation', e.target.value)}
                />
              </div>
            </div>
          </fieldset>
        )}

        {step === 3 && (
          <fieldset className="step-fieldset">
            <legend className="step-legend">
              <span className="step-num">3</span> Financial Information
            </legend>
            <div className="preform-grid">
              <div className="field">
                <label htmlFor="annualIncome">Annual Gross Income</label>
                <div className="prefix-wrap">
                  <span className="prefix">$</span>
                  <input
                    id="annualIncome"
                    type="text"
                    inputMode="decimal"
                    className="input prefixed"
                    placeholder="0"
                    value={data.annualIncome}
                    onChange={(e) => update('annualIncome', e.target.value.replace(/[^0-9.]/g, ''))}
                  />
                </div>
              </div>
              <div className="field">
                <label htmlFor="employmentStatus">Employment Status</label>
                <select
                  id="employmentStatus"
                  className="select"
                  value={data.employmentStatus}
                  onChange={(e) => update('employmentStatus', e.target.value)}
                  aria-invalid={!!errors.employmentStatus}
                >
                  <option value="">Select status</option>
                  <option>Employed</option>
                  <option>Self-Employed</option>
                  <option>Retired</option>
                  <option>Military/Veteran</option>
                  <option>Other</option>
                </select>
                {errors.employmentStatus && <span className="err">{errors.employmentStatus}</span>}
              </div>
              <div className="field">
                <label htmlFor="creditScore">Estimated Credit Score</label>
                <select
                  id="creditScore"
                  className="select"
                  value={data.creditScore}
                  onChange={(e) => update('creditScore', e.target.value)}
                  aria-invalid={!!errors.creditScore}
                >
                  <option value="">Select range</option>
                  <option>Excellent (740+)</option>
                  <option>Good (670-739)</option>
                  <option>Fair (580-669)</option>
                  <option>Poor (Below 580)</option>
                  <option>Not Sure</option>
                </select>
                {errors.creditScore && <span className="err">{errors.creditScore}</span>}
              </div>
              <div className="field">
                <label htmlFor="firstTimeBuyer">Are you a first-time homebuyer?</label>
                <select
                  id="firstTimeBuyer"
                  className="select"
                  value={data.firstTimeBuyer}
                  onChange={(e) => update('firstTimeBuyer', e.target.value)}
                  aria-invalid={!!errors.firstTimeBuyer}
                >
                  <option value="">Select option</option>
                  <option>Yes</option>
                  <option>No</option>
                </select>
                {errors.firstTimeBuyer && <span className="err">{errors.firstTimeBuyer}</span>}
              </div>
            </div>
          </fieldset>
        )}

        {step === 4 && (
          <fieldset className="step-fieldset">
            <legend className="step-legend">
              <span className="step-num">4</span> Additional Information
            </legend>
            <div className="preform-grid">
              <div className="field full">
                <label htmlFor="message">How can we help you? (Optional)</label>
                <textarea
                  id="message"
                  className="textarea"
                  rows={4}
                  value={data.message}
                  onChange={(e) => update('message', e.target.value)}
                />
              </div>
              <div className="field full">
                <span className="field-label">Preferred Contact Method</span>
                <div className="radio-row" role="radiogroup" aria-label="Preferred contact method">
                  {(['email', 'phone', 'either'] as const).map((m) => (
                    <label key={m} className={`radio-pill ${data.contactMethod === m ? 'selected' : ''}`}>
                      <input
                        type="radio"
                        name="contactMethod"
                        value={m}
                        checked={data.contactMethod === m}
                        onChange={() => update('contactMethod', m)}
                      />
                      <span>{m === 'either' ? 'Either' : m.charAt(0).toUpperCase() + m.slice(1)}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </fieldset>
        )}
      </div>

      <div className="preform-actions">
        {step > 1 && (
          <button type="button" className="btn btn-ghost" onClick={back}>
            Back
          </button>
        )}
        {step < 4 ? (
          <button type="button" className="btn btn-primary" onClick={next}>
            Continue
          </button>
        ) : (
          <button type="submit" className="btn btn-primary" disabled={submitting}>
            {submitting ? 'Submitting…' : 'Submit Application'}
          </button>
        )}
      </div>

      <p className="preform-note">
        We&apos;ll review your application and contact you within 24 business hours
      </p>
    </form>
  );
}
