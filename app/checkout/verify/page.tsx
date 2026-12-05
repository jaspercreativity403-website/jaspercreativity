import Link from "next/link";
import { recordSuccessfulPayment } from "@/lib/order-payments";
import { verifyPaystackTransaction } from "@/lib/paystack";

export const dynamic = "force-dynamic";

export default async function PaymentVerificationPage({ searchParams }: { searchParams: Promise<{ reference?: string }> }) {
  const reference = (await searchParams).reference?.slice(0, 120) ?? "";
  let paid = false;
  if (reference) {
    try {
      const transaction = await verifyPaystackTransaction(reference);
      paid = await recordSuccessfulPayment(transaction);
    } catch {}
  }

  return <main className="page-shell min-h-[75vh] pb-32 pt-40">
    <div className="mx-auto max-w-3xl border border-ink/15 bg-bone p-8 text-center md:p-16">
      <p className="eyebrow text-burgundy">{paid ? "Payment confirmed" : "Payment not confirmed"}</p>
      <h1 className="mt-5 font-display text-6xl">{paid ? "Thank you." : "Please try again."}</h1>
      <p className="mx-auto mt-6 max-w-xl leading-7 text-ink/60">{paid ? `Your secure Paystack payment for order ${reference} has been received.` : "We could not verify a successful payment. No order will be fulfilled until payment is confirmed."}</p>
      <div className="mt-10 flex flex-wrap justify-center gap-4">
        <Link href="/account" className="bg-ink px-7 py-4 text-xs uppercase tracking-[.16em] text-ivory">View orders</Link>
        <Link href="/shop" className="border border-ink/20 px-7 py-4 text-xs uppercase tracking-[.16em]">Return to shop</Link>
      </div>
    </div>
  </main>;
}
