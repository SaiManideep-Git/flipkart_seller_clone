import { SellerShell } from "@/components/seller/SellerShell";
import { PaymentsPageContent } from "@/components/seller/PaymentsPageContent";

export default function PaymentsPage() {
  return (
    <SellerShell activeNav="payments" showHeaderSearch>
      <PaymentsPageContent />
    </SellerShell>
  );
}
