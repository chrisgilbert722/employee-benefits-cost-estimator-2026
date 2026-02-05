import { BenefitsResult } from '../logic/benefitsCalculations';
interface ResultsPanelProps { result: BenefitsResult; }
const fmt = (n: number) => n.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
export default function ResultsPanel({ result }: ResultsPanelProps) {
    return (
        <div className="results-panel">
            <h2>Estimated Annual Benefits Cost</h2>
            <div className="hero-number">{fmt(result.totalCostLow)} – {fmt(result.totalCostHigh)}</div>
            <div className="hero-label">Total employer benefits cost estimate</div>
            <div className="secondary-results">
                <div className="secondary-stat"><div className="stat-value">{fmt(result.perEmployeeCostLow)} – {fmt(result.perEmployeeCostHigh)}</div><div className="stat-label">Per-Employee Cost</div></div>
                <div className="secondary-stat"><div className="stat-value">{result.benefitsPayrollRatioLow.toFixed(1)}%</div><div className="stat-label">Benefits Ratio (Low)</div></div>
                <div className="secondary-stat"><div className="stat-value">{result.benefitsPayrollRatioHigh.toFixed(1)}%</div><div className="stat-label">Benefits Ratio (High)</div></div>
            </div>
        </div>
    );
}
