import type { Metadata } from "next";
import Guide from "@/components/Guide";
import { lp } from "@/lib/site";

export const metadata: Metadata = { title: "Seller's Guide" };

export default function SellersPage() {
  return <Guide which="sellers" image={lp("0df5fbd6-25ae-4b04-8e0e-1305052ee7e7")} />;
}
