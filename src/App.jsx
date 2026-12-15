import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Croissant,
  MapPin,
  Phone,
  Clock,
  Coffee,
  Heart,
  Sparkles,
  Users,
  CheckCircle2,
  ExternalLink,
  Menu,
  X,
  Quote,
} from "lucide-react";

const BUSINESS_INFO = {
  name: "Syndal Bakery",
  address: "242 Blackburn Road, Glen Waverley VIC 3150, Australia",
  shortAddress: "242 Blackburn Road, Glen Waverley VIC 3150",
  phoneDisplay: "+61 3 9802 0816",
  phoneHref: "tel:+61398020816",
  facebookUrl: "https://www.facebook.com/syndalbakery/",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=242+Blackburn+Road+Glen+Waverley+VIC+3150+Australia",
  mapsEmbedUrl:
    "https://maps.google.com/maps?q=242%20Blackburn%20Road%2C%20Glen%20Waverley%20VIC%203150%2C%20Australia&t=&z=16&ie=UTF8&iwloc=&output=embed",
  priceRange: "AUD $1–$20",
  openingTime: "5:30 AM",
  schedule: [
    { day: "Monday – Friday", hours: "5:30 AM – 4:30 PM" },
    { day: "Saturday", hours: "5:30 AM – 3:00 PM" },
    { day: "Sunday", hours: "Closed (confirm before visiting)" },
  ],
};

const MENU_CATEGORIES = [
  "All",
  "Fresh Bread",
  "Cakes & Sweets",
  "Pastries",
  "Donuts",
  "Breakfast",
  "Sandwiches",
  "Coffee & Drinks",
];

const FEATURED_ITEMS = [
  {
    id: "feat-1",
    name: "Golden Bacon & Egg Roll",
    category: "Breakfast",
    price: "Sample ~$9.50 AUD",
    description:
      "Warm crusty roll layered with savoury bacon, fried egg, and rich bakery sauce for morning commuters.",
    image:
      "https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "feat-2",
    name: "Classic Glazed & Jam Donuts",
    category: "Donuts",
    price: "Sample ~$4.50 AUD",
    description:
      "Soft, pillowy fried donuts finished with sweet glaze or classic fruit filling.",
    image:
      "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "feat-3",
    name: "Flaky Butter Croissant",
    category: "Pastries",
    price: "Sample ~$5.50 AUD",
    description:
      "Delicate, golden laminated pastry with a crisp outer shell and tender honeycomb crumb.",
    image:
      "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=900&q=80",
  },
];

