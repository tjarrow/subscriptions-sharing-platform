import { Plan } from "@core/models/service.model";
import {SubscriptionSlot} from "@core/models/subscription-slot.model";

export interface Subscription {
  id: number;
  uuid: string; //check if needed
  username: string;
  password: string;
  isPublic: boolean;
  isCancelling: boolean;
  plan: Plan;
  slots: SubscriptionSlot[]
  slotsCount: number;
  freeSlotsCount: number;
  status: number;
  hasNewOffer: boolean;
  maxSlots: number
}
