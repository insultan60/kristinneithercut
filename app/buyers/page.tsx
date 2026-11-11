import type { Metadata } from "next";
import Guide from "@/components/Guide";
import { lp } from "@/lib/site";

export const metadata: Metadata = { title: "Buyer's Guide" };

export default function BuyersPage() {
  return <Guide which="buyers" image={lp("572e7f89-e997-4cf3-87f1-df2d4bb66147")} />;
}
