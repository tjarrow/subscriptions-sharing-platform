import { SubscriptionBuyer } from "@core/models/subscription-buyer.model";

export interface SubscriptionSlot {
  id: number;
  offerId: number;
  buyerId: number;
  prevStatus: number;
  status: number;
  buyer: SubscriptionBuyer
}
