import { useMemo, useState, type FormEvent } from 'react';
import { calculateFrenchAmortization } from '@/lib/mortgage';
import {
  formatCurrency,
  formatInputNumber,
  formatInteger,
  parseSpanishNumber,
} from '@/lib/format';
import { trackEvent } from '@/lib/analytics';

export function MortgageCalculator() {
  const [loanAmount, setLoanAmount] = useState('250.000');
  const [annualRate, setAnnualRate] = useState('6,5');
  const [years, setYears] = useState('30');
  const [showSchedule, setShowSchedule] = useState(false);

  const parsed = useMemo(() => {
    const amount = parseSpanishNumber(loanAmount) || 0;
    const rate = parseSpanishNumber(annualRate) || 0;
    const term = parseSpanishNumber(years) || 0;
    return {
      loanAmount: amount,
      annualInterestRate: rate,
      years: Math.trunc(term),
    };
  }, [loanAmount, annualRate, years]);

  const result = useMemo(
    () => calculateFrenchAmortization(parsed),
    [parsed]
  );

  const isValid =
    parsed.loanAmount > 0 && parsed.years > 0 && parsed.annualInterestRate >= 0;

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!isValid) return;

    trackEvent('calculate_mortgage', {
      loan_amount: parsed.loanAmount,
      annual_rate: parsed.annualInterestRate,
      years: parsed.years,
    });
    setShowSchedule(true);
  }

  function formatLoanOnBlur() {
    const value = parseSpanishNumber(loanAmount);
    if (!Number.isNaN(value)) {
      setLoanAmount(formatInputNumber(value, 0));
    }
  }

  function formatRateOnBlur() {
    const value = parseSpanishNumber(annualRate);
    if (!Number.isNaN(value)) {
      setAnnualRate(formatInputNumber(value, 2));
    }
  }

  function formatYearsOnBlur() {
    const value = parseSpanishNumber(years);
    if (!Number.isNaN(value)) {
      setYears(formatInteger(Math.trunc(value)));
    }
  }

  return (
    <div className="calculator">
      <form className="calculator__form" onSubmit={handleSubmit} noValidate>
        <div className="form-group">
          <label htmlFor="loan-amount">Importe del préstamo</label>
          <div className="input-wrapper">
            <span className="input-prefix" aria-hidden="true">
              €
            </span>
            <input
              id="loan-amount"
              type="text"
              inputMode="decimal"
              value={loanAmount}
              onChange={(e) => setLoanAmount(e.target.value)}
              onBlur={formatLoanOnBlur}
              required
              aria-describedby="loan-amount-hint"
            />
          </div>
          <span id="loan-amount-hint" className="form-hint">
            Capital total solicitado
          </span>
        </div>

        <div className="form-group">
          <label htmlFor="annual-rate">Tipo de interés anual</label>
          <div className="input-wrapper">
            <input
              id="annual-rate"
              type="text"
              inputMode="decimal"
              value={annualRate}
              onChange={(e) => setAnnualRate(e.target.value)}
              onBlur={formatRateOnBlur}
              required
              aria-describedby="annual-rate-hint"
            />
            <span className="input-suffix" aria-hidden="true">
              %
            </span>
          </div>
          <span id="annual-rate-hint" className="form-hint">
            Tipo nominal anual (TIN)
          </span>
        </div>

        <div className="form-group">
          <label htmlFor="years">Plazo del préstamo</label>
          <div className="input-wrapper">
            <input
              id="years"
              type="text"
              inputMode="numeric"
              value={years}
              onChange={(e) => setYears(e.target.value)}
              onBlur={formatYearsOnBlur}
              required
              aria-describedby="years-hint"
            />
            <span className="input-suffix" aria-hidden="true">
              años
            </span>
          </div>
          <span id="years-hint" className="form-hint">
            Periodo de amortización en años
          </span>
        </div>

        <button type="submit" className="btn-primary" disabled={!isValid}>
          Calcular
        </button>
      </form>

      {isValid && (
        <section
          className="results"
          aria-live="polite"
          aria-label="Resultados del cálculo"
        >
          <h2 className="results__title">Resultados</h2>

          <div className="results__grid">
            <article className="result-card result-card--highlight">
              <h3>Cuota mensual</h3>
              <p className="result-card__value">
                {formatCurrency(result.monthlyPayment)}
              </p>
              <p className="result-card__note">Pago fijo cada mes</p>
            </article>

            <article className="result-card">
              <h3>Intereses totales</h3>
              <p className="result-card__value">
                {formatCurrency(result.totalInterest)}
              </p>
              <p className="result-card__note">
                Durante todo el plazo del préstamo
              </p>
            </article>

            <article className="result-card">
              <h3>Importe total a pagar</h3>
              <p className="result-card__value">
                {formatCurrency(result.totalPayment)}
              </p>
              <p className="result-card__note">
                Capital + intereses ({formatInteger(parsed.years * 12)} cuotas)
              </p>
            </article>
          </div>

          <div className="results__actions">
            <button
              type="button"
              className="btn-secondary"
              onClick={() => setShowSchedule((v) => !v)}
              aria-expanded={showSchedule}
              aria-controls="amortization-schedule"
            >
              {showSchedule ? 'Ocultar' : 'Mostrar'} tabla de amortización
            </button>
          </div>

          {showSchedule && (
            <div
              id="amortization-schedule"
              className="schedule-wrapper"
              role="region"
              aria-label="Tabla de amortización"
            >
              <table className="schedule-table">
                <caption className="visually-hidden">
                  Desglose mensual de capital, intereses y saldo pendiente con
                  amortización francesa
                </caption>
                <thead>
                  <tr>
                    <th scope="col">Mes</th>
                    <th scope="col">Cuota</th>
                    <th scope="col">Capital</th>
                    <th scope="col">Intereses</th>
                    <th scope="col">Saldo</th>
                  </tr>
                </thead>
                <tbody>
                  {result.schedule.map((row) => (
                    <tr key={row.month}>
                      <td>{formatInteger(row.month)}</td>
                      <td>{formatCurrency(row.payment)}</td>
                      <td>{formatCurrency(row.principal)}</td>
                      <td>{formatCurrency(row.interest)}</td>
                      <td>{formatCurrency(row.balance)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      )}
    </div>
  );
}
