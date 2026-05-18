"use client";

import { AnimatedNumber } from "@/components/animated-number";
import { ButtonBook } from "@/components/button-book";
import Link from "next/link";
import {
    featuredProducts,
    heroData,
    statsData,
    storeSection,
} from "@/data/siteData";

export default function Home() {
    return (
        <>
            <section className="relative min-h-screen flex items-center z-0 overflow-hidden bg-background">
                {/* Background */}
                <div
                    className="absolute inset-0 bg-cover bg-center "
                    style={{
                        backgroundImage:
                            "linear-gradient(135deg, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.5) 50%, rgba(0,0,0,0.75) 100%), url('/bg-home.jpg')",
                        filter: "contrast(1.05) saturate(0.85)",
                    }}
                />

                {/* Conteúdo */}
                <div className="relative z-10 px-[6%] pl-[12%] max-w-[820px]">
                    {/* Eyebrow */}
                    <div className="flex items-center gap-3 mb-8">
                        <div className="w-12 h-px bg-gold" />
                        <span className="text-[11px] font-medium tracking-[0.3em] uppercase text-gold">
                            Est. 2010 · Recife
                        </span>
                    </div>

                    {/* Título */}
                    <h1
                        className="font-black text-8xl text-white leading-[0.95] tracking-tight"
                        style={{ fontFamily: "'Playfair Display', serif" }}
                    >
                        A Arte do{" "}
                        <em className="block italic text-gold">Barbeiro</em>
                    </h1>

                    {/* Subtítulo */}
                    <p
                        className="text-white/50 tracking-[0.15em] uppercase mt-5 mb-8"
                        style={{ fontFamily: "'Playfair Display', serif" }}
                    >
                        Expert Haircuts & Grooming
                    </p>

                    {/* Descrição */}
                    <p className="text-[15px] leading-[1.8] text-white/60 max-w-[480px] font-light mb-11">
                        Cortes clássicos, navalha tradicional e barba refinada.
                        Nossos barbeiros combinam técnica apurada com um
                        ambiente que respeita seu tempo — sem pressa, sem
                        compromisso com o genérico.
                    </p>

                    {/* Botões */}
                    <div className="flex items-center gap-4 flex-wrap">
                        <Link href="/book">
                            <ButtonBook>Agendar Agora</ButtonBook>
                        </Link>
                        <Link
                            href="/shop"
                            className="group inline-flex items-center gap-2 border border-white/25 text-white/70 px-9 py-4 text-[13px] tracking-[0.15em] uppercase transition-all duration-200 hover:-translate-y-0.5 hover:border-white/50 hover:text-white"
                        >
                            Conheça a Loja
                            <span className="transition-transform duration-200 group-hover:translate-x-1">
                                →
                            </span>
                        </Link>
                    </div>
                </div>
            </section>

            <section className="py-24 px-6 border-y border-white/10">
                <div className="max-w-[1200px] mx-auto">
                    {/* Header */}
                    <div className="flex items-center justify-center gap-6 mb-16">
                        <div className="w-20 h-px bg-gold" />
                        <span className="text-[11px] font-medium tracking-[0.3em] uppercase text-gold">
                            Você sabia?
                        </span>
                        <div className="w-20 h-px bg-gold" />
                    </div>

                    {/* Stats */}
                    <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-white/10">
                        {statsData.map((stat) => (
                            <article
                                key={stat.value}
                                className="flex flex-col items-center gap-2 py-8 px-6 group"
                            >
                                <h2
                                    className="text-6xl font-black text-gold leading-none"
                                    style={{
                                        fontFamily: "'Playfair Display', serif",
                                    }}
                                >
                                    <AnimatedNumber
                                        value={parseInt(stat.value)}
                                    />
                                </h2>
                                <div className="w-6 h-px bg-gold/40 my-1" />
                                <p className="text-white/70 text-[13px] tracking-[0.1em] uppercase text-center">
                                    {stat.label}
                                </p>
                                <p className="text-white/30 text-[11px] tracking-[0.15em] uppercase">
                                    {stat.sub}
                                </p>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            {/* Loja */}
            <section className="bg-secondary py-24 px-6">
                <div className="max-w-[1200px] mx-auto">
                    {/* Header */}
                    <div className="flex items-end justify-between mb-16">
                        <div>
                            <div className="flex items-center gap-3 mb-4">
                                <div className="w-8 h-px bg-gold" />
                                <span className="text-[11px] font-medium tracking-[0.3em] uppercase text-gold">
                                    Nossa Loja
                                </span>
                            </div>
                            <h2
                                className="text-5xl font-black text-white leading-tight"
                                style={{
                                    fontFamily: "'Playfair Display', serif",
                                }}
                            >
                                Produtos{" "}
                                <em className="italic text-gold">
                                    Selecionados
                                </em>
                            </h2>
                        </div>
                        <Link
                            href="/shop"
                            className="group hidden lg:inline-flex items-center gap-2 border border-white/25 text-white/70 px-7 py-3 text-[12px] tracking-[0.15em] uppercase transition-all duration-200 hover:border-white/50 hover:text-white"
                        >
                            Ver tudo
                            <span className="transition-transform duration-200 group-hover:translate-x-1">
                                →
                            </span>
                        </Link>
                    </div>

                    {/* Produtos */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-white/10">
                        {featuredProducts.map((product) => (
                            <Link
                                href="/shop"
                                key={product.name}
                                className="group relative bg-card p-8 flex flex-col gap-6 transition-colors duration-200 hover:bg-white/5"
                            >
                                {/* Badge */}
                                {product.badge && (
                                    <span className="absolute top-6 right-6 text-[10px] tracking-[0.2em] uppercase text-gold border border-gold/40 px-2 py-1">
                                        {product.badge}
                                    </span>
                                )}

                                {/* Imagem placeholder */}
                                <div className="aspect-square bg-white/5 flex items-center justify-center border border-white/10 group-hover:border-white/20 transition-colors duration-200">
                                    <div className="w-16 h-16 border border-white/20 rounded-full flex items-center justify-center">
                                        <div className="w-6 h-6 bg-gold/40 rounded-full" />
                                    </div>
                                </div>

                                {/* Info */}
                                <div className="flex flex-col gap-1">
                                    <span className="text-[10px] tracking-[0.25em] uppercase text-white/30">
                                        {product.category}
                                    </span>
                                    <h3
                                        className="text-white font-medium text-lg"
                                        style={{
                                            fontFamily:
                                                "'Playfair Display', serif",
                                        }}
                                    >
                                        {product.name}
                                    </h3>
                                    <p className="text-gold font-bold mt-1">
                                        {product.price}
                                    </p>
                                </div>

                                {/* Hover arrow */}
                                <div className="flex items-center gap-2 text-[11px] tracking-[0.15em] uppercase text-white/30 group-hover:text-white/60 transition-colors duration-200">
                                    <span>Ver produto</span>
                                    <span className="transition-transform duration-200 group-hover:translate-x-1">
                                        →
                                    </span>
                                </div>
                            </Link>
                        ))}
                    </div>

                    {/* Botão mobile */}
                    <div className="flex justify-center mt-10 lg:hidden">
                        <Link
                            href="/shop"
                            className="group inline-flex items-center gap-2 border border-white/25 text-white/70 px-7 py-3 text-[12px] tracking-[0.15em] uppercase transition-all duration-200 hover:border-white/50 hover:text-white"
                        >
                            Ver todos os produtos
                            <span className="transition-transform duration-200 group-hover:translate-x-1">
                                →
                            </span>
                        </Link>
                    </div>
                </div>
            </section>
        </>
    );
}
