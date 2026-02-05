import { BenefitsInput } from '../logic/benefitsCalculations';

interface InputCardProps { inputs: BenefitsInput; setInputs: React.Dispatch<React.SetStateAction<BenefitsInput>>; }

export default function InputCard({ inputs, setInputs }: InputCardProps) {
    return (
        <div className="card">
            <div className="input-grid">
                <div className="input-group"><label>Number of Employees</label><input type="number" min="1" step="1" value={inputs.employees} onChange={e => setInputs(prev => ({ ...prev, employees: Number(e.target.value) }))} /></div>
                <div className="input-group"><label>Health Insurance Tier</label>
                    <select value={inputs.healthTier} onChange={e => setInputs(prev => ({ ...prev, healthTier: e.target.value }))}>
                        <option value="individual">Individual ($7,200 – $9,000)</option>
                        <option value="plus-one">Employee + One ($14,400 – $18,000)</option>
                        <option value="family">Family ($21,000 – $26,000)</option>
                        <option value="hdhp-individual">HDHP Individual ($5,500 – $7,000)</option>
                        <option value="hdhp-family">HDHP Family ($15,000 – $19,500)</option>
                    </select>
                </div>
                <div className="input-group"><label>Retirement Contribution Rate (%)</label><input type="number" min="0" max="25" step="0.5" value={inputs.retirementPct} onChange={e => setInputs(prev => ({ ...prev, retirementPct: Number(e.target.value) }))} /></div>
                <div className="input-group"><label>Additional Benefits</label>
                    <select value={inputs.additionalBenefits} onChange={e => setInputs(prev => ({ ...prev, additionalBenefits: e.target.value }))}>
                        <option value="none">None</option>
                        <option value="dental">Dental Only</option>
                        <option value="dental-vision">Dental + Vision</option>
                        <option value="dental-vision-life">Dental + Vision + Life</option>
                        <option value="comprehensive">Comprehensive Package</option>
                    </select>
                </div>
                <div className="input-group"><label>Employer Contribution (%)</label><input type="number" min="0" max="100" step="5" value={inputs.employerContribPct} onChange={e => setInputs(prev => ({ ...prev, employerContribPct: Number(e.target.value) }))} /></div>
            </div>
        </div>
    );
}
