export const site = { name: "Niseyok Kitchen", url: "https://niseyokkitchen.com", phone: "+2348023210142", email: "niseyokkitchen@gmail.com",
  address: "Abalti Barracks, Ojuelegba, Lagos", map: "https://maps.app.goo.gl/1yuzS4HKqjKcuzBA9", instagram: "https://instagram.com/@niseyok_kitchen" };
export const wa = (t: string) => `https://wa.me/2348023210142?text=${encodeURIComponent(t)}`;
export const naira = (n: number) => `₦${n.toLocaleString("en-NG")}`;
const img = (t: string) => `${site.url}/wp-content/uploads/2026/07/WhatsApp-Image-2026-06-27-at-${t}.jpeg`;
// Current prices from niseyokkitchen.com. Confirm options and portion sizes before launch.
export const meals = [
  { id: "double", name: "Double rice, double protein", category: "Jollof", price: 8500, image: img("05.41.06"), text: "Jollof and fried rice, dodo, peppered fish and chicken." },
  { id: "protein", name: "Jollof, chicken and fish", category: "Jollof", price: 7500, image: img("05.39.25"), text: "Smoky party jollof with dodo and both proteins." },
  { id: "moinmoin", name: "Jollof, moin moin, pepper chicken", category: "Jollof", price: 6000, image: img("05.34.37"), text: "Party jollof with steamed bean pudding and peppered chicken." },
  { id: "goat", name: "Goat pepper soup and white rice", category: "Soup", price: 8500, image: img("05.33.07"), text: "Slow-cooked goat in herbal broth, with sweet potatoes." },
  { id: "lunch", name: "Executive lunch box", category: "Lunch box", price: 35000, image: img("05.32.04"), text: "Party jollof, dodo and spaghetti with sausage, boxed together." },
  { id: "seafood", name: "Seafood fried rice", category: "Seafood", price: 35000, image: img("05.31.07"), text: "Wok-fried rice with prawns, squid and fish." },
];
