export interface SubscriptionBuyer {
  id: number;
  email: string;
  firstName?: string;
  lastName?: string;
  logoUrl?: string;
  logo: { id: number };
}
