export const formatBookingDate = (date) => {
  const d = new Date(date);
  return d.toDateString();
};

// export const getStatusStyle = (status) => {
//   switch (status) {
//     case 'approved':
//       return {
//         label: 'Approved',
//         bg: 'bg-orange-100',
//         text: 'text-orange-600',
//         progress: '45%',
//       };

//     case 'completed':
//       return {
//         label: 'Completed',
//         bg: 'bg-green-100',
//         text: 'text-green-600',
//         progress: '100%',
//       };
//     case 'in progress':
//       return {
//         label: 'In Progress',
//         bg: 'bg-blue-100',
//         text: 'text-blue-600',
//         progress: '10%',
//       };
//     case 'open':
//       return {
//         label: 'Open',
//         bg: 'bg-blue-100',
//         text: 'text-blue-600',
//         progress: '10%',
//       };
//     default:
//       return {
//         label: 'open',
//         bg: 'bg-blue-100',
//         text: 'text-blue-600',
//         progress: '10%',
//       };
//   }
// };

export const getStatusStyle = (status) => {
  switch (status) {

    // 🔵 OPEN & APPROVED (same meaning + same UI)
    case 'open':
    case 'approved':
      return {
        label: status === 'approved' ? 'Approved' : 'Open',
        bg: 'bg-blue-100',
        text: 'text-blue-600',
        progress: '10%',
      };

    // // 🟡 TAKEN
    // case 'taken':
    //   return {
    //     label: 'Taken',
    //     bg: 'bg-yellow-100',
    //     text: 'text-yellow-700',
    //     progress: '25%',
    //   };

    // 🟣 CONFIRM
    case 'confirm':
      return {
        label: 'Confirmed',
        bg: 'bg-purple-100',
        text: 'text-purple-600',
        progress: '35%',
      };

    // 🟠 DISPATCH
    case 'dispatch':
      return {
        label: 'Dispatched',
        bg: 'bg-orange-100',
        text: 'text-orange-600',
        progress: '45%',
      };

    // 🔵 IN PROGRESS
    case 'inprogress':
      return {
        label: 'In Progress',
        bg: 'bg-yellow-100',
        text: 'text-yellow-700',
        progress: '70%',
      };

    // 🟢 COMPLETED (SUCCESS)
    case 'completed':
      return {
        label: 'Completed',
        bg: 'bg-green-100',
        text: 'text-green-600',
        progress: '100%',
      };
    case 'cancelled':
      return {
        label: 'Cancelled',
        bg: 'bg-red-100',
        text: 'text-red-600',
        progress: '0%',
      };


    // 🧯 FALLBACK
    default:
      return {
        label: status,
        bg: 'bg-blue-100',
        text: 'text-blue-600',
        progress: '10%',
      };
  }
};

