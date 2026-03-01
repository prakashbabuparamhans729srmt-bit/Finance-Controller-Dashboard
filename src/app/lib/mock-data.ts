
export const DASHBOARD_METRICS = [
  {
    title: 'कुल जमा (Total Deposits)',
    value: '₹234.6 लाख करोड़',
    change: '▲ 12% YoY',
    trend: 'up',
    icon: 'Wallet'
  },
  {
    title: 'कुल शाखाएं (Total Branches)',
    value: '1,42,890',
    change: '▲ 234 नई इस तिमाही',
    trend: 'up',
    icon: 'Building2'
  },
  {
    title: 'NPA दर (NPA Rate)',
    value: '8.2%',
    change: '▲ 0.5% पिछले तिमाही से',
    trend: 'up',
    icon: 'TrendingUp'
  },
  {
    title: 'तिमाही घाटा (Quarterly Loss)',
    value: '₹8.42 लाख करोड़',
    change: '▼ 8% पिछले',
    trend: 'down',
    icon: 'AlertTriangle'
  }
];

export const BANK_DETAILS = [
  { id: '1', name: 'SBI', deposits: '42,34,567', loans: '34,56,789', npaAmount: '2,89,456', npaRate: 8.4, branches: '24,567', status: 'warning' },
  { id: '2', name: 'PNB', deposits: '12,34,567', loans: '10,23,456', npaAmount: '1,12,345', npaRate: 10.9, branches: '8,934', status: 'critical' },
  { id: '3', name: 'HDFC Bank', deposits: '23,45,678', loans: '19,45,678', npaAmount: '78,456', npaRate: 4.0, branches: '5,678', status: 'healthy' },
  { id: '4', name: 'ICICI Bank', deposits: '18,90,456', loans: '15,67,890', npaAmount: '89,345', npaRate: 5.7, branches: '4,567', status: 'healthy' },
  { id: '5', name: 'Bank of Baroda', deposits: '8,45,678', loans: '6,78,912', npaAmount: '78,234', npaRate: 11.5, branches: '6,789', status: 'critical' },
  { id: '6', name: 'Canara Bank', deposits: '7,89,456', loans: '6,23,456', npaAmount: '56,789', npaRate: 9.1, branches: '5,432', status: 'warning' },
];

export const NPA_TREND_DATA = [
  { month: 'अप्रैल', rate: 7.2 },
  { month: 'मई', rate: 7.5 },
  { month: 'जून', rate: 8.0 },
  { month: 'जुलाई', rate: 8.5 },
  { month: 'अगस्त', rate: 8.2 },
  { month: 'सितंबर', rate: 7.8 },
  { month: 'अक्टूबर', rate: 8.1 },
  { month: 'नवंबर', rate: 8.3 },
  { month: 'दिसंबर', rate: 8.6 },
  { month: 'जनवरी', rate: 8.4 },
  { month: 'फरवरी', rate: 8.2 },
  { month: 'मार्च', rate: 8.2 },
];

export const SECTOR_LOAN_DISTRIBUTION = [
  { name: 'कृषि (Agri)', value: 18, fill: 'var(--color-chart-1)' },
  { name: 'गृह (Home)', value: 22, fill: 'var(--color-chart-2)' },
  { name: 'शिक्षा (Edu)', value: 5, fill: 'var(--color-chart-3)' },
  { name: 'वाहन (Auto)', value: 12, fill: 'var(--color-chart-4)' },
  { name: 'MSME', value: 25, fill: 'var(--color-chart-5)' },
  { name: 'कॉर्पोरेट (Corp)', value: 18, fill: 'hsl(230, 40%, 40%)' },
];

export const STATE_WISE_BRANCHES = [
  { state: 'उत्तर प्रदेश', count: '18,234', status: 'healthy' },
  { state: 'महाराष्ट्र', count: '15,678', status: 'healthy' },
  { state: 'कर्नाटक', count: '12,345', status: 'healthy' },
  { state: 'बिहार', count: '5,678', status: 'warning' },
  { state: 'पूर्वोत्तर', count: '1,234', status: 'critical' },
];

export const PRIORITY_SECTOR_DATA = [
  { sector: 'कृषि (Agriculture)', target: '18%', achievement: '16.5%', status: 'warning' },
  { sector: 'लघु उद्योग (MSME)', target: '20%', achievement: '22.3%', status: 'healthy' },
  { sector: 'शिक्षा (Education)', target: '5%', achievement: '4.2%', status: 'warning' },
  { sector: 'आवास (Housing)', target: '10%', achievement: '11.8%', status: 'healthy' },
  { sector: 'निर्यात ऋण (Export)', target: '12%', achievement: '10.1%', status: 'warning' },
];

export const BANK_GROUP_DATA = [
  { group: 'सार्वजनिक क्षेत्र', npa: '9.8%', growth: '8.2%' },
  { group: 'निजी क्षेत्र', npa: '4.5%', growth: '15.6%' },
  { group: 'ग्रामीण बैंक', npa: '7.2%', growth: '10.3%' },
  { group: 'सहकारी बैंक', npa: '11.5%', growth: '5.8%' },
];

export const GROWTH_INDICATORS = [
  { label: 'जमा में वृद्धि', value: '3.2%', trend: 'up' },
  { label: 'ऋण में वृद्धि', value: '2.8%', trend: 'up' },
  { label: 'NPA में कमी', value: '-0.3%', trend: 'down' },
  { label: 'नई शाखाएं', value: '+234', trend: 'up' },
  { label: 'नए खाते', value: '+45 लाख', trend: 'up' },
];

export const BRANCH_PERFORMANCE = {
  top: [
    { name: 'SBI दिल्ली', amount: '₹12,345 करोड़' },
    { name: 'HDFC मुंबई', amount: '₹10,234 करोड़' },
    { name: 'ICICI बैंगलोर', amount: '₹8,912 करोड़' },
    { name: 'PNB चंडीगढ़', amount: '₹7,456 करोड़' },
    { name: 'Axis चेन्नई', amount: '₹6,789 करोड़' },
  ],
  bottom: [
    { name: 'SBI लेह', amount: '₹12 करोड़' },
    { name: 'PNB कारगिल', amount: '₹8 करोड़' },
    { name: 'Canara पोर्टब्लेयर', amount: '₹7 करोड़' },
    { name: 'BOI दमण', amount: '₹6 करोड़' },
    { name: 'UBI निकोबार', amount: '₹4 करोड़' },
  ]
};

export const DIGITAL_TRANSACTIONS = [
  { type: 'UPI', volume: '850 Cr', value: '₹12.5L Cr' },
  { type: 'NEFT', volume: '45 Cr', value: '₹28.2L Cr' },
  { type: 'RTGS', volume: '2 Cr', value: '₹115.4L Cr' },
  { type: 'IMPS', volume: '120 Cr', value: '₹5.2L Cr' },
];

export const FRAUD_ALERTS = [
  { id: 1, bank: 'PNB', type: 'Phishing', amount: '₹12.5 Cr', status: 'Investigating' },
  { id: 2, bank: 'SBI', type: 'Card Fraud', amount: '₹2.1 Cr', status: 'Blocked' },
  { id: 3, bank: 'BOB', type: 'System Breach', amount: '₹45.0 Cr', status: 'Critical' },
];

export const VILLAGE_TRACKER = [
  { district: 'सोनभद्र', state: 'UP', villages: 12, status: 'No Branch' },
  { district: 'बस्तर', state: 'Chhattisgarh', villages: 45, status: 'Planning' },
  { district: 'नवादा', state: 'Bihar', villages: 8, status: 'Under Construction' },
];
