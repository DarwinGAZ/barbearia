import Link from "next/link";
import { categoryService } from "@/services/category";
import { Category } from "@/types/category";
import { productService } from "@/services/product";
import { ProductCard } from "@/components/shop/product-card";
import { Product } from "@/types/product";

export default async function Shop() {
    const categoriesRes = await categoryService.getAllCategories(false);
    const categories = (categoriesRes.data as Category[]) || [];

    const productsRes = await productService.getAllProducts();
    const products = (productsRes.data as Product[]) || [];

    return (
        <div className="min-h-screen bg-background pt-28 pb-24 px-6">
            <div className="max-w-[1200px] mx-auto">
                {/* Header */}
                <div className="mb-16">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="w-8 h-px bg-gold" />
                        <span className="text-[11px] tracking-[0.3em] uppercase text-gold">
                            Nossa Loja
                        </span>
                    </div>
                    <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
                        <h1
                            className="text-5xl font-black text-white"
                            style={{ fontFamily: "'Playfair Display', serif" }}
                        >
                            Produtos{" "}
                            <em className="italic text-gold">Selecionados</em>
                        </h1>
                        <p className="text-white/40 text-[13px] leading-relaxed max-w-[360px]">
                            Produtos premium usados pelos nossos barbeiros,
                            disponíveis para você levar pra casa.
                        </p>
                    </div>
                </div>

                {/* Filtros */}
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-10">
                    {/* Categorias */}
                    <div className="flex items-center gap-2 flex-wrap">
                        {categories.map((cat) => (
                            <button
                                key={cat.id}
                                className="px-4 py-1.5 text-[11px] tracking-[0.2em] uppercase border transition-all duration-200"
                            >
                                {cat.name}
                            </button>
                        ))}
                    </div>
                </div>
                {/* Display products */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-white/10">
                    {products.map((prod) => (
                        <ProductCard product={prod} key={prod.id} />
                    ))}
                </div>
                {/* CTA Agendamento */}
                <div className="mt-20 border border-white/10 p-12 flex flex-col lg:flex-row items-center justify-between gap-8">
                    <div>
                        <div className="flex items-center gap-3 mb-3">
                            <div className="w-6 h-px bg-gold" />
                            <span className="text-[10px] tracking-[0.3em] uppercase text-gold">
                                Experiência completa
                            </span>
                        </div>
                        <h2
                            className="text-3xl font-black text-white"
                            style={{ fontFamily: "'Playfair Display', serif" }}
                        >
                            Venha nos{" "}
                            <em className="italic text-gold">visitar</em>
                        </h2>
                        <p className="text-white/40 text-[13px] mt-2 max-w-[400px] leading-relaxed">
                            Além dos produtos, nossos barbeiros estão prontos
                            para te atender com técnica e cuidado.
                        </p>
                    </div>
                    <Link
                        href="/booking"
                        className="whitespace-nowrap bg-gold text-foreground px-10 py-4 text-[12px] font-medium tracking-[0.2em] uppercase transition-all duration-200 hover:-translate-y-0.5 hover:bg-gold-hover"
                    >
                        Agendar Agora
                    </Link>
                </div>
            </div>
        </div>
    );
}
