import Banner from "~/components/Banner";
import Navbar from "~/components/Navbar";
import Hero from "~/components/home/Hero";
import TrustedPartnersGrid from "~/components/home/TrustedPartnersGrid";
import LatestProducts from "~/components/home/LatestProducts";
import BestSelling from "~/components/home/BestSelling";
import TrustedClientsMarquee from "~/components/home/TrustedClientsMarquee";
import OurSpec from "~/components/home/OurSpec";
import Newsletter from "~/components/home/Newsletter";
import Footer from "~/components/Footer";
import { ProductSchema } from "@/api/models/ProductSchema";

async function getProducts(): Promise<ProductSchema[]> {
  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000"}/api/products/`,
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

export default async function Home() {
  const products = await getProducts();

  return (
    <>
      <Banner />
      <Navbar />
      <main id="store" className="bg-white">
        <Hero />
        <TrustedPartnersGrid />
        <LatestProducts products={products} />
        <BestSelling products={products} />
        <TrustedClientsMarquee />
        <OurSpec />
        <Newsletter />
      </main>
      <Footer />
    </>
  );
}
