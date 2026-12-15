import { MealGrid } from "@/components/Meals";
export const metadata = { title: "Menu", description: "Explore Niseyok Kitchen's Nigerian meals and order on WhatsApp.", alternates: { canonical: "/menu" } };
export default function MenuPage() {
  return <div className="wrap py-16"><h1 className="mb-10 text-6xl">Discover something delicious.</h1><MealGrid filters /></div>;
}
