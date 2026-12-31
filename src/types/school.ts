export type NoticeCategory = 'Academic' | 'Events' | 'Holidays' | 'Exams';

export interface Notice {
  id: string;
  title: string;
  titleBn?: string;
  category: NoticeCategory;
  date: string; // YYYY-MM-DD
  summary: string;
  summaryBn?: string;
  body: string;
  bodyBn?: string;
  urgent: boolean;
  attachmentName?: string;
}

export interface Activity {
  id: string;
  title: string;
  titleBn?: string;
  category: 'Science' | 'Cultural' | 'Sports' | 'Clubs';
  date: string; // YYYY-MM-DD
  location: string;
  imageUrl: string;
  summary: string;
  summaryBn?: string;
  details: string;
  detailsBn?: string;
  coordinator: string;
}

export interface BlogPost {
  id: string;
  title: string;
  titleBn?: string;
  category: 'Education Tips' | 'Student Achievements' | 'Teacher Insights' | 'Campus Life';
  author: string;
  authorRole: string;
  date: string; // YYYY-MM-DD
  readTime: string;
  imageUrl: string;
  excerpt: string;
  excerptBn?: string;
  content: string[];
  contentBn?: string[];
}

export type GalleryCategory = 'Campus' | 'Sports' | 'Classroom' | 'Cultural Events';

export interface GalleryItem {
  id: string;
  title: string;
  titleBn?: string;
  category: GalleryCategory;
  date: string;
  imageUrl: string;
  caption: string;
  featured?: boolean;
}

export interface VideoItem {
  id: string;
  title: string;
  titleBn?: string;
  category: GalleryCategory;
  date: string;
  youtubeId: string;
  duration?: string;
  caption: string;
}

export type TeacherWing = 'Leadership' | 'Primary' | 'Secondary';

export interface Teacher {
  id: string;
  name: string;
  designation: string;
  wing: TeacherWing;
  subject: string;
  qualification: string;
  experience: string;
  email: string;
  imageUrl?: string;
  initials: string;
}

export interface CommitteeMember {
  id: string;
  name: string;
  nameBn?: string;
  role: string;
  roleBn?: string;
  affiliation: string;
  term: string;
  initials: string;
}

export type InquiryStatus = 'New' | 'Reviewed' | 'Contacted' | 'Enrolled';

export interface AdmissionInquiry {
  id: string;
  referenceCode: string;
  studentName: string;
  dateOfBirth: string;
  desiredClass: string;
  stream?: string;
  guardianName: string;
  phone: string;
  email: string;
  previousSchool: string;
  message: string;
  submittedAt: string; // ISO date
  status: InquiryStatus;
}

export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  role: string;
  relation: string;
}

export interface Achievement {
  id: string;
  year: string;
  title: string;
  recipient: string;
  organization: string;
}

export type RoutineType = 'Class Routine' | 'Exam Routine' | 'Academic Calendar';

export interface RoutineItem {
  id: string;
  type: RoutineType;
  title: string;
  titleBn?: string;
  className: string;
  dayOrDate: string;
  timeSlot: string;
  subjectOrEvent: string;
  roomOrNote?: string;
}

export interface FeeRow {
  id: string;
  className: string;
  wing: 'Primary' | 'Secondary';
  admissionFee: number;
  monthlyTuition: number;
  annualSessionFee: number;
  examFee: number;
  notes?: string;
}

export interface SubjectGrade {
  subject: string;
  marks: number;
  grade: string;
  point: number;
}

export type ResultStatus = 'Passed' | 'Promoted' | 'Referred';

export interface ResultRecord {
  id: string;
  roll: string;
  studentName: string;
  className: string;
  stream?: string;
  examName: string;
  year: string;
  gpa: number;
  grade: string;
  meritPosition?: string;
  status: ResultStatus;
  subjects: SubjectGrade[];
}

export interface FacilityItem {
  id: string;
  title: string;
  titleBn?: string;
  category: string;
  description: string;
  descriptionBn?: string;
  capacityOrHours: string;
  iconKey: string;
}

export interface BusRoute {
  id: string;
  routeName: string;
  busNumber: string;
  stops: string;
  morningDeparture: string;
  afternoonReturn: string;
  monthlyFee: number;
  driverContact: string;
}

export interface SchoolInfo {
  name: string;
  nameBn?: string;
  shortName: string;
  tagline: string;
  taglineBn?: string;
  eiin: string;
  established: string;
  principalName: string;
  principalTitle: string;
  principalQualification: string;
  principalMessage: string;
  principalMessageBn?: string;
  principalImage: string;
  address: string;
  addressBn?: string;
  phone: string;
  admissionsPhone: string;
  whatsappPhone?: string;
  email: string;
  officeHours: string;
  officeHoursBn?: string;
  admissionStatus: 'Open' | 'Waitlist' | 'Closed';
  admissionSession: string;
  customTickerNote: string;
  customTickerNoteBn?: string;
}

export type ReunionRsvpStatus = 'Confirmed' | 'Pending' | 'Cancelled';

export interface ReunionRsvp {
  id: string;
  ticketCode: string;
  fullName: string;
  batchYear: string;
  profession: string;
  city: string;
  phone: string;
  email: string;
  guests: number;
  tshirtSize: 'S' | 'M' | 'L' | 'XL' | 'XXL';
  message: string;
  registeredAt: string;
  status: ReunionRsvpStatus;
}

export interface SchoolStoreData {
  info: SchoolInfo;
  notices: Notice[];
  activities: Activity[];
  blogs: BlogPost[];
  gallery: GalleryItem[];
  videos: VideoItem[];
  teachers: Teacher[];
  committee: CommitteeMember[];
  inquiries: AdmissionInquiry[];
  reunionRsvps: ReunionRsvp[];
  testimonials: Testimonial[];
  achievements: Achievement[];
  routines: RoutineItem[];
  fees: FeeRow[];
  results: ResultRecord[];
  facilities: FacilityItem[];
  busRoutes: BusRoute[];
}

export interface ToastMessage {
  id: string;
  message: string;
  type: 'success' | 'info' | 'error';
}
