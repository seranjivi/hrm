export const getStatusColor = (status) => {
  const colorMap = {
    'OPEN': 'error',
    'UNDER REVIEW': 'warning',
    'PENDING APPROVAL': 'info',
    'APPROVED': 'success',
    'REJECTED': 'default',
    'CLOSED': 'secondary'
  };
  return colorMap[status] || 'default';
};

export const getStatusBackgroundColor = (status) => {
  const colorMap = {
    'OPEN': '#ffebee',
    'UNDER REVIEW': '#fff3e0',
    'PENDING APPROVAL': '#e3f2fd',
    'APPROVED': '#e8f5e8',
    'REJECTED': '#f5f5f5',
    'CLOSED': '#f3f4f6'
  };
  return colorMap[status] || '#f5f5f5';
};

export const getStatusTextColor = (status) => {
  const colorMap = {
    'OPEN': '#c62828',
    'UNDER REVIEW': '#f57c00',
    'PENDING APPROVAL': '#1976d2',
    'APPROVED': '#2e7d32',
    'REJECTED': '#616161',
    'CLOSED': '#424242'
  };
  return colorMap[status] || '#616161';
};

export const formatContractNumber = (contractNo) => {
  if (!contractNo) return '-';
  return contractNo.toUpperCase();
};

export const formatDate = (dateString) => {
  if (!dateString) return '-';
  const date = new Date(dateString);
  return date.toLocaleDateString('en-IN', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });
};

export const formatCurrency = (amount) => {
  if (!amount || amount === 0) return '-';
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0
  }).format(amount);
};
