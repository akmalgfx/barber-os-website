// Sample clients for the client-management demos. Names and details are made up.
export type Note = { cat: string; text: string; when: string };
export type Item = {
  id: number;
  kind: 'appt' | 'buy';
  title: string;
  stamp: string;
  sub: string;
  month: string;
  state: 'upcoming' | 'done' | 'cancelled';
  detail: string;
  rebooked?: boolean;
};
export type Client = { id: string; name: string; joined: string; hue: number; notes: Note[]; items: Item[] };

export const categories = ['Favorite Cut', 'Preference', 'Special Request', 'Product Recommendation'];

export const clients: Client[] = [
  {
    id: 'jb', name: 'James B.', joined: '17 January 2023', hue: 210,
    notes: [
      { cat: 'Favorite Cut', text: 'Mid skin fade, number 2 on top, keep the length at the front.', when: '12 Mar 2025' },
      { cat: 'Product Recommendation', text: 'Matte clay, a small amount on dry hair.', when: '2 Apr 2025' },
    ],
    items: [
      { id: 12348, kind: 'appt', title: 'Appointment #12348', stamp: '5/20/2025 9:15 AM', sub: 'Created for 28 May 2025, 10:00 AM', month: 'Upcoming', state: 'upcoming', detail: 'Skin Fade, Beard Trim · $60.00' },
      { id: 12345, kind: 'appt', title: 'Appointment #12345', stamp: '5/14/2025 8:00 AM', sub: 'Status changed to cancelled', month: 'May', state: 'cancelled', detail: 'Skin Fade · $40.00' },
      { id: 12331, kind: 'appt', title: 'Appointment #12331', stamp: '5/6/2025 4:30 PM', sub: 'Completed on 8 May 2025, 10:00 AM', month: 'May', state: 'done', detail: 'Skin Fade, Beard Trim · $60.00' },
      { id: 4410, kind: 'buy', title: 'Purchase #4410', stamp: '5/8/2025 10:42 AM', sub: 'Matte Clay · $24.00', month: 'May', state: 'done', detail: '1 × Matte Clay · $24.00' },
      { id: 12290, kind: 'appt', title: 'Appointment #12290', stamp: '4/2/2025 3:10 PM', sub: 'Completed on 2 Apr 2025, 4:00 PM', month: 'April', state: 'done', detail: 'Skin Fade · $40.00' },
    ],
  },
  {
    id: 'oh', name: 'Omar Haddad', joined: '3 March 2022', hue: 30,
    notes: [
      { cat: 'Preference', text: 'Likes a quiet chair, no small talk before 10 AM.', when: '9 Feb 2025' },
      { cat: 'Special Request', text: 'Allergic to the scented aftershave, use the plain balm.', when: '9 Feb 2025' },
    ],
    items: [
      { id: 12351, kind: 'appt', title: 'Appointment #12351', stamp: '5/21/2025 12:05 PM', sub: 'Created for 30 May 2025, 9:30 AM', month: 'Upcoming', state: 'upcoming', detail: 'Classic Cut · $35.00' },
      { id: 12320, kind: 'appt', title: 'Appointment #12320', stamp: '5/2/2025 11:00 AM', sub: 'Completed on 3 May 2025, 9:30 AM', month: 'May', state: 'done', detail: 'Classic Cut, Hot Towel Shave · $55.00' },
      { id: 4388, kind: 'buy', title: 'Purchase #4388', stamp: '5/3/2025 10:20 AM', sub: 'Beard Oil · $18.00', month: 'May', state: 'done', detail: '1 × Beard Oil · $18.00' },
      { id: 12244, kind: 'appt', title: 'Appointment #12244', stamp: '4/9/2025 2:00 PM', sub: 'Status changed to cancelled', month: 'April', state: 'cancelled', detail: 'Classic Cut · $35.00' },
    ],
  },
  {
    id: 'pr', name: 'Priya Raman', joined: '21 September 2024', hue: 330,
    notes: [
      { cat: 'Favorite Cut', text: 'Textured crop, longer on top and tapered at the sides.', when: '14 Oct 2024' },
    ],
    items: [
      { id: 12349, kind: 'appt', title: 'Appointment #12349', stamp: '5/19/2025 6:45 PM', sub: 'Created for 2 Jun 2025, 5:30 PM', month: 'Upcoming', state: 'upcoming', detail: 'Textured Crop · $45.00' },
      { id: 12301, kind: 'appt', title: 'Appointment #12301', stamp: '4/22/2025 1:15 PM', sub: 'Completed on 25 Apr 2025, 5:30 PM', month: 'April', state: 'done', detail: 'Textured Crop · $45.00' },
      { id: 4301, kind: 'buy', title: 'Purchase #4301', stamp: '4/25/2025 6:20 PM', sub: 'Sea Salt Spray · $19.00', month: 'April', state: 'done', detail: '1 × Sea Salt Spray · $19.00' },
    ],
  },
  {
    id: 'lm', name: 'Leo Martin', joined: '8 June 2021', hue: 150,
    notes: [
      { cat: 'Preference', text: 'Books every three weeks, usually the first slot after work.', when: '1 Dec 2024' },
      { cat: 'Product Recommendation', text: 'Try the lightweight pomade next time he runs out.', when: '15 Jan 2025' },
    ],
    items: [
      { id: 12352, kind: 'appt', title: 'Appointment #12352', stamp: '5/22/2025 8:40 AM', sub: 'Created for 29 May 2025, 5:45 PM', month: 'Upcoming', state: 'upcoming', detail: 'Skin Fade · $40.00' },
      { id: 12310, kind: 'appt', title: 'Appointment #12310', stamp: '5/1/2025 7:30 PM', sub: 'Completed on 8 May 2025, 5:45 PM', month: 'May', state: 'done', detail: 'Skin Fade · $40.00' },
      { id: 12266, kind: 'appt', title: 'Appointment #12266', stamp: '4/10/2025 5:55 PM', sub: 'Completed on 17 Apr 2025, 5:45 PM', month: 'April', state: 'done', detail: 'Skin Fade · $40.00' },
      { id: 12199, kind: 'appt', title: 'Appointment #12199', stamp: '3/20/2025 9:00 AM', sub: 'Status changed to cancelled', month: 'March', state: 'cancelled', detail: 'Skin Fade · $40.00' },
    ],
  },
];
