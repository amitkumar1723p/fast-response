export const formatBookingDate = (date) => {
  const d = new Date(date);
  return d.toDateString();
};

export const getStatusStyle = (status) => {
  switch (status) {
    case 'approved':
      return {
        label: 'In Progress',
        bg: 'bg-orange-100',
        text: 'text-orange-600',
        progress: '45%',
      };

    case 'completed':
      return {
        label: 'Completed',
        bg: 'bg-green-100',
        text: 'text-green-600',
        progress: '100%',
      };

    default:
      return {
        label: 'Open',
        bg: 'bg-blue-100',
        text: 'text-blue-600',
        progress: '10%',
      };
  }
};
