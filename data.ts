export interface School {
  id: string;
  name: string;
  address: string;
  phone: string;
  email: string;
}

export interface Class {
  id: string;
  name: string;
  grade: string;
  capacity: number;
  currentStudents: number;
  teacherId?: string;
  subjects: Subject[];
}

export interface Teacher {
  id: string;
  name: string;
  email: string;
  phone: string;
  subjects: string[];
  classes: string[];
  role: 'teacher' | 'head_teacher' | 'admin';
}

export interface Student {
  id: string;
  name: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  classId: string;
  guardianName: string;
  guardianPhone: string;
  address: string;
  studentId: string;
}

export interface Subject {
  id: string;
  name: string;
  code: string;
  credits: number;
  description: string;
}

export interface Assignment {
  id: string;
  title: string;
  description: string;
  classId: string;
  subjectId: string;
  dueDate: string;
  totalMarks: number;
  status: 'draft' | 'published' | 'closed';
}

export interface Attendance {
  id: string;
  studentId: string;
  classId: string;
  date: string;
  status: 'present' | 'absent' | 'late' | 'excused';
  notes?: string;
}

export interface Grade {
  id: string;
  studentId: string;
  assignmentId: string;
  subjectId: string;
  marks: number;
  totalMarks: number;
  feedback?: string;
  gradedDate: string;
}

export const subjects: Subject[] = [
  {
    id: 'math',
    name: 'الرياضيات',
    code: 'MATH',
    credits: 4,
    description: 'الرياضيات العامة'
  },
  {
    id: 'english',
    name: 'اللغة الإنجليزية',
    code: 'ENG',
    credits: 4,
    description: 'اللغة الإنجليزية والأدب'
  },
  {
    id: 'science',
    name: 'العلوم',
    code: 'SCI',
    credits: 3,
    description: 'العلوم العامة'
  },
  {
    id: 'history',
    name: 'التاريخ',
    code: 'HIST',
    credits: 3,
    description: 'تاريخ العالم'
  },
  {
    id: 'geography',
    name: 'الجغرافيا',
    code: 'GEO',
    credits: 2,
    description: 'الجغرافيا الفيزيائية والبشرية'
  },
  {
    id: 'art',
    name: 'الفنون',
    code: 'ART',
    credits: 2,
    description: 'الفنون البصرية والحرف'
  },
  {
    id: 'pe',
    name: 'التربية البدنية',
    code: 'PE',
    credits: 2,
    description: 'التربية البدنية والرياضة'
  }
];

export const classes: Class[] = [
  {
    id: 'grade-1-a',
    name: 'الصف الأول-أ',
    grade: '1',
    capacity: 25,
    currentStudents: 22,
    teacherId: 'teacher-1',
    subjects: subjects.slice(0, 4)
  },
  {
    id: 'grade-2-b',
    name: 'الصف الثاني-ب',
    grade: '2',
    capacity: 26,
    currentStudents: 24,
    teacherId: 'teacher-1',
    subjects: subjects.slice(0, 5)
  },
  {
    id: 'grade-3-a',
    name: 'الصف الثالث-أ',
    grade: '3',
    capacity: 28,
    currentStudents: 26,
    teacherId: 'teacher-2',
    subjects: subjects.slice(0, 6)
  }
];

export const teachers: Teacher[] = [
  {
    id: 'teacher-1',
    name: 'سارة جونسون',
    email: 'sarah.johnson@greenwood-elementary.edu',
    phone: '+1 (555) 111-2222',
    subjects: ['الرياضيات', 'العلوم', 'اللغة الإنجليزية'],
    classes: ['grade-1-a', 'grade-2-b'],
    role: 'teacher'
  },
  {
    id: 'teacher-2',
    name: 'مايكل تشن',
    email: 'michael.chen@greenwood-elementary.edu',
    phone: '+1 (555) 222-3333',
    subjects: ['التاريخ', 'الجغرافيا', 'اللغة الإنجليزية'],
    classes: ['grade-3-a'],
    role: 'head_teacher'
  }
];

export const students: Student[] = [
  {
    id: 'student-1',
    name: 'أليكس طومسون',
    email: 'alex.thompson@student.edu',
    phone: '',
    dateOfBirth: '2016-03-15',
    classId: 'grade-1-a',
    guardianName: 'جينيفر طومسون',
    guardianPhone: '+1 (555) 444-5556',
    address: '123 شارع إلم، سبرينغفيلد، إلينوي 62701',
    studentId: 'GWD001'
  },
  {
    id: 'student-2',
    name: 'مايا باتيل',
    email: '',
    phone: '',
    dateOfBirth: '2015-07-22',
    classId: 'grade-1-a',
    guardianName: 'راج باتيل',
    guardianPhone: '+1 (555) 555-6667',
    address: '456 شارع مابل، سبرينغفيلد، إلينوي 62702',
    studentId: 'GWD002'
  },
  {
    id: 'student-3',
    name: 'جيمس ويلسون',
    email: '',
    phone: '',
    dateOfBirth: '2014-11-08',
    classId: 'grade-2-b',
    guardianName: 'ليندا ويلسون',
    guardianPhone: '+1 (555) 666-7778',
    address: '789 طريق باين، سبرينغفيلد، إلينوي 62703',
    studentId: 'GWD003'
  }
];

export const assignments: Assignment[] = [
  {
    id: 'assign-1',
    title: 'ورقة عمل رياضيات 1',
    description: 'أكمل مسائل الجمع والطرح',
    classId: 'grade-1-a',
    subjectId: 'math',
    dueDate: '2025-08-15',
    totalMarks: 20,
    status: 'published'
  },
  {
    id: 'assign-2',
    title: 'فهم المقروء',
    description: 'اقرأ القصة وأجب عن الأسئلة',
    classId: 'grade-2-b',
    subjectId: 'english',
    dueDate: '2025-08-18',
    totalMarks: 25,
    status: 'published'
  }
];

// Current logged-in teacher (you can change this to simulate different teachers)
export const currentTeacher = teachers[0];
