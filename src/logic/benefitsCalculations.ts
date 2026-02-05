export interface BenefitsInput {
  employees: number;
  healthTier: string;
  retirementPct: number;
  additionalBenefits: string;
  employerContribPct: number;
}

export interface BenefitsResult {
  totalCostLow: number;
  totalCostHigh: number;
  perEmployeeCostLow: number;
  perEmployeeCostHigh: number;
  benefitsPayrollRatioLow: number;
  benefitsPayrollRatioHigh: number;
  breakdown: { label: string; valueLow: string; valueHigh: string }[];
}

const HEALTH_TIERS: Record<string, [number, number]> = {
  'individual': [7200, 9000],
  'plus-one': [14400, 18000],
  'family': [21000, 26000],
  'hdhp-individual': [5500, 7000],
  'hdhp-family': [15000, 19500],
};

const ADDITIONAL_BENEFITS: Record<string, [number, number]> = {
  'none': [0, 0],
  'dental': [400, 700],
  'dental-vision': [600, 1100],
  'dental-vision-life': [900, 1600],
  'comprehensive': [1400, 2400],
};

export function calculateBenefits(input: BenefitsInput): BenefitsResult {
  const health = HEALTH_TIERS[input.healthTier] ?? HEALTH_TIERS['individual']!;
  const additional = ADDITIONAL_BENEFITS[input.additionalBenefits] ?? ADDITIONAL_BENEFITS['none']!;
  const contributionRate = input.employerContribPct / 100;

  const avgSalary = 65000;
  const retirementPerEmployee = avgSalary * (input.retirementPct / 100);

  const perEmployeeLow = (health[0] + additional[0]) * contributionRate + retirementPerEmployee;
  const perEmployeeHigh = (health[1] + additional[1]) * contributionRate + retirementPerEmployee;

  const totalCostLow = perEmployeeLow * input.employees;
  const totalCostHigh = perEmployeeHigh * input.employees;

  const totalPayroll = avgSalary * input.employees;
  const benefitsPayrollRatioLow = totalPayroll > 0 ? (totalCostLow / totalPayroll) * 100 : 0;
  const benefitsPayrollRatioHigh = totalPayroll > 0 ? (totalCostHigh / totalPayroll) * 100 : 0;

  const breakdown: BenefitsResult['breakdown'] = [
    { label: 'Health Insurance (per employee)', valueLow: fmt(health[0]), valueHigh: fmt(health[1]) },
    { label: 'Additional Benefits (per employee)', valueLow: fmt(additional[0]), valueHigh: fmt(additional[1]) },
    { label: 'Employer Contribution Rate', valueLow: `${input.employerContribPct}%`, valueHigh: `${input.employerContribPct}%` },
    { label: 'Employer Health+Additional Cost', valueLow: fmt((health[0] + additional[0]) * contributionRate), valueHigh: fmt((health[1] + additional[1]) * contributionRate) },
    { label: 'Retirement Contribution (per employee)', valueLow: fmt(retirementPerEmployee), valueHigh: fmt(retirementPerEmployee) },
    { label: 'Total per Employee', valueLow: fmt(perEmployeeLow), valueHigh: fmt(perEmployeeHigh) },
    { label: 'Total Annual Benefits Cost', valueLow: fmt(totalCostLow), valueHigh: fmt(totalCostHigh) },
  ];

  return { totalCostLow, totalCostHigh, perEmployeeCostLow: perEmployeeLow, perEmployeeCostHigh: perEmployeeHigh, benefitsPayrollRatioLow, benefitsPayrollRatioHigh, breakdown };
}

function fmt(n: number): string {
  return n.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
}