const MENU_ITEMS = [
  // Fresh Bread
  {
    id: "bread-1",
    name: "Crusty Country Loaf",
    category: "Fresh Bread",
    price: "Sample ~$6.50 AUD",
    description:
      "Golden-crusted hearth loaf with a soft interior ideal for toast, soup, and everyday table meals.",
    image:
      "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "bread-2",
    name: "Crispy French Baguette",
    category: "Fresh Bread",
    price: "Sample ~$4.50 AUD",
    description:
      "Light, crisp-crusted bread stick baked fresh with a tender crumb suited to rolls and dipping.",
    image:
      "https://images.unsplash.com/photo-1589367920969-ab8e050bbb04?auto=format&fit=crop&w=800&q=80",
  },
  // Cakes & Sweets
  {
    id: "cake-1",
    name: "Vanilla Custard Slice",
    category: "Cakes & Sweets",
    price: "Sample ~$6.00 AUD",
    description:
      "Crisp puff pastry layers filled with smooth vanilla bean custard and topped with sweet icing.",
    image:
      "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "cake-2",
    name: "Caramel & Chocolate Slice",
    category: "Cakes & Sweets",
    price: "Sample ~$5.50 AUD",
    description:
      "Rich chocolate finish layered over sweet caramel and biscuit base for an afternoon treat.",
    image:
      "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=800&q=80",
  },
  // Pastries
  {
    id: "pastries-1",
    name: "Golden Sausage Roll",
    category: "Pastries",
    price: "Sample ~$5.80 AUD",
    description:
      "Flaky golden pastry wrapped around seasoned savoury filling, baked crisp for quick grab-and-go.",
    image:
      "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "pastries-2",
    name: "Traditional Meat Pie",
    category: "Pastries",
    price: "Sample ~$6.80 AUD",
    description:
      "Classic Australian bakery pie with rich savoury gravy encased in crisp golden pastry.",
    image:
      "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=800&q=80",
  },
  // Donuts
  {
    id: "donuts-1",
    name: "Classic Cinnamon Sugar Donut",
    category: "Donuts",
    price: "Sample ~$4.00 AUD",
    description:
      "Warm, soft ring donut tossed generously in aromatic cinnamon sugar.",
    image:
      "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "donuts-2",
    name: "Chocolate Iced Donut",
    category: "Donuts",
    price: "Sample ~$4.50 AUD",
    description:
      "Tender bakery donut dipped in smooth chocolate icing with soft sweet dough inside.",
    image:
      "https://images.unsplash.com/photo-1514517220017-8ce97a34a7b6?auto=format&fit=crop&w=800&q=80",
  },
  // Breakfast
  {
    id: "breakfast-1",
    name: "Egg & Bacon Roll",
    category: "Breakfast",
    price: "Sample ~$9.50 AUD",
    description:
      "A neighbourhood morning favourite with sizzling bacon, egg, and house sauce on a fresh roll.",
    image:
      "https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "breakfast-2",
    name: "Spinach & Cheese Quiche",
    category: "Breakfast",
    price: "Sample ~$7.50 AUD",
    description:
      "Savory baked tart with tender greens, cheese, and creamy egg filling in crisp pastry.",
    image:
      "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=800&q=80",
  },
  // Sandwiches
  {
    id: "sandwich-1",
    name: "Crusty Roast Pork Roll",
    category: "Sandwiches",
    price: "Sample ~$11.00 AUD",
    description:
      "Crisp bread roll filled with tender roast pork, fresh herbs, crisp vegetables, and savoury dressing.",
    image:
      "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "sandwich-2",
    name: "Ham, Cheese & Salad Roll",
    category: "Sandwiches",
    price: "Sample ~$9.00 AUD",
    description:
      "Freshly assembled bakery roll with sliced ham, cheese, crisp lettuce, and tomato.",
    image:
      "https://images.unsplash.com/photo-1553909489-cd47e0907980?auto=format&fit=crop&w=800&q=80",
  },
  // Coffee & Drinks
  {
    id: "drink-1",
    name: "Morning Flat White / Latte",
    category: "Coffee & Drinks",
    price: "Sample ~$4.80 AUD",
    description:
      "Rich espresso paired with velvety steamed milk to pair with breakfast rolls or pastries.",
    image:
      "https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "drink-2",
    name: "Iced Coffee or Cold Refreshment",
    category: "Coffee & Drinks",
    price: "Sample ~$6.00 AUD",
    description:
      "Chilled coffee and cold drink options to pair with takeaway lunch and sweet treats.",
    image:
      "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=800&q=80",
  },
];

const WHY_CHOOSE_US = [
  {
    title: "Fresh Bakery Favourites",
    description:
      "Everyday breads, savoury pies, rolls, and sweet treats prepared fresh for locals in Glen Waverley.",
    icon: Croissant,
  },
  {
    title: "Friendly Customer Service",
    description:
      "Warm, welcoming service from a team happy to help you pick out breakfast, lunch, or treats.",
    icon: Users,
  },
  {
    title: "Delicious Breakfast Options",
    description:
      "Early morning openings from 5:30 AM with hearty egg and bacon rolls and morning bakery staples.",
    icon: Heart,
  },
  {
    title: "Great Coffee",
    description:
      "Smooth coffees served alongside fresh rolls, slices, and pastries for your daily routine.",
    icon: Coffee,
  },
  {
    title: "Convenient Local Location",
    description:
      "Easy access at 242 Blackburn Road, Glen Waverley VIC 3150 for quick stops on your commute.",
    icon: MapPin,
  },
];

