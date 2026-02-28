import { Database } from "./drizzle"
import { BillingTable } from "./schema/billing.sql"
import { eq, sql } from "drizzle-orm"
import { Actor } from "./actor"
import { centsToMicroCents } from "./util/price"

export namespace Billing {
  export const RELOAD_AMOUNT = 20000000
  export const RELOAD_AMOUNT_MIN = 1000000
  export const RELOAD_TRIGGER = 5000000
  export const RELOAD_TRIGGER_MIN = 1000000

  export async function get() {
    const workspaceID = Actor.workspace()
    const billing = await Database.use((tx) =>
      tx
        .select()
        .from(BillingTable)
        .where(eq(BillingTable.workspaceID, workspaceID))
        .then((rows) => rows[0]),
    )
    return {
      customerID: billing?.customerID ?? null,
      paymentMethodID: billing?.paymentMethodID ?? null,
      paymentMethodType: billing?.paymentMethodType ?? null,
      paymentMethodLast4: billing?.paymentMethodLast4 ?? null,
      balance: billing?.balance ?? 0,
      reload: billing?.reload ?? null,
      reloadAmount: null,
      reloadTrigger: null,
      monthlyLimit: billing?.monthlyLimit ?? null,
      monthlyUsage: billing?.monthlyUsage ?? null,
      timeMonthlyUsageUpdated: billing?.timeMonthlyUsageUpdated ?? null,
      reloadError: null,
      timeReloadError: null,
      subscription: null,
      subscriptionID: null,
      subscriptionPlan: null,
      timeSubscriptionBooked: null,
      timeSubscriptionSelected: null,
      lite: null,
      liteSubscriptionID: null,
    }
  }

  export type UsageRow = {
    model: string
    provider: string
    inputTokens: number
    outputTokens: number
    reasoningTokens: number | null
    cacheReadTokens: number | null
    cacheWrite5mTokens: number | null
    cacheWrite1hTokens: number | null
    cost: number
    keyID: string | null
    sessionID: string | null
    timeCreated: Date
    enrichment: { plan: "sub" | "byok" | "lite" } | null
  }

  export async function usages(
    page: number = 0,
    pageSize: number = 50,
  ): Promise<{ usages: UsageRow[]; total: number }> {
    return { usages: [], total: 0 }
  }

  export async function generateCheckoutUrl({
    amount,
    successUrl,
    cancelUrl,
  }: {
    amount: number
    successUrl: string
    cancelUrl: string
  }) {
    throw new Error("Billing checkout not available")
  }

  export async function grantCredit(workspaceID: string, amountInDollars: number) {
    const microCents = centsToMicroCents(Math.round(amountInDollars * 100))
    await Database.use((tx) =>
      tx
        .update(BillingTable)
        .set({ balance: sql`${BillingTable.balance} + ${microCents}` })
        .where(eq(BillingTable.workspaceID, workspaceID)),
    )
  }
}
