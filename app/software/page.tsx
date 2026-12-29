import Navbar from "~/components/Navbar";
import Footer from "~/components/Footer";
import ProductGrid from "~/components/home/ProductGrid";
import SoftwareHero from "~/components/software/SoftwareHero";
import BestSellingSoftware from "~/components/software/BestSellingSoftware";
import SoftwareCategoryTiles from "~/components/software/SoftwareCategoryTiles";
import SoftwareCompanyTiles from "~/components/software/SoftwareCompanyTiles";
import { ProductSchema } from "@/api/models/ProductSchema";

async function getProducts(): Promise<ProductSchema[]> {
  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000"}/api/products/?category=Software`,
      {
        next: { revalidate: 300 },
      }
    );

    if (!res.ok) {
      return [];
    }
    const data = await res.json();
    return Array.isArray(data) ? data : data.items || data.results || [];
  } catch (err) {
    console.warn("Failed to fetch products at render/build time:", err);
    return [];
  }
}

export default async function SoftwarePage() {
  const products = await getProducts();

  const softwareProducts = products.filter(
    (p) => p.category?.toLowerCase() === "software" || !p.category
  );
  const bestSellers = softwareProducts.slice(0, 4);

  return (
    <>
      <Navbar />
      <main id="store" className="w-full py-10 pb-20 bg-white">
        <SoftwareHero />

        <div className="max-w-7xl mx-auto px-6 space-y-16 lg:space-y-24 mt-12 mb-20">
          <BestSellingSoftware products={bestSellers} />
          <SoftwareCategoryTiles />
          <SoftwareCompanyTiles />
        </div>

        <div
          className="bg-slate-50 border-t border-slate-200 pt-16 pb-12"
          id="all-software"
        >
          <div className="max-w-7xl mx-auto px-6 mb-8">
            <h2 className="text-3xl font-semibold text-slate-800 tracking-tight">
              All Software Licenses
            </h2>
            <p className="text-slate-600 mt-2">
              Browse, filter, and sort our complete catalog.
            </p>
          </div>
          <ProductGrid
            products={softwareProducts}
            initialCategory="Software"
            hideCategoryFilter={true}
          />
        </div>
      </main>
      <Footer />
    </>
  );
}
