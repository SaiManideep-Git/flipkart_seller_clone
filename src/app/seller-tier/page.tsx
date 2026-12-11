import { SellerShell } from "@/components/seller/SellerShell";
import { SellerTierPageContent } from "@/components/seller/SellerTierPageContent";

export default function SellerTierPage() {
  return (
    <SellerShell activeNav="growth" showHeaderSearch>
      <SellerTierPageContent />
    </SellerShell>
  );
}
