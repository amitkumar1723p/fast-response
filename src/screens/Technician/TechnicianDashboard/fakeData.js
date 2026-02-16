export const dashboardData = {
  stats: {
    totalOrders: 122233,
    active: 12233,
    completed: 2223,
    canceled: 3333,
  },
  progress: {
    completed: 2,
    total: 4,
    percent: 50,
  },
  orders: [
    {
      id: "1",
      service: "Plumbing",
      dueTime: "Today - 9:00 AM",
      address:
        "Kartavya Path, Chanakya Puri Tehsil, New Delhi, Delhi, 110004",
      assignedBy: "Digidu",
      status: "inprogress",
      phone: "9876543210" // 👈 ADD THIS
    },
    {
      id: "2",
      service: "Electrical",
      dueTime: "Today - 11:00 AM",
      address:
        "Sector 18, Noida, Uttar Pradesh",
      assignedBy: "Admin",
      status: "inprogress",
      phone: "9998887776"
    },
    {
      id: "3",
      service: "AC Repair",
      dueTime: "Tomorrow - 2:00 PM",
      address:
        "Dwarka Sector 7, Delhi",
      assignedBy: "Digidu",
      status: "pending",
      phone: "8887776665"
    },
    {
      id: "4",
      service: "Carpentry",
      dueTime: "Today - 4:00 PM",
      address:
        "Rohini Sector 15, Delhi",
      assignedBy: "Admin",
      status: "completed",
      phone: "7776665554"
    }
  ],
};
