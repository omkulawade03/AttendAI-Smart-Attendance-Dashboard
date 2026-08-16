export const formatPercentage = (value) => {
  if (typeof value !== 'number') return '0.0%';
  return `${value.toFixed(1)}%`;
};

export const formatDate = (dateString) => {
  try {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
  } catch {
    return dateString;
  }
};

export const getRiskBadgeStyles = (riskLevel) => {
  switch ((riskLevel || '').toUpperCase()) {
    case 'LOW':
      return 'bg-success/10 text-success border-success/20';
    case 'MEDIUM':
      return 'bg-warning/10 text-warning border-warning/20';
    case 'HIGH':
      return 'bg-danger/10 text-danger border-danger/20';
    default:
      return 'bg-slate-500/10 text-slate-400 border-slate-500/20';
  }
};

export const getStatusBadgeStyles = (status) => {
  switch ((status || '').toLowerCase()) {
    case 'present':
      return 'bg-success/10 text-success border-success/30';
    case 'absent':
      return 'bg-danger/10 text-danger border-danger/30';
    case 'late':
      return 'bg-warning/10 text-warning border-warning/30';
    default:
      return 'bg-slate-500/10 text-slate-400 border-slate-500/30';
  }
};