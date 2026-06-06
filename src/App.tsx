import { SEO } from '@/components/SEO';
import { MortgageCalculator } from '@/components/MortgageCalculator';

export default function App() {
  return (
    <>
      <SEO />
      <div className="app">
        <header className="header">
          <h1>Calculadora de hipoteca</h1>
          <p className="header__subtitle">
            Calcula las cuotas mensuales y los intereses totales con el{' '}
            <strong>sistema de amortización francés</strong>: pagos fijos con
            intereses decrecientes y amortización de capital creciente.
          </p>
        </header>

        <main className="main">
          <MortgageCalculator />
        </main>

        <footer className="footer">
          <p>
            Utiliza la fórmula de anualidad constante (amortización francesa).
            Los resultados son estimaciones: consulta con un asesor financiero
            para obtener cifras exactas.
          </p>
        </footer>
      </div>
    </>
  );
}
