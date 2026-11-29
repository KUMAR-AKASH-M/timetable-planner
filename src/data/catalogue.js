// Sample course catalogue for one semester.
// Times are 24h "HH:MM" strings. Days: Mon..Sat.
// A section = one fixed set of weekly slots for a course.

export const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

export const COURSES = [
  {
    id: 'cs201',
    code: 'CS201',
    title: 'Data Structures',
    credits: 4,
    color: '#2563eb',
    sections: [
      {
        id: 'cs201-a',
        label: 'Section A',
        instructor: 'Dr. A. Sharma',
        slots: [
          { day: 'Mon', start: '09:00', end: '10:00', type: 'Lecture', venue: 'LH-3' },
          { day: 'Wed', start: '09:00', end: '10:00', type: 'Lecture', venue: 'LH-3' },
          { day: 'Fri', start: '11:00', end: '13:00', type: 'Lab', venue: 'Lab-2' },
        ],
      },
      {
        id: 'cs201-b',
        label: 'Section B',
        instructor: 'Prof. R. Iyer',
        slots: [
          { day: 'Mon', start: '10:00', end: '11:00', type: 'Lecture', venue: 'LH-1' },
          { day: 'Thu', start: '09:00', end: '10:00', type: 'Lecture', venue: 'LH-1' },
          { day: 'Tue', start: '14:00', end: '16:00', type: 'Lab', venue: 'Lab-4' },
        ],
      },
      {
        id: 'cs201-c',
        label: 'Section C',
        instructor: 'Dr. M. Khan',
        slots: [
          { day: 'Tue', start: '09:00', end: '10:00', type: 'Lecture', venue: 'LH-5' },
          { day: 'Thu', start: '11:00', end: '12:00', type: 'Lecture', venue: 'LH-5' },
          { day: 'Wed', start: '14:00', end: '16:00', type: 'Lab', venue: 'Lab-2' },
        ],
      },
    ],
  },
  {
    id: 'cs202',
    code: 'CS202',
    title: 'Database Management Systems',
    credits: 4,
    color: '#0891b2',
    sections: [
      {
        id: 'cs202-a',
        label: 'Section A',
        instructor: 'Dr. S. Patel',
        slots: [
          { day: 'Mon', start: '09:00', end: '10:00', type: 'Lecture', venue: 'LH-2' },
          { day: 'Tue', start: '11:00', end: '12:00', type: 'Lecture', venue: 'LH-2' },
          { day: 'Thu', start: '14:00', end: '16:00', type: 'Lab', venue: 'Lab-1' },
        ],
      },
      {
        id: 'cs202-b',
        label: 'Section B',
        instructor: 'Prof. N. Rao',
        slots: [
          { day: 'Tue', start: '10:00', end: '11:00', type: 'Lecture', venue: 'LH-4' },
          { day: 'Wed', start: '11:00', end: '12:00', type: 'Lecture', venue: 'LH-4' },
          { day: 'Fri', start: '14:00', end: '16:00', type: 'Lab', venue: 'Lab-3' },
        ],
      },
      {
        id: 'cs202-c',
        label: 'Section C',
        instructor: 'Dr. K. Menon',
        slots: [
          { day: 'Mon', start: '12:00', end: '13:00', type: 'Lecture', venue: 'LH-6' },
          { day: 'Fri', start: '09:00', end: '10:00', type: 'Lecture', venue: 'LH-6' },
          { day: 'Wed', start: '15:00', end: '17:00', type: 'Lab', venue: 'Lab-1' },
        ],
      },
    ],
  },
  {
    id: 'cs203',
    code: 'CS203',
    title: 'Operating Systems',
    credits: 4,
    color: '#7c3aed',
    sections: [
      {
        id: 'cs203-a',
        label: 'Section A',
        instructor: 'Dr. P. Verma',
        slots: [
          { day: 'Mon', start: '11:00', end: '12:00', type: 'Lecture', venue: 'LH-1' },
          { day: 'Wed', start: '10:00', end: '11:00', type: 'Lecture', venue: 'LH-1' },
          { day: 'Fri', start: '10:00', end: '11:00', type: 'Tutorial', venue: 'TR-2' },
        ],
      },
      {
        id: 'cs203-b',
        label: 'Section B',
        instructor: 'Prof. L. Das',
        slots: [
          { day: 'Tue', start: '12:00', end: '13:00', type: 'Lecture', venue: 'LH-3' },
          { day: 'Thu', start: '10:00', end: '11:00', type: 'Lecture', venue: 'LH-3' },
          { day: 'Mon', start: '14:00', end: '15:00', type: 'Tutorial', venue: 'TR-1' },
        ],
      },
    ],
  },
  {
    id: 'cs204',
    code: 'CS204',
    title: 'Computer Networks',
    credits: 3,
    color: '#db2777',
    sections: [
      {
        id: 'cs204-a',
        label: 'Section A',
        instructor: 'Dr. V. Nair',
        slots: [
          { day: 'Tue', start: '09:00', end: '10:00', type: 'Lecture', venue: 'LH-2' },
          { day: 'Thu', start: '12:00', end: '13:00', type: 'Lecture', venue: 'LH-2' },
          { day: 'Sat', start: '09:00', end: '11:00', type: 'Lab', venue: 'Lab-5' },
        ],
      },
      {
        id: 'cs204-b',
        label: 'Section B',
        instructor: 'Prof. A. Bose',
        slots: [
          { day: 'Wed', start: '12:00', end: '13:00', type: 'Lecture', venue: 'LH-5' },
          { day: 'Fri', start: '12:00', end: '13:00', type: 'Lecture', venue: 'LH-5' },
          { day: 'Sat', start: '11:00', end: '13:00', type: 'Lab', venue: 'Lab-5' },
        ],
      },
    ],
  },
  {
    id: 'ma201',
    code: 'MA201',
    title: 'Discrete Mathematics',
    credits: 4,
    color: '#ca8a04',
    sections: [
      {
        id: 'ma201-a',
        label: 'Section A',
        instructor: 'Dr. R. Gupta',
        slots: [
          { day: 'Mon', start: '10:00', end: '11:00', type: 'Lecture', venue: 'LH-4' },
          { day: 'Wed', start: '11:00', end: '12:00', type: 'Lecture', venue: 'LH-4' },
          { day: 'Fri', start: '09:00', end: '10:00', type: 'Tutorial', venue: 'TR-3' },
        ],
      },
      {
        id: 'ma201-b',
        label: 'Section B',
        instructor: 'Prof. S. Jain',
        slots: [
          { day: 'Tue', start: '11:00', end: '12:00', type: 'Lecture', venue: 'LH-6' },
          { day: 'Thu', start: '09:00', end: '10:00', type: 'Lecture', venue: 'LH-6' },
          { day: 'Sat', start: '10:00', end: '11:00', type: 'Tutorial', venue: 'TR-2' },
        ],
      },
      {
        id: 'ma201-c',
        label: 'Section C',
        instructor: 'Dr. T. Ali',
        slots: [
          { day: 'Mon', start: '13:00', end: '14:00', type: 'Lecture', venue: 'LH-2' },
          { day: 'Thu', start: '13:00', end: '14:00', type: 'Lecture', venue: 'LH-2' },
          { day: 'Wed', start: '09:00', end: '10:00', type: 'Tutorial', venue: 'TR-1' },
        ],
      },
    ],
  },
  {
    id: 'ec201',
    code: 'EC201',
    title: 'Digital Electronics',
    credits: 3,
    color: '#059669',
    sections: [
      {
        id: 'ec201-a',
        label: 'Section A',
        instructor: 'Dr. H. Singh',
        slots: [
          { day: 'Mon', start: '12:00', end: '13:00', type: 'Lecture', venue: 'LH-5' },
          { day: 'Wed', start: '12:00', end: '13:00', type: 'Lecture', venue: 'LH-5' },
          { day: 'Thu', start: '15:00', end: '17:00', type: 'Lab', venue: 'Lab-6' },
        ],
      },
      {
        id: 'ec201-b',
        label: 'Section B',
        instructor: 'Prof. D. Roy',
        slots: [
          { day: 'Tue', start: '13:00', end: '14:00', type: 'Lecture', venue: 'LH-1' },
          { day: 'Fri', start: '13:00', end: '14:00', type: 'Lecture', venue: 'LH-1' },
          { day: 'Mon', start: '15:00', end: '17:00', type: 'Lab', venue: 'Lab-6' },
        ],
      },
    ],
  },
  {
    id: 'cs205',
    code: 'CS205',
    title: 'Web Technologies',
    credits: 3,
    color: '#ea580c',
    sections: [
      {
        id: 'cs205-a',
        label: 'Section A',
        instructor: 'Dr. J. Thomas',
        slots: [
          { day: 'Wed', start: '13:00', end: '14:00', type: 'Lecture', venue: 'LH-3' },
          { day: 'Fri', start: '15:00', end: '17:00', type: 'Lab', venue: 'Lab-7' },
        ],
      },
      {
        id: 'cs205-b',
        label: 'Section B',
        instructor: 'Prof. C. Pillai',
        slots: [
          { day: 'Thu', start: '11:00', end: '12:00', type: 'Lecture', venue: 'LH-4' },
          { day: 'Tue', start: '15:00', end: '17:00', type: 'Lab', venue: 'Lab-7' },
        ],
      },
    ],
  },
  {
    id: 'hu201',
    code: 'HU201',
    title: 'Professional Communication',
    credits: 2,
    color: '#0d9488',
    sections: [
      {
        id: 'hu201-a',
        label: 'Section A',
        instructor: 'Ms. F. D’Souza',
        slots: [
          { day: 'Mon', start: '15:00', end: '16:00', type: 'Lecture', venue: 'LH-6' },
          { day: 'Wed', start: '15:00', end: '16:00', type: 'Lecture', venue: 'LH-6' },
        ],
      },
      {
        id: 'hu201-b',
        label: 'Section B',
        instructor: 'Mr. G. Kapoor',
        slots: [
          { day: 'Tue', start: '16:00', end: '17:00', type: 'Lecture', venue: 'LH-2' },
          { day: 'Thu', start: '16:00', end: '17:00', type: 'Lecture', venue: 'LH-2' },
        ],
      },
    ],
  },
  {
    id: 'cs206',
    code: 'CS206',
    title: 'Design & Analysis of Algorithms',
    credits: 4,
    color: '#4f46e5',
    sections: [
      {
        id: 'cs206-a',
        label: 'Section A',
        instructor: 'Dr. B. Chandra',
        slots: [
          { day: 'Tue', start: '10:00', end: '11:00', type: 'Lecture', venue: 'LH-1' },
          { day: 'Thu', start: '12:00', end: '13:00', type: 'Lecture', venue: 'LH-1' },
          { day: 'Fri', start: '11:00', end: '12:00', type: 'Tutorial', venue: 'TR-1' },
        ],
      },
      {
        id: 'cs206-b',
        label: 'Section B',
        instructor: 'Prof. E. Mathew',
        slots: [
          { day: 'Mon', start: '11:00', end: '12:00', type: 'Lecture', venue: 'LH-2' },
          { day: 'Wed', start: '10:00', end: '11:00', type: 'Lecture', venue: 'LH-2' },
          { day: 'Sat', start: '12:00', end: '13:00', type: 'Tutorial', venue: 'TR-3' },
        ],
      },
    ],
  },
  {
    id: 'ma202',
    code: 'MA202',
    title: 'Probability & Statistics',
    credits: 3,
    color: '#be185d',
    sections: [
      {
        id: 'ma202-a',
        label: 'Section A',
        instructor: 'Dr. O. Fernandes',
        slots: [
          { day: 'Wed', start: '09:00', end: '10:00', type: 'Lecture', venue: 'LH-6' },
          { day: 'Fri', start: '10:00', end: '11:00', type: 'Lecture', venue: 'LH-6' },
        ],
      },
      {
        id: 'ma202-b',
        label: 'Section B',
        instructor: 'Prof. U. Bhatt',
        slots: [
          { day: 'Mon', start: '09:00', end: '10:00', type: 'Lecture', venue: 'LH-3' },
          { day: 'Thu', start: '10:00', end: '11:00', type: 'Lecture', venue: 'LH-3' },
        ],
      },
    ],
  },
]

export const GRID_START = 8 * 60 // 08:00
export const GRID_END = 18 * 60 // 18:00
