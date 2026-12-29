/* One entry per page. `file` is what the build writes into dist/ and what the links point to. */
export const PAGES = [
  {
    id: 'home',
    file: 'index.html',
    label: 'Home',
    title: 'Tronica Infinity by Amaatra Group: 2 and 3 BHK homes in Tronica City',
    description: 'Tronica Infinity by Amaatra Group: 2 and 3 BHK apartments in Tronica City on the Delhi-Dehradun Highway.',
  },
  {
    id: 'overview',
    file: 'overview.html',
    label: 'Overview',
    title: 'Overview | Tronica Infinity by Amaatra Group',
    description: 'A government-planned township at the Delhi border, with 70% open green area and Mivan construction.',
  },
  {
    id: 'prices',
    file: 'price-and-plans.html',
    label: 'Price & plans',
    title: 'Price and plans | Tronica Infinity by Amaatra Group',
    description: '2 and 3 BHK layouts from 1,100 to 1,770 sq. ft. Pre-launch rate ₹5,490 a sq. ft., launch rate ₹5,990.',
  },
  {
    id: 'payment',
    file: 'payment-plan.html',
    label: 'Payment plan',
    title: 'Payment plan | Tronica Infinity by Amaatra Group',
    description: 'A construction-linked payment plan in five stages, with the amount due at each stage for every layout.',
  },
  {
    id: 'amenities',
    file: 'amenities.html',
    label: 'Amenities',
    title: 'Amenities | Tronica Infinity by Amaatra Group',
    description: 'Infinity pool, clubhouse, indoor games, green parks and a children’s play area.',
  },
  {
    id: 'location',
    file: 'location.html',
    label: 'Location',
    title: 'Location | Tronica Infinity by Amaatra Group',
    description: 'On the Delhi-Dehradun Highway at the Delhi border, 2 km from the Eastern Peripheral Expressway.',
  },
];

export const pageById = (id) => PAGES.find((p) => p.id === id) ?? PAGES[0];
