import qs from 'node:querystring';

const verticals = [
  'Agriculture',
  'Arts & Entertainment',
  'Business Services',
  'Consumer Goods',
  'Education',
  'Energy & Renewables',
  'Financial Services',
  'Food & Hospitality',
  'Industrials',
  'Healthcare',
  'Media',
  'Real Estate',
  'Technology',
  'Telecom Services',
  'Transportation',
];

const activities = [
  'Construction',
  'Distribution/Wholesale',
  'Information/Software',
  'Maintenance/Repair',
  'Manufacturing',
  'Raw Materials',
  'Rental & Leasing',
  'Retail',
  'Services',
];

const categoryQueryString = {
  source_type: 'intent',
  source_id: '3bac36772c82735f1736b355d939d6da',
  verticals: '[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15]',
  activities: '[1, 2, 3, 4, 5, 6, 7, 8, 9]',
};
const api = {
  login: 'https://api.axial.net/account/auth/login',
  category:
    'https://api.axial.net/deal-management/taxonomy?' +
    qs.stringify(categoryQueryString),
};

export { api, verticals, activities };
