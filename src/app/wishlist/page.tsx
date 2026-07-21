import { WishlistView } from "@/components/wishlist/WishlistView";

export const metadata = {
  title: "Your Wishlist · Tjermin Marketplace",
};

export default function WishlistPage() {
  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6">
      <h1 className="mb-6 text-2xl font-bold text-navy">Your Wishlist</h1>
      <WishlistView />
    </section>
  );
}
