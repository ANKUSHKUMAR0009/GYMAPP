
export type RootStackParamList = {
  Welcome: undefined;
  UserLogin: undefined;
  UserRegistration: undefined;
  ForgotPassword: undefined;

  UserDashboard: undefined;
  // Membership
  Membership: undefined;
  CurrentMembership: undefined;
  MembershipHistory: undefined;

  Payment: {
    planId: string;
    planName: string;
    durationInMonths: number;
    amount: number;
  };

  // Payment History
  PaymentHistory: undefined;


  // Trainers and Reviews
  Trainers: undefined;
  Reviews: undefined;
  AddReview: undefined;

  // Announcements
  Announcements: undefined;
  AnnouncementDetails: {
    announcementId: string;
  };

  // Gym timings
  GymTimings: undefined;

  // Profile
  UserProfile: undefined;
  UploadProfileImage: undefined;
};
