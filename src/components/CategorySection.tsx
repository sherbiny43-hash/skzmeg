import Image from "next/image";
import Link from "next/link";

const categories = [
  { name: "TEES", slug: "tees", image: "/products/cat-tees.jpg" },
  { name: "HOODIES", slug: "hoodies", image: "/products/cat-hoodies.jpg" },
  { name: "CAPS", slug: "caps", image: "/products/cat-caps.jpg" },
  { name: "SHORTS", slug: "shorts", image: "/products/cat-shorts.jpg" },
  { name: "ACCESSORIES", slug: "accessories", image: "/products/cat-accessories.jpg" },
];

export default function CategorySection() {
  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8">
        <div className="flex items-end justify-between mb-10 sm:mb-14">
          <h2 className="font-display text-3xl sm:text-5xl text-bone uppercase tracking-tight">
            Shop By Category
          </h2>
          <span className="font-mono text-xs text-ash uppercase tracking-widest2 hidden sm:block">
            05 Categories
          </span>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-4">
          {categories.map((cat, i) => (
            <Link
              key={cat.slug}
              href={`/shop?category=${cat.name}`}
              className={`group relative overflow-hidden aspect-[3/4] bg-panel ${
                i === 0 ? "col-span-2 lg:col-span-1 aspect-[16/10] lg:aspect-[3/4]" : ""
              }`}
            >
              <Image
                src={cat.image}
                alt={cat.name}
                fill
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                sizes="(max-width: 768px) 50vw, 20vw"
              />
              <div className="absolute inset-0 bg-void/50 group-hover:bg-void/30 transition-colors duration-500" />
              <div className="absolute inset-0 flex items-end p-4 sm:p-6">
                <span className="font-display text-xl sm:text-2xl text-bone uppercase flex items-center gap-2">
                  {cat.name}
                  <span className="transition-transform duration-300 group-hover:translate-x-1">
                    →
                  </span>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
