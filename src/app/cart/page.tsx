import { CartView } from "@/components/cart/CartView";

export const metadata = {
  title: "Your Cart · Tjermin Marketplace",
};

export default function CartPage() {
  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6">
      <h1 className="mb-6 text-2xl font-bold text-navy">Your Cart</h1>
      <CartView />
    </section>
  );
}
