import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Search, MapPin, Star, Utensils, Plus, Filter, Heart, Clock } from "lucide-react";

const Card = ({ children, className, onClick }) => (
  <div onClick={onClick} className={className}>
    {children}
  </div>
);

const CardContent = ({ children, className }) => (
  <div className={className}>
    {children}
  </div>
);

const Button = ({ children, className }) => (
  <button className={className}>
    {children}
  </button>
);

const restaurants = [
  {
    id: 1,
    name: "Bella Napoli",
    city: "Prishtinë",
    category: "Italian",
    price: "€€",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1200&q=80",
    description: "Pica artizanale, pasta të freskëta dhe atmosferë e ngrohtë për familje.",
    hours: "09:00 - 23:00",
    reviews: [
      { name: "Ardi", rating: 5, text: "Pica shumë e mirë dhe shërbim i shpejtë." },
      { name: "Elira", rating: 4, text: "Ambienti super, çmimet pak më të larta." },
    ],
  },
  {
    id: 2,
    name: "Te Shpija",
    city: "Prizren",
    category: "Traditional",
    price: "€",
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1528605248644-14dd04022da1?auto=format&fit=crop&w=1200&q=80",
    description: "Ushqim tradicional shqiptar me specialitete shtëpie dhe mish në skarë.",
    hours: "08:00 - 22:30",
    reviews: [
      { name: "Besnik", rating: 5, text: "Ushqim shumë i shijshëm, tamam si në shtëpi." },
      { name: "Lina", rating: 4, text: "Vend i mirë për turistë dhe familje." },
    ],
  },
  {
    id: 3,
    name: "Urban Burger",
    city: "Pejë",
    category: "Fast Food",
    price: "€€",
    rating: 4.4,
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=1200&q=80",
    description: "Burgera modernë, patate krokante dhe sos special i shtëpisë.",
    hours: "10:00 - 00:00",
    reviews: [
      { name: "Dion", rating: 5, text: "Burgeri më i mirë në qytet." },
      { name: "Mira", rating: 4, text: "Shije e mirë, por kishte pak pritje." },
    ],
  },
  {
    id: 4,
    name: "Sushi Zen",
    city: "Prishtinë",
    category: "Japanese",
    price: "€€€",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=1200&q=80",
    description: "Sushi i freskët, ambient elegant dhe menu moderne aziatike.",
    hours: "12:00 - 23:00",
    reviews: [
      { name: "Nora", rating: 5, text: "Eksperiencë shumë profesionale." },
      { name: "Trim", rating: 5, text: "Perfekt për darkë speciale." },
    ],
  },
  {
    id: 5,
    name: "Liburnia",
    city: "Prishtinë",
    category: "Traditional",
    price: "€€",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=80",
    description: "Restorant tradicional me ushqime autentike kosovare dhe ambient klasik.",
    hours: "09:00 - 23:30",
    reviews: [
      { name: "Valon", rating: 5, text: "Flija dhe qebapat ishin perfekt." },
      { name: "Sara", rating: 4, text: "Atmosferë shumë tradicionale." },
    ],
  },
  {
    id: 6,
    name: "Tiffany Restaurant",
    city: "Prishtinë",
    category: "European",
    price: "€€€",
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80",
    description: "Darka elegante, verëra cilësore dhe ambient premium në qendër të qytetit.",
    hours: "11:00 - 00:00",
    reviews: [
      { name: "Blend", rating: 5, text: "Perfekte për darka romantike." },
      { name: "Era", rating: 4, text: "Menu shumë e pasur." },
    ],
  },
  {
    id: 7,
    name: "Sach Pizza",
    city: "Prishtinë",
    category: "Pizza",
    price: "€€",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=1200&q=80",
    description: "Pica italiane me brumë artizanal dhe përbërës të freskët.",
    hours: "10:00 - 23:00",
    reviews: [
      { name: "Kledi", rating: 5, text: "Pizza më e mirë në Prishtinë." },
      { name: "Anisa", rating: 5, text: "Super shije dhe ambient modern." },
    ],
  },
  {
    id: 8,
    name: "Green & Protein",
    city: "Prishtinë",
    category: "Healthy Food",
    price: "€€",
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=1200&q=80",
    description: "Ushqime healthy, sallata proteinike dhe smoothie natyrale.",
    hours: "08:00 - 22:00",
    reviews: [
      { name: "Lea", rating: 5, text: "Opsionet healthy janë perfekte." },
      { name: "Yll", rating: 4, text: "Shumë i mirë për fitness lifestyle." },
    ],
  },
  {
    id: 9,
    name: "Route 66",
    city: "Prishtinë",
    category: "American",
    price: "€€",
    rating: 4.4,
    image: "https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=1200&q=80",
    description: "Burgera amerikanë, steak dhe ambiente moderne për të rinj.",
    hours: "10:00 - 01:00",
    reviews: [
      { name: "Ron", rating: 5, text: "Burger shumë i madh dhe i shijshëm." },
      { name: "Fjolla", rating: 4, text: "Muzikë dhe vibe shumë i mirë." },
    ],
  },
  {
    id: 10,
    name: "Pishat",
    city: "Prishtinë",
    category: "Grill",
    price: "€€",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?auto=format&fit=crop&w=1200&q=80",
    description: "Specialitete në skarë dhe ambient familjar me traditë.",
    hours: "09:00 - 23:00",
    reviews: [
      { name: "Gent", rating: 5, text: "Mishi shumë cilësor." },
      { name: "Albina", rating: 4, text: "Shërbim i mirë dhe porcione të mëdha." },
    ],
  },
  {
    id: 11,
    name: "La Terrazza",
    city: "Han i Elezit",
    category: "European",
    price: "€€",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1200&q=80",
    description: "Restorant elegant në Han të Elezit me pamje moderne, ushqim cilësor dhe atmosferë premium.",
    hours: "09:00 - 00:00",
    reviews: [
      { name: "Alban", rating: 5, text: "Ambienti dhe ushqimi ishin perfekt." },
      { name: "Diona", rating: 5, text: "Një nga restorantet më të mira në Han të Elezit." },
    ],
  },
];

