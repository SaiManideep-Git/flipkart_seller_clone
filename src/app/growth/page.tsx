import { SellerShell } from "@/components/seller/SellerShell";
import { GrowthPageContent } from "@/components/seller/GrowthPageContent";

export default function GrowthPage() {
  return (
    <SellerShell activeNav="growth" showHeaderSearch>
      <GrowthPageContent />
    </SellerShell>
  );
}
