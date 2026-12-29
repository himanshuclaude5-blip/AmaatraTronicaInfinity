/* Every fact on the page lives here. Edit this file to update the site. */

export const CONFIG = {
  // Where enquiries are POSTed (JSON). Empty: the form says nothing was sent.
  endpoint: '',
  // e.g. '+91 98XXXXXXXX'. Empty: a placeholder number shows and opens the form.
  phone: '+91 93184 04514',
  // Digits only with country code, e.g. '9198XXXXXXXX'.
  whatsapp: '919318404514',
  // Link to the brochure PDF. Empty: the Brochure buttons open the form.
  brochureUrl: '',
  email: '',
  officeAddress: '',
  companyName: 'Amaatra Group',
  builderName: 'Amaatra Group',
  projectRera: '',
  agentRera: '',
};

export const RATES = {
  prelaunch: { id: 'prelaunch', label: 'Pre-launch', rate: 5490 },
  launch: { id: 'launch', label: 'Launch', rate: 5990 },
};

export const HOMES = [
  { id: '2bhk', name: '2 BHK', detail: 'Two bedrooms', area: 1100 },
  { id: '2bhk-study', name: '2 BHK + Study', detail: 'Two bedrooms and a study', area: 1260 },
  { id: '3bhk-2t', name: '3 BHK', detail: 'Three bedrooms, two toilets', area: 1435 },
  { id: '3bhk-3t', name: '3 BHK + Dress', detail: 'Three bedrooms, three toilets, dressing room', area: 1770 },
];

export const PLAN = [
  { id: 'rera', stage: 'On RERA', detail: 'On RERA registration', share: 25 },
  { id: 'ground', stage: 'Ground floor', detail: 'On ground floor', share: 25 },
  { id: 'structure', stage: 'Structure', detail: 'On structure', share: 25 },
  { id: 'flooring', stage: 'Flooring', detail: 'On start of flooring', share: 15 },
  { id: 'possession', stage: 'Possession', detail: 'On offer of possession', share: 10 },
];

export const EOI = ['₹2 lakh', '₹5 lakh'];

export const DISTANCES = [
  { place: 'Delhi border', value: '0 km' },
  { place: 'Eastern Peripheral Expressway', value: '2 km' },
  { place: 'Akshardham', value: 'about 15 min drive' },
  { place: 'Delhi-Dehradun Highway', value: 'on the highway' },
];

export const FUTURE = [
  'RRTS rail corridor: Shahdara to Tronica City to Baghpat/Baraut',
  'UER-II extension: Alipur to Tronica City to Noida FNG',
  'Elevated road from Signature Bridge to Tronica City',
];

export const priceOf = (home, rate) => home.area * rate.rate;

export const inr = (n) => '₹' + Math.round(n).toLocaleString('en-IN');

export const lakh = (n) => (n / 1e5).toFixed(2);

export const short = (n) =>
  n >= 1e7 ? '₹' + (n / 1e7).toFixed(2) + ' Cr' : '₹' + (n / 1e5).toFixed(2) + ' L';

export const faqs = () => [
  {
    q: 'What is the starting price?',
    a: `The 2 BHK of 1,100 sq. ft. starts at ${inr(priceOf(HOMES[0], RATES.prelaunch))} at the pre-launch rate of ${inr(RATES.prelaunch.rate)} a sq. ft. Ask for the cost sheet to see taxes and other charges.`,
  },
  {
    q: 'How much is the EOI, and is it refundable?',
    a: `The expression of interest is ${EOI.join(' or ')}. Refund terms have not been published, so get them in writing before you pay.`,
  },
  {
    q: 'Where is Tronica Infinity?',
    a: 'In Tronica City, on the Delhi-Dehradun Highway at the Delhi border, 2 km from the Eastern Peripheral Expressway and about 15 minutes’ drive from Akshardham.',
  },
  {
    q: 'What is the payment plan?',
    a: `${PLAN.map((p) => `${p.share}% on${p.detail.slice(2)}`).join(', ')}.`,
  },
  {
    q: 'What is the RERA status and possession date?',
    a: CONFIG.projectRera
      ? `The project is registered as ${CONFIG.projectRera}. Check the possession date on the UP RERA website.`
      : 'The RERA number and possession date have not been published yet. Check both on the UP RERA website before you pay any money.',
  },
  {
    q: 'Are home loans available?',
    a: 'Bank tie-ups for this project have not been announced. Ask the sales team which lenders have approved it.',
  },
];