const GALLERY_ITEMS = [
  {
    id: "gal-1",
    title: "Freshly Baked Bread",
    category: "Freshly baked bread",
    image:
      "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "gal-2",
    title: "Golden Pastries",
    category: "Golden pastries",
    image:
      "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "gal-3",
    title: "Delicious Donuts",
    category: "Delicious donuts",
    image:
      "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "gal-4",
    title: "Cakes and Sweets",
    category: "Cakes and sweets",
    image:
      "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "gal-5",
    title: "Coffee and Breakfast",
    category: "Coffee and breakfast",
    image:
      "https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "gal-6",
    title: "Bakery Interior",
    category: "Bakery interior",
    image:
      "https://images.unsplash.com/photo-1517433670267-08bbd4be890f?auto=format&fit=crop&w=900&q=80",
  },
];

const REVIEW_THEMES = [
  {
    theme: "Friendly and welcoming staff",
    feedback:
      "Visitors highlight helpful, approachable service and a welcoming neighbourhood atmosphere when stopping in for morning or lunchtime bites.",
  },
  {
    theme: "Tasty food",
    feedback:
      "Local guests praise the variety of savoury and sweet options—from classic bakery pies and rolls to fresh treats made for everyday cravings.",
  },
  {
    theme: "Delicious donuts",
    feedback:
      "Sweet-tooth regulars appreciate picking up tasty donuts and classic baked sweets alongside their daily bakery stop.",
  },
  {
    theme: "Excellent egg and bacon rolls",
    feedback:
      "Morning visitors single out the egg and bacon rolls as a standout breakfast choice on Blackburn Road.",
  },
  {
    theme: "Great coffee",
    feedback:
      "Guests enjoy pairing a hot or iced coffee with fresh bakery food for a quick, satisfying start to the day.",
  },
];

