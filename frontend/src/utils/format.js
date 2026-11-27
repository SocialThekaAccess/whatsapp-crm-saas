import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';
import localizedFormat from 'dayjs/plugin/localizedFormat';

dayjs.extend(relativeTime);
dayjs.extend(localizedFormat);

export const formatDate = (date, fmt = 'DD MMM YYYY') => dayjs(date).format(fmt);
export const formatDateTime = (date) => dayjs(date).format('DD MMM YYYY, h:mm A');
export const timeAgo = (date) => dayjs(date).fromNow();
export const formatCurrency = (amount, currency = 'INR') =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency, maximumFractionDigits: 0 }).format(amount);
export const formatNumber = (n) => new Intl.NumberFormat('en-IN').format(n);
export const formatPercent = (n, decimals = 1) => `${n.toFixed(decimals)}%`;
export const truncate = (str, len = 40) => str?.length > len ? `${str.slice(0, len)}…` : str;
export const initials = (name = '') =>
  name.split(' ').map((w) => w[0]).slice(0, 2).join('').toUpperCase();
