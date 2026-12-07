import type { Account, Booking } from '../state/BookingStore';

export type MemberReward = 'snack' | 'merch';
export interface MembershipSnapshot {
  policy: 'demo-v1';
  memberEmail: string;
  discountPercent: number;
  discountAmount: number;
  reward: MemberReward;
  rewardQuantity: number;
}

// Proposed demo policy only. Production eligibility and totals must come from the server.
export const demoMembershipPolicy = { discountPercent: 10, rewardQuantity: 1 } as const;
export function membershipFor(booking: Booking, account: Account): MembershipSnapshot | undefined {
  if (!account.loggedIn || !account.email || !booking.memberBenefitsEnabled) return undefined;
  return {
    policy: 'demo-v1',
    memberEmail: account.email,
    discountPercent: demoMembershipPolicy.discountPercent,
    discountAmount:
      Math.round(booking.unitPrice * booking.quantity * demoMembershipPolicy.discountPercent) / 100,
    reward: booking.memberReward === 'merch' ? 'merch' : 'snack',
    rewardQuantity: demoMembershipPolicy.rewardQuantity,
  };
}
export function rewardLabel(reward: MemberReward) {
  return reward === 'merch' ? 'Merch item' : 'Snack';
}