export default function App() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    document.title =
      "Syndal Bakery | Freshly Baked in Glen Waverley VIC 3150";
  }, []);

  const filteredMenu =
    activeCategory === "All"
      ? MENU_ITEMS
      : MENU_ITEMS.filter((item) => item.category === activeCategory);

  const navLinks = [
    { label: "Menu", href: "#menu" },
    { label: "About", href: "#about" },
    { label: "Why Us", href: "#why-us" },
    { label: "Gallery", href: "#gallery" },
    { label: "Reviews", href: "#reviews" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <div className="min-h-screen bg-[#FAF5EE] text-[#2C1810] selection:bg-[#E3B26A]/40">
      {/* Top Bar / Navigation */}
      <header className="sticky top-0 z-40 border-b border-[#E8DCCB] bg-[#FAF5EE]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
          <a
            href="#"
            className="flex items-center gap-2.5 text-[#2C1810] transition hover:opacity-90"
            aria-label="Syndal Bakery Home"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#2C1810] text-[#E3B26A] shadow-sm">
              <Croissant className="h-5 w-5" />
            </span>
            <div>
              <span className="font-display block text-xl font-semibold tracking-tight text-[#2C1810]">
                Syndal Bakery
              </span>
              <span className="block text-[11px] font-medium tracking-wider text-[#6E5446] uppercase">
                Glen Waverley, VIC
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-7 md:flex"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-[#2C1810]/85 transition hover:text-[#C88A3E]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop Quick CTA */}
          <div className="hidden items-center gap-3 md:flex">
            <a
              href={BUSINESS_INFO.phoneHref}
              className="inline-flex items-center gap-2 rounded-full border border-[#2C1810]/20 bg-[#FFFDF9] px-4 py-2 text-xs font-semibold text-[#2C1810] shadow-xs transition hover:border-[#C88A3E] hover:bg-[#FFF8EE]"
            >
              <Phone className="h-3.5 w-3.5 text-[#C88A3E]" />
              {BUSINESS_INFO.phoneDisplay}
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label="Toggle navigation menu"
            className="inline-flex items-center justify-center rounded-xl border border-[#E8DCCB] bg-[#FFFDF9] p-2.5 text-[#2C1810] transition hover:bg-[#F3E8D8] md:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.nav
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              aria-label="Mobile Navigation"
              className="overflow-hidden border-t border-[#E8DCCB] bg-[#FFFDF9] md:hidden"
            >
              <div className="flex flex-col space-y-1 px-4 py-4">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="rounded-lg px-3 py-2.5 text-sm font-medium text-[#2C1810] transition hover:bg-[#FAF5EE] hover:text-[#C88A3E]"
                  >
                    {link.label}
                  </a>
                ))}
                <div className="pt-2">
                  <a
                    href={BUSINESS_INFO.phoneHref}
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#2C1810] px-4 py-2.5 text-sm font-semibold text-[#FAF5EE]"
                  >
                    <Phone className="h-4 w-4 text-[#E3B26A]" />
                    Call {BUSINESS_INFO.phoneDisplay}
                  </a>
                </div>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

      <main>
        {/* 3. Hero Section */}
        <section className="relative overflow-hidden border-b border-[#E8DCCB]">
          <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 py-12 sm:px-6 md:py-20 lg:grid-cols-12 lg:gap-12 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-6 lg:col-span-6"
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-[#E3B26A]/60 bg-[#FFFDF9] px-3.5 py-1.5 text-xs font-semibold tracking-wide text-[#6E5446] shadow-2xs">
                <Sparkles className="h-3.5 w-3.5 text-[#C88A3E]" />
                <span>
                  Glen Waverley • Opens {BUSINESS_INFO.openingTime} •{" "}
                  {BUSINESS_INFO.priceRange}
                </span>
              </div>

              <h1 className="font-display text-4xl leading-[1.1] font-semibold tracking-tight text-[#2C1810] sm:text-5xl lg:text-6xl">
                Freshly Baked. Made With Love.
              </h1>

              <p className="max-w-xl text-base leading-relaxed text-[#6E5446] sm:text-lg">
                Discover delicious bakery favourites, freshly prepared for your
                everyday cravings.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <a
                  href="#menu"
                  className="inline-flex items-center justify-center rounded-full bg-[#2C1810] px-7 py-3.5 text-sm font-semibold text-[#FAF5EE] shadow-md transition hover:-translate-y-0.5 hover:bg-[#3F2419]"
                >
                  Explore Our Menu
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center rounded-full border border-[#C88A3E] bg-[#FFFDF9] px-7 py-3.5 text-sm font-semibold text-[#2C1810] shadow-xs transition hover:-translate-y-0.5 hover:bg-[#FFF5E6]"
                >
                  Find Our Bakery
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.65, delay: 0.1 }}
              className="lg:col-span-6"
            >
              <div className="relative overflow-hidden rounded-3xl border border-[#E8DCCB] bg-[#FFFDF9] p-2.5 shadow-xl">
                <img
                  src="https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=1400&q=85"
                  alt="Freshly baked artisan bread and bakery goods at Syndal Bakery"
                  loading="eager"
                  className="h-[340px] w-full rounded-2xl object-cover sm:h-[440px] lg:h-[490px]"
                />
                <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 px-3 py-1.5 text-xs text-[#6E5446]">
                  <span className="font-medium text-[#2C1810]">
                    Cakes, pastries, breakfast, sandwiches &amp; coffee
                  </span>
                  <span>242 Blackburn Rd, Glen Waverley</span>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Featured Products Section */}
        <section
          aria-labelledby="featured-heading"
          className="border-b border-[#E8DCCB] bg-[#FFFDF9] py-16 sm:py-20"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-semibold tracking-widest text-[#C88A3E] uppercase">
                  Daily Highlights
                </p>
                <h2
                  id="featured-heading"
                  className="font-display mt-1 text-3xl font-semibold text-[#2C1810] sm:text-4xl"
                >
                  Featured Bakery Favourites
                </h2>
              </div>
              <p className="max-w-md text-sm text-[#6E5446]">
                Morning rolls, sweet donuts, and golden pastries crafted for
                everyday visits. Sample prices shown until menu pricing is
                confirmed.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-7 md:grid-cols-3">
              {FEATURED_ITEMS.map((item, idx) => (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className="group overflow-hidden rounded-2xl border border-[#E8DCCB] bg-[#FAF5EE] shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.name}
                      loading="lazy"
                      className="h-56 w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-full bg-[#E3B26A]/25 px-3 py-1 text-xs font-semibold text-[#2C1810]">
                        {item.category}
                      </span>
                      <span className="text-xs font-semibold text-[#8C581E]">
                        {item.price}
                      </span>
                    </div>
                    <h3 className="font-display mt-3 text-xl font-semibold text-[#2C1810]">
                      {item.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#6E5446]">
                      {item.description}
                    </p>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Menu Section */}
        <section
          id="menu"
          aria-labelledby="menu-heading"
          className="border-b border-[#E8DCCB] py-16 sm:py-24"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-semibold tracking-widest text-[#C88A3E] uppercase">
                Product Catalogue
              </p>
              <h2
                id="menu-heading"
                className="font-display mt-1 text-3xl font-semibold text-[#2C1810] sm:text-4xl"
              >
                Explore Our Menu
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#6E5446] sm:text-base">
                Browse across bread, cakes and sweets, pastries, donuts,
                breakfast, sandwiches, and coffee &amp; drinks. All prices are
                indicative samples ({BUSINESS_INFO.priceRange} typical range)
                pending final confirmation with the bakery.
              </p>
            </div>

            {/* Category Filter Tabs */}
            <div
              role="tablist"
              aria-label="Menu Categories"
              className="mt-9 flex flex-wrap justify-center gap-2.5"
            >
              {MENU_CATEGORIES.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(category)}
                    className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                      isActive
                        ? "bg-[#2C1810] text-[#FAF5EE] shadow-sm"
                        : "border border-[#E8DCCB] bg-[#FFFDF9] text-[#2C1810] hover:border-[#C88A3E] hover:bg-[#FFF6E8]"
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            {/* Menu Grid */}
            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredMenu.map((item) => (
                <motion.article
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3 }}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-[#E8DCCB] bg-[#FFFDF9] shadow-xs transition hover:-translate-y-1 hover:shadow-md"
                >
                  <div className="relative h-52 overflow-hidden bg-[#F3E8D8]">
                    <img
                      src={item.image}
                      alt={item.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <h3 className="font-display text-lg font-semibold text-[#2C1810]">
                          {item.name}
                        </h3>
                        <span className="shrink-0 rounded-lg bg-[#FAF5EE] px-2.5 py-1 text-xs font-semibold text-[#8C581E] ring-1 ring-[#E8DCCB]">
                          {item.price}
                        </span>
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-[#6E5446]">
                        {item.description}
                      </p>
                    </div>
                    <div className="mt-4 pt-3 border-t border-[#F0E6D8] flex items-center justify-between text-xs text-[#6E5446]">
                      <span>{item.category}</span>
                      <span className="italic">Sample price</span>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        {/* 5. About Section */}
        <section
          id="about"
          aria-labelledby="about-heading"
          className="border-b border-[#E8DCCB] bg-[#FFFDF9] py-16 sm:py-24"
        >
          <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
            <motion.div
              initial={{ opacity: 0, x: -18 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.55 }}
              className="lg:col-span-6"
            >
              <div className="overflow-hidden rounded-3xl border border-[#E8DCCB] bg-[#FAF5EE] p-2.5 shadow-md">
                <img
                  src="https://images.unsplash.com/photo-1517433670267-08bbd4be890f?auto=format&fit=crop&w=1200&q=80"
                  alt="Warm neighbourhood bakery counter and freshly baked goods"
                  loading="lazy"
                  className="h-[340px] w-full rounded-2xl object-cover sm:h-[420px]"
                />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 18 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.55 }}
              className="space-y-5 lg:col-span-6"
            >
              <p className="text-xs font-semibold tracking-widest text-[#C88A3E] uppercase">
                About Syndal Bakery
              </p>
              <h2
                id="about-heading"
                className="font-display text-3xl leading-tight font-semibold text-[#2C1810] sm:text-4xl"
              >
                A Local Bakery Worth Coming Back To.
              </h2>
              <p className="text-base leading-relaxed text-[#6E5446]">
                Situated on Blackburn Road in Glen Waverley, Syndal Bakery is a
                welcoming neighbourhood bakery serving fresh bakery favourites,
                breakfast options, and coffee. Whether you are grabbing an
                early morning roll, picking up fresh bread and sweets, or
                stopping in for a midday bite, everything is prepared with care
                for our local community.
              </p>
              <p className="text-sm leading-relaxed text-[#6E5446]">
                Open from {BUSINESS_INFO.openingTime} with everyday pricing in
                the {BUSINESS_INFO.priceRange} range, it is designed for quick
                morning stops, casual lunches, and sweet treats whenever the
                craving hits.
              </p>

              <div className="grid grid-cols-1 gap-4 pt-2 sm:grid-cols-2">
                <div className="rounded-2xl border border-[#E8DCCB] bg-[#FAF5EE] p-4">
                  <p className="text-xs font-semibold tracking-wider text-[#8C581E] uppercase">
                    Early Morning Start
                  </p>
                  <p className="font-display mt-1 text-2xl font-semibold text-[#2C1810]">
                    {BUSINESS_INFO.openingTime}
                  </p>
                  <p className="mt-1 text-xs text-[#6E5446]">
                    Ready for early risers and commuters
                  </p>
                </div>
                <div className="rounded-2xl border border-[#E8DCCB] bg-[#FAF5EE] p-4">
                  <p className="text-xs font-semibold tracking-wider text-[#8C581E] uppercase">
                    Everyday Value
                  </p>
                  <p className="font-display mt-1 text-2xl font-semibold text-[#2C1810]">
                    {BUSINESS_INFO.priceRange}
                  </p>
                  <p className="mt-1 text-xs text-[#6E5446]">
                    Approachable local bakery pricing
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* 6. Why Choose Us */}
        <section
          id="why-us"
          aria-labelledby="why-heading"
          className="border-b border-[#E8DCCB] py-16 sm:py-24"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-semibold tracking-widest text-[#C88A3E] uppercase">
                The Syndal Difference
              </p>
              <h2
                id="why-heading"
                className="font-display mt-1 text-3xl font-semibold text-[#2C1810] sm:text-4xl"
              >
                Why Choose Syndal Bakery
              </h2>
            </div>

            <div className="mt-11 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {WHY_CHOOSE_US.map((feature, idx) => {
                const IconComponent = feature.icon;
                return (
                  <motion.div
                    key={feature.title}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: "some" }}
                    transition={{ duration: 0.4, delay: idx * 0.06 }}
                    className="rounded-2xl border border-[#E8DCCB] bg-[#FFFDF9] p-6 shadow-xs transition hover:-translate-y-1 hover:border-[#C88A3E]/60 hover:shadow-md"
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FAF5EE] text-[#C88A3E] ring-1 ring-[#E8DCCB]">
                      <IconComponent className="h-5 w-5" />
                    </div>
                    <h3 className="font-display mt-4 text-xl font-semibold text-[#2C1810]">
                      {feature.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#6E5446]">
                      {feature.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 7. Gallery Section */}
        <section
          id="gallery"
          aria-labelledby="gallery-heading"
          className="border-b border-[#E8DCCB] bg-[#FFFDF9] py-16 sm:py-24"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-semibold tracking-widest text-[#C88A3E] uppercase">
                From The Counter &amp; Oven
              </p>
              <h2
                id="gallery-heading"
                className="font-display mt-1 text-3xl font-semibold text-[#2C1810] sm:text-4xl"
              >
                Bakery Gallery
              </h2>
              <p className="mt-2 text-sm text-[#6E5446]">
                A glimpse of freshly baked bread, golden pastries, donuts,
                cakes, breakfast &amp; coffee, and our bakery space.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {GALLERY_ITEMS.map((photo) => (
                <figure
                  key={photo.id}
                  className="group relative overflow-hidden rounded-2xl border border-[#E8DCCB] bg-[#FAF5EE] shadow-xs"
                >
                  <img
                    src={photo.image}
                    alt={`${photo.title} at Syndal Bakery`}
                    loading="lazy"
                    className="h-64 w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <figcaption className="flex items-center justify-between bg-[#FFFDF9] px-4 py-3 text-sm font-medium text-[#2C1810]">
                    <span>{photo.title}</span>
                    <span className="text-xs text-[#8C581E]">
                      {photo.category}
                    </span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* 8. Customer Reviews Section */}
        <section
          id="reviews"
          aria-labelledby="reviews-heading"
          className="border-b border-[#E8DCCB] py-16 sm:py-24"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-semibold tracking-widest text-[#C88A3E] uppercase">
                Visitor Feedback Themes
              </p>
              <h2
                id="reviews-heading"
                className="font-display mt-1 text-3xl font-semibold text-[#2C1810] sm:text-4xl"
              >
                What Locals Appreciate
              </h2>
              <p className="mt-2 text-sm text-[#6E5446]">
                Summary of common visitor feedback themes around Syndal
                Bakery.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {REVIEW_THEMES.map((item) => (
                <blockquote
                  key={item.theme}
                  className="flex flex-col justify-between rounded-2xl border border-[#E8DCCB] bg-[#FFFDF9] p-6 shadow-xs"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FAF5EE] px-3 py-1 text-xs font-semibold text-[#2C1810] ring-1 ring-[#E8DCCB]">
                        <CheckCircle2 className="h-3.5 w-3.5 text-[#C88A3E]" />
                        {item.theme}
                      </span>
                      <Quote className="h-4 w-4 text-[#E3B26A]" />
                    </div>
                    <p className="mt-4 text-sm leading-relaxed text-[#6E5446]">
                      “{item.feedback}”
                    </p>
                  </div>
                  <footer className="mt-5 border-t border-[#F0E6D8] pt-3 text-xs font-medium text-[#8C581E]">
                    Theme: {item.theme}
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </section>

        {/* 9. Contact Section */}
        <section
          id="contact"
          aria-labelledby="contact-heading"
          className="bg-[#FFFDF9] py-16 sm:py-24"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-semibold tracking-widest text-[#C88A3E] uppercase">
                Visit Or Call Us
              </p>
              <h2
                id="contact-heading"
                className="font-display mt-1 text-3xl font-semibold text-[#2C1810] sm:text-4xl"
              >
                Find Syndal Bakery
              </h2>
            </div>

            <div className="mt-11 grid grid-cols-1 gap-8 lg:grid-cols-12">
              {/* Contact Details & Buttons */}
              <div className="space-y-6 rounded-3xl border border-[#E8DCCB] bg-[#FAF5EE] p-6 sm:p-8 lg:col-span-5">
                <div className="space-y-4">
                  <div className="flex items-start gap-3.5">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#C88A3E]" />
                    <div>
                      <h3 className="text-xs font-semibold tracking-wider text-[#8C581E] uppercase">
                        Address
                      </h3>
                      <p className="mt-0.5 text-sm font-medium text-[#2C1810]">
                        {BUSINESS_INFO.shortAddress}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#C88A3E]" />
                    <div>
                      <h3 className="text-xs font-semibold tracking-wider text-[#8C581E] uppercase">
                        Phone
                      </h3>
                      <a
                        href={BUSINESS_INFO.phoneHref}
                        className="mt-0.5 inline-block text-sm font-semibold text-[#2C1810] underline decoration-[#C88A3E] underline-offset-4 hover:text-[#C88A3E]"
                      >
                        {BUSINESS_INFO.phoneDisplay}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#C88A3E]" />
                    <div className="w-full">
                      <h3 className="text-xs font-semibold tracking-wider text-[#8C581E] uppercase">
                        Opening Hours
                      </h3>
                      <p className="mt-0.5 text-sm font-semibold text-[#2C1810]">
                        Opens at {BUSINESS_INFO.openingTime}
                      </p>
                      <ul className="mt-2 space-y-1 text-xs text-[#6E5446]">
                        {BUSINESS_INFO.schedule.map((slot) => (
                          <li
                            key={slot.day}
                            className="flex justify-between gap-2"
                          >
                            <span>{slot.day}</span>
                            <span className="font-medium text-[#2C1810]">
                              {slot.hours}
                            </span>
                          </li>
                        ))}
                      </ul>
                      <p className="mt-2.5 rounded-xl bg-[#FFFDF9] p-2.5 text-xs leading-relaxed text-[#6E5446] ring-1 ring-[#E8DCCB]">
                        Note: Please confirm the full weekly schedule and
                        closing times directly with Syndal Bakery before
                        visiting, as hours may vary on public holidays.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Prominent Action Buttons */}
                <div className="flex flex-col gap-3 pt-2">
                  <a
                    href={BUSINESS_INFO.phoneHref}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#2C1810] px-5 py-3 text-sm font-semibold text-[#FAF5EE] shadow-sm transition hover:bg-[#3F2419]"
                  >
                    <Phone className="h-4 w-4 text-[#E3B26A]" />
                    Call Now
                  </a>
                  <a
                    href={BUSINESS_INFO.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#C88A3E] bg-[#FFFDF9] px-5 py-3 text-sm font-semibold text-[#2C1810] transition hover:bg-[#FFF5E6]"
                  >
                    <MapPin className="h-4 w-4 text-[#C88A3E]" />
                    Get Directions
                    <ExternalLink className="h-3.5 w-3.5 opacity-70" />
                  </a>
                  <a
                    href={BUSINESS_INFO.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#E8DCCB] bg-[#FFFDF9] px-5 py-3 text-sm font-semibold text-[#2C1810] transition hover:border-[#C88A3E] hover:bg-[#FFF5E6]"
                  >
                    Visit Facebook
                    <ExternalLink className="h-3.5 w-3.5 opacity-70" />
                  </a>
                </div>
              </div>

              {/* Google Maps Embed */}
              <div className="overflow-hidden rounded-3xl border border-[#E8DCCB] bg-[#FAF5EE] shadow-sm lg:col-span-7">
                <iframe
                  title="Syndal Bakery on Google Maps — 242 Blackburn Road, Glen Waverley VIC 3150"
                  src={BUSINESS_INFO.mapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-[380px] w-full border-0 sm:h-[460px] lg:h-full lg:min-h-[480px]"
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* 10. Footer */}
      <footer className="border-t border-[#E8DCCB] bg-[#2C1810] text-[#FAF5EE]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
            {/* Brand */}
            <div className="space-y-3">
              <div className="flex items-center gap-2.5">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#E3B26A] text-[#2C1810]">
                  <Croissant className="h-5 w-5" />
                </span>
                <span className="font-display text-xl font-semibold">
                  Syndal Bakery
                </span>
              </div>
              <p className="text-sm leading-relaxed text-[#E8DCCB]/80">
                Local bakery in Glen Waverley serving fresh bread, cakes &amp;
                sweets, pastries, donuts, breakfast, sandwiches, and coffee.
              </p>
            </div>

            {/* Quick Navigation */}
            <div>
              <h3 className="text-xs font-semibold tracking-widest text-[#E3B26A] uppercase">
                Quick Navigation
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-[#FAF5EE]/85">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="transition hover:text-[#E3B26A]"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Menu Categories */}
            <div>
              <h3 className="text-xs font-semibold tracking-widest text-[#E3B26A] uppercase">
                Menu Categories
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-[#FAF5EE]/85">
                {MENU_CATEGORIES.filter((c) => c !== "All").map((category) => (
                  <li key={category}>
                    <a
                      href="#menu"
                      onClick={() => setActiveCategory(category)}
                      className="transition hover:text-[#E3B26A]"
                    >
                      {category}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact & Social */}
            <div className="space-y-3 text-sm text-[#FAF5EE]/85">
              <h3 className="text-xs font-semibold tracking-widest text-[#E3B26A] uppercase">
                Contact &amp; Social
              </h3>
              <p>{BUSINESS_INFO.address}</p>
              <p>
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="hover:text-[#E3B26A]"
                >
                  {BUSINESS_INFO.phoneDisplay}
                </a>
              </p>
              <p>Price Range: {BUSINESS_INFO.priceRange}</p>
              <div className="pt-1">
                <a
                  href={BUSINESS_INFO.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-semibold text-[#E3B26A] hover:underline"
                >
                  Facebook Page
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[#FAF5EE]/15 pt-6 text-xs text-[#FAF5EE]/70 sm:flex-row">
            <p>
              © {new Date().getFullYear()} Syndal Bakery. All rights reserved.
            </p>
            <p>242 Blackburn Road, Glen Waverley VIC 3150, Australia</p>
          </div>
        </div>
      </footer>
    </div>
  );
}