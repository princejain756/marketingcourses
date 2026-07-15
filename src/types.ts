export interface Registration {
  id: string;
  name: string;
  email: string;
  whatsapp: string;
  city: string;
  courseName: string;
  amount: number;
  paymentStatus: 'Confirmed' | 'Pending';
  registrationDate: string;
  emailStatus: 'Sent' | 'Failed' | 'Pending';
  whatsappJoined: boolean;
  paymentReference: string;
}

export interface DashboardMetrics {
  totalRegistrations: number;
  totalRevenue: number;
  successfulPayments: number;
  pendingPayments: number;
  whatsappClicks: number;
  emailDeliveryRate: number; // percentage
}
