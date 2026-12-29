/* Every fact on the page lives here. Edit this file to update the site. */

export const CONFIG = {
  // Where enquiries are POSTed (JSON). Empty: the form says nothing was sent.
  endpoint: '',
  // Shown in the enquiry section only when filled in, e.g. '+91 98XXXXXXXX'.
  phone: '',
  builderName: '',
  reraNumber: '',
};

export const RATES = {
  prelaunch: { id: 'prelaunch', label: 'Pre-launch', rate: 5490 },
  launch: { id: 'launch', label: 'Launch', rate: 5990 },
};

export const HOMES = [
  { id: '2bhk', name: '2 BHK', area: 1100 },
  { id: '2bhk-study', name: '2 BHK + study', area: 1260 },
  { id: '3bhk-2t', name: '3 BHK, 2 toilets', area: 1435 },
  { id: '3bhk-3t', name: '3 BHK, 3 toilets + dress', area: 1770 },
];

export const PLAN = [
  { id: 'rera', stage: 'On RERA registration', share: 25 },
  { id: 'ground', stage: 'On ground floor', share: 25 },
  { id: 'structure', stage: 'On structure', share: 25 },
  { id: 'flooring', stage: 'On start of flooring', share: 15 },
  { id: 'possession', stage: 'On offer of possession', share: 10 },
];

export const EOI = ['₹2 lakh', '₹5 lakh'];

export const ROUTES = [
  { id: 'highway', name: 'Delhi-Dehradun Highway', status: 'today', from: 'Delhi', to: 'Dehradun', note: 'Tronica City is on the highway, 0 km from Delhi.' },
  { id: 'epe', name: 'Eastern Peripheral Expressway', status: 'today', to: 'Expressway', note: 'Just 2 km away.' },
  { id: 'akshardham', name: 'Drive to Akshardham', status: 'today', from: 'Akshardham', note: 'About 15 minutes.' },
  { id: 'rrts', name: 'RRTS rail corridor', status: 'proposed', from: 'Shahdara', to: 'Baghpat / Baraut', note: 'Rapid rail through Tronica City.' },
  { id: 'uer', name: 'UER-II extension', status: 'proposed', from: 'Alipur', to: 'Noida FNG', note: 'Road link through Tronica City.' },
  { id: 'elevated', name: 'Elevated road', status: 'proposed', from: 'Signature Bridge', note: 'From Signature Bridge to Tronica City.' },
];

export const AMENITIES = ['Infinity pool', 'Clubhouse', 'Indoor games', 'Green parks', 'Kids’ play area'];

export const priceOf = (home, rate) => home.area * rate.rate;

export const inr = (n) => '₹' + Math.round(n).toLocaleString('en-IN');

export const lakh = (n) => (n / 1e5).toFixed(2);

export const short = (n) =>
  n >= 1e7
    ? '₹' + (n / 1e7).toFixed(2) + ' crore'
    : '₹' + (n / 1e5).toFixed(2) + ' lakh';
