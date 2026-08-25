export const seedClasses = [
  {
    id: 'cls-adv-java',
    name: 'Advanced Java',
    instructor: 'Tanushree Mishra',
    room: 'Cape 4 — Room 2B',
    capacity: 8,
    enrolled: 8,
    waitlist: [
      {
        id: 'wl-1001',
        name: 'Priya Nair',
        phone: '+919820012345',
        joinedAt: '2026-08-10T09:12:00.000Z',
        status: 'waiting',
      },
      {
        id: 'wl-1002',
        name: 'Vihaan Pandey',
        phone: '+914155550142',
        joinedAt: '2026-08-11T14:30:00.000Z',
        status: 'waiting',
      },
      {
        id: 'wl-1003',
        name: "Shina Sen",
        phone: '+913851234567',
        joinedAt: '2026-08-12T08:05:00.000Z',
        status: 'waiting',
      },
    ],
  },
  {
    id: 'cls-adv-react',
    name: 'Advanced React',
    instructor: 'Rina Jha',
    room: 'Cape 2 — Room 1A',
    capacity: 6,
    enrolled: 6,
    waitlist: [
      {
        id: 'wl-2001',
        name: 'Shriji Singh',
        phone: '+91312345678',
        joinedAt: '2026-08-09T11:00:00.000Z',
        status: 'waiting',
      },
    ],
  },
  {
    id: 'cls-adv-nodejs',
    name: 'Advanced Node.js',
    instructor: 'Mukesh Agrawal',
    room: 'Cape 1 — Room 3C',
    capacity: 20,
    enrolled: 14,
    waitlist: [],
  },
];
