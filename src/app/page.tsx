import { SellerShell } from "@/components/seller/SellerShell";
import { HomePageContent } from "@/components/seller/HomePageContent";

export default function HomePage() {
  return (
    <SellerShell activeNav="home">
      <HomePageContent />
    </SellerShell>
  );
}