function Stars({ value }) {
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star key={star} className={`h-4 w-4 ${star <= Math.round(value) ? "fill-orange-400 text-orange-400" : "text-gray-300"}`} />
      ))}
      <span className="ml-1 text-sm font-semibold text-gray-700">{value}</span>
    </div>
  );
}

export default function RestaurantReviewsWebsite() {
  const [query, setQuery] = useState("");
  const [city, setCity] = useState("All");
  const [category, setCategory] = useState("All");
  const [selected, setSelected] = useState(restaurants[0]);
  const [reviews, setReviews] = useState(restaurants[0].reviews);
  const [form, setForm] = useState({ name: "", rating: 5, text: "" });

  const cities = ["All", ...new Set(restaurants.map((r) => r.city))];
  const categories = ["All", ...new Set(restaurants.map((r) => r.category))];

  const filteredRestaurants = useMemo(() => {
    return restaurants.filter((r) => {
      const matchesSearch = r.name.toLowerCase().includes(query.toLowerCase()) || r.city.toLowerCase().includes(query.toLowerCase());
      const matchesCity = city === "All" || r.city === city;
      const matchesCategory = category === "All" || r.category === category;
      return matchesSearch && matchesCity && matchesCategory;
    });
  }, [query, city, category]);

  const chooseRestaurant = (restaurant) => {
    setSelected(restaurant);
    setReviews(restaurant.reviews);
  };

  const addReview = (e) => {
    e.preventDefault();
    if (!form.name || !form.text) return;
    setReviews([{ name: form.name, rating: Number(form.rating), text: form.text }, ...reviews]);
    setForm({ name: "", rating: 5, text: "" });
  };

  return (
    <div className="min-h-screen bg-orange-50 text-gray-900">
      <header className="bg-white shadow-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5">
          <div className="flex items-center gap-3">
            <div className="rounded-2xl bg-orange-500 p-3 text-white shadow-md">
              <Utensils className="h-6 w-6" />
            </div>
            <div>
              <h1 className="text-2xl font-black tracking-tight">KuPoHaM</h1>
              <p className="text-sm text-gray-500">Platforma shqiptare për reviews të restoranteve</p>
            </div>
          </div>
          <Button className="rounded-2xl bg-orange-500 px-5 hover:bg-orange-600">
            <Plus className="mr-2 h-4 w-4" /> Shto Restorant
          </Button>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-5 py-8">
        <section className="mb-8 overflow-hidden rounded-[2rem] bg-gradient-to-r from-orange-500 to-red-500 p-8 text-white shadow-xl">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <h2 className="max-w-3xl text-4xl font-black leading-tight md:text-6xl">Zbulo restorantet më të mira në Kosovë</h2>
            <p className="mt-4 max-w-2xl text-lg text-orange-50">Gjej review reale, ushqim fantastik dhe vende të reja për eksperiencën perfekte.</p>
          </motion.div>
        </section>

        <section className="mb-8 grid gap-4 rounded-3xl bg-white p-4 shadow-sm md:grid-cols-3">
          <div className="flex items-center gap-2 rounded-2xl border bg-gray-50 px-4 py-3 md:col-span-1">
            <Search className="h-5 w-5 text-gray-400" />
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Kërko restorant ose qytet..." className="w-full bg-transparent outline-none" />
          </div>
          <div className="flex items-center gap-2 rounded-2xl border bg-gray-50 px-4 py-3">
            <Filter className="h-5 w-5 text-gray-400" />
            <select value={city} onChange={(e) => setCity(e.target.value)} className="w-full bg-transparent outline-none">
              {cities.map((c) => <option key={c}>{c}</option>)}
            </select>
          </div>
          <div className="flex items-center gap-2 rounded-2xl border bg-gray-50 px-4 py-3">
            <Utensils className="h-5 w-5 text-gray-400" />
            <select value={category} onChange={(e) => setCategory(e.target.value)} className="w-full bg-transparent outline-none">
              {categories.map((c) => <option key={c}>{c}</option>)}
            </select>
          </div>
        </section>

        <div className="grid gap-8 lg:grid-cols-[1fr_420px]">
          <section>
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-2xl font-black">Restorantet</h3>
              <span className="text-sm text-gray-500">{filteredRestaurants.length} rezultate</span>
            </div>
            <div className="grid gap-5 md:grid-cols-2">
              {filteredRestaurants.map((restaurant) => (
                <motion.div key={restaurant.id} whileHover={{ y: -6 }}>
                  <Card onClick={() => chooseRestaurant(restaurant)} className={`cursor-pointer overflow-hidden rounded-3xl border-0 shadow-md transition ${selected.id === restaurant.id ? "ring-2 ring-orange-500" : ""}`}>
                    <img src={restaurant.image} alt={restaurant.name} className="h-48 w-full object-cover" />
                    <CardContent className="p-5">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <h4 className="text-xl font-black">{restaurant.name}</h4>
                          <p className="mt-1 flex items-center gap-1 text-sm text-gray-500"><MapPin className="h-4 w-4" /> {restaurant.city}</p>
                        </div>
                        <Heart className="h-5 w-5 text-gray-300" />
                      </div>
                      <p className="mt-3 text-sm text-gray-600">{restaurant.description}</p>
                      <div className="mt-4 flex items-center justify-between">
                        <Stars value={restaurant.rating} />
                        <span className="rounded-full bg-orange-100 px-3 py-1 text-sm font-semibold text-orange-700">{restaurant.category} · {restaurant.price}</span>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </section>

          <aside className="lg:sticky lg:top-5 lg:self-start">
            <Card className="overflow-hidden rounded-[2rem] border-0 shadow-xl">
              <img src={selected.image} alt={selected.name} className="h-56 w-full object-cover" />
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-3xl font-black">{selected.name}</h3>
                    <p className="mt-1 flex items-center gap-1 text-gray-500"><MapPin className="h-4 w-4" /> {selected.city}</p>
                  </div>
                  <Stars value={selected.rating} />
                </div>
                <p className="mt-4 text-gray-600">{selected.description}</p>
                <div className="mt-4 flex items-center gap-2 rounded-2xl bg-orange-50 p-3 text-sm text-orange-800">
                  <Clock className="h-4 w-4" /> Orari: {selected.hours}
                </div>

                <form onSubmit={addReview} className="mt-6 rounded-3xl bg-gray-50 p-4">
                  <h4 className="mb-3 text-lg font-black">Lëre një review</h4>
                  <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Emri yt" className="mb-3 w-full rounded-2xl border px-4 py-3 outline-none" />
                  <select value={form.rating} onChange={(e) => setForm({ ...form, rating: e.target.value })} className="mb-3 w-full rounded-2xl border px-4 py-3 outline-none">
                    <option value="5">5 yje</option>
                    <option value="4">4 yje</option>
                    <option value="3">3 yje</option>
                    <option value="2">2 yje</option>
                    <option value="1">1 yll</option>
                  </select>
                  <textarea value={form.text} onChange={(e) => setForm({ ...form, text: e.target.value })} placeholder="Shkruaj komentin..." className="mb-3 h-24 w-full rounded-2xl border px-4 py-3 outline-none" />
                  <Button className="w-full rounded-2xl bg-orange-500 py-6 hover:bg-orange-600">Publiko Review</Button>
                </form>

                <div className="mt-6">
                  <h4 className="mb-3 text-lg font-black">Reviews</h4>
                  <div className="space-y-3">
                    {reviews.map((review, index) => (
                      <div key={index} className="rounded-2xl border bg-white p-4">
                        <div className="flex items-center justify-between">
                          <strong>{review.name}</strong>
                          <Stars value={review.rating} />
                        </div>
                        <p className="mt-2 text-sm text-gray-600">{review.text}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </aside>
        </div>
      </main>
    </div>
  );
}
