export type QuestionType = 'text' | 'dropdown' | 'date' | 'file';

export interface Question {
  id: string;
  label: string;
  type: QuestionType;
  options?: string[]; // For dropdown type
  required?: boolean;
}

export interface Session {
  id: string;
  title: string;
  description: string;
  questions: Question[];
  duration?: string;
  price?: string;
}

export interface Mentor {
  id: string;
  name: string;
  profileImage: string;
  bio: string;
  sessions: Session[];
  expertise?: string[];
  rating?: number;
}

export interface FormResponse {
  questionId: string;
  answer: string | null;
  file?: {
    uri: string;
    name: string;
    type: string;
  };
}

export interface BookingData {
  sessionId: string;
  responses: FormResponse[];
  timestamp: string;
}

export interface BookedSession {
  id: string;
  mentorName: string;
  mentorImage: string;
  sessionTitle: string;
  sessionDate: string;
  duration: string;
  price: string;
  status: 'confirmed' | 'completed' | 'cancelled';
  bookingDate: string;
}

export type RootStackParamList = {
  MentorList: undefined;
  Profile: { mentorId: string };
  BookingForm: { session: Session; mentor: Mentor };
  Confirmation: { bookingData: BookingData; session: Session; mentor: Mentor };
  BookedSessions: undefined;
  SessionDetails: { sessionId: string; sessionData: BookedSession };
  EditBooking: { sessionId: string; sessionData: BookedSession; bookingData: BookingData };
};
