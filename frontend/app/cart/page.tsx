"use client";

import { useState } from "react";
import Link from "next/link";

const initialItems = [
    { id: 1, name: "Pomada Matte", category: "Cabelo", price: 49.9, qty: 1 },
    { id: 2, name: "Óleo de Barba", category: "Barba", price: 69.9, qty: 2 },
    {
        id: 3,
        name: "Kit Barba Completo",
        category: "Kits",
        price: 149.9,
        qty: 1,
    },
];

export default function Cart() {
    const [items, setItems] = useState(initialItems);

    const updateQty = (id: number, delta: number) => {
        setItems((prev) =>
            prev
                .map((item) =>
                    item.id === id ? { ...item, qty: item.qty + delta } : item,
                )
                .filter((item) => item.qty > 0),
        );
    };

    const subtotal = items.reduce(
        (acc, item) => acc + item.price * item.qty,
        0,
    );
    const shipping = subtotal > 200 ? 0 : 19.9;
    const total = subtotal + shipping;

    return (
        <div className="min-h-screen bg-background pt-28 pb-24 px-6">
            <div className="max-w-[1200px] mx-auto">
                {/* Header */}
                <div className="mb-16">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="w-8 h-px bg-gold" />
                        <span className="text-[11px] tracking-[0.3em] uppercase text-gold">
                            Sua Sacola
                        </span>
                    </div>
                    <h1
                        className="text-5xl font-black text-foreground"
                        style={{ fontFamily: "'Playfair Display', serif" }}
                    >
                        Carrinho de{" "}
                        <em className="italic text-gold">Compras</em>
                    </h1>
                </div>

                {items.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-32 gap-6 border border-border">
                        <div className="w-16 h-16 border border-border rounded-full flex items-center justify-center">
                            <div className="w-6 h-6 bg-gold/30 rounded-full" />
                        </div>
                        <div className="text-center">
                            <p
                                className="text-foreground font-medium mb-1"
                                style={{
                                    fontFamily: "'Playfair Display', serif",
                                }}
                            >
                                Sua sacola está vazia
                            </p>
                            <p className="text-muted-foreground text-[13px]">
                                Adicione produtos da nossa loja
                            </p>
                        </div>
                        <Link
                            href="/shop"
                            className="bg-gold text-background px-8 py-3 text-[12px] font-medium tracking-[0.2em] uppercase transition-all duration-200 hover:-translate-y-0.5 hover:bg-gold-hover"
                        >
                            Ir para a loja
                        </Link>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-8">
                        {/* Esquerda - Itens */}
                        <div className="flex flex-col gap-px bg-border">
                            {items.map((item) => (
                                <div
                                    key={item.id}
                                    className="bg-background flex items-center gap-6 p-6"
                                >
                                    {/* Imagem placeholder */}
                                    <div className="w-20 h-20 shrink-0 border border-border flex items-center justify-center">
                                        <div className="w-7 h-7 border border-border rounded-full flex items-center justify-center">
                                            <div className="w-3 h-3 bg-gold/40 rounded-full" />
                                        </div>
                                    </div>

                                    {/* Info */}
                                    <div className="flex-1 min-w-0">
                                        <span className="text-[10px] tracking-[0.25em] uppercase text-muted-foreground">
                                            {item.category}
                                        </span>
                                        <h3
                                            className="text-foreground font-medium mt-0.5"
                                            style={{
                                                fontFamily:
                                                    "'Playfair Display', serif",
                                            }}
                                        >
                                            {item.name}
                                        </h3>
                                        <p className="text-gold font-bold text-sm mt-1">
                                            R${" "}
                                            {item.price
                                                .toFixed(2)
                                                .replace(".", ",")}
                                        </p>
                                    </div>

                                    {/* Quantidade */}
                                    <div className="flex items-center border border-border">
                                        <button
                                            onClick={() =>
                                                updateQty(item.id, -1)
                                            }
                                            className="w-9 h-9 flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted transition-colors text-lg"
                                        >
                                            −
                                        </button>
                                        <span className="w-9 h-9 flex items-center justify-center text-[13px] text-foreground border-x border-border">
                                            {item.qty}
                                        </span>
                                        <button
                                            onClick={() =>
                                                updateQty(item.id, 1)
                                            }
                                            className="w-9 h-9 flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted transition-colors text-lg"
                                        >
                                            +
                                        </button>
                                    </div>

                                    {/* Total item */}
                                    <div className="text-right shrink-0 w-24">
                                        <p className="text-foreground font-bold">
                                            R${" "}
                                            {(item.price * item.qty)
                                                .toFixed(2)
                                                .replace(".", ",")}
                                        </p>
                                        <button
                                            onClick={() =>
                                                updateQty(item.id, -item.qty)
                                            }
                                            className="text-[10px] tracking-[0.15em] uppercase text-muted-foreground hover:text-destructive transition-colors mt-1"
                                        >
                                            Remover
                                        </button>
                                    </div>
                                </div>
                            ))}

                            {/* Continuar comprando */}
                            <div className="bg-background pt-6">
                                <Link
                                    href="/shop"
                                    className="group inline-flex items-center gap-2 text-[11px] tracking-[0.2em] uppercase text-muted-foreground hover:text-foreground transition-colors"
                                >
                                    <span className="transition-transform duration-200 group-hover:-translate-x-1">
                                        ←
                                    </span>
                                    Continuar comprando
                                </Link>
                            </div>
                        </div>

                        {/* Direita - Resumo */}
                        <div className="lg:sticky lg:top-28 h-fit border border-border p-8 flex flex-col gap-6 bg-card">
                            <div className="flex items-center gap-3">
                                <div className="w-4 h-px bg-gold" />
                                <span className="text-[10px] tracking-[0.3em] uppercase text-gold">
                                    Resumo do pedido
                                </span>
                            </div>

                            {/* Cupom */}
                            <div className="flex gap-2">
                                <input
                                    type="text"
                                    placeholder="Cupom de desconto"
                                    className="flex-1 bg-transparent border border-border text-foreground placeholder:text-muted-foreground px-3 py-2 text-[12px] focus:outline-none focus:border-gold transition-colors"
                                />
                                <button className="border border-border text-muted-foreground px-4 py-2 text-[11px] tracking-[0.15em] uppercase hover:border-foreground hover:text-foreground transition-colors">
                                    Aplicar
                                </button>
                            </div>

                            <div className="h-px bg-border" />

                            {/* Valores */}
                            <div className="flex flex-col gap-3">
                                <div className="flex justify-between">
                                    <span className="text-[12px] text-muted-foreground uppercase tracking-wider">
                                        Subtotal
                                    </span>
                                    <span className="text-[13px] text-foreground">
                                        R${" "}
                                        {subtotal.toFixed(2).replace(".", ",")}
                                    </span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-[12px] text-muted-foreground uppercase tracking-wider">
                                        Frete
                                    </span>
                                    <span
                                        className={`text-[13px] ${shipping === 0 ? "text-emerald-500" : "text-foreground"}`}
                                    >
                                        {shipping === 0
                                            ? "Grátis"
                                            : `R$ ${shipping.toFixed(2).replace(".", ",")}`}
                                    </span>
                                </div>
                                {shipping > 0 && (
                                    <p className="text-[10px] text-muted-foreground tracking-wide">
                                        Frete grátis acima de R$ 200,00
                                    </p>
                                )}
                            </div>

                            <div className="h-px bg-border" />

                            <div className="flex justify-between items-center">
                                <span className="text-[12px] text-muted-foreground uppercase tracking-wider">
                                    Total
                                </span>
                                <span className="text-2xl font-bold text-gold">
                                    R$ {total.toFixed(2).replace(".", ",")}
                                </span>
                            </div>

                            <button className="w-full bg-gold text-background py-4 text-[12px] font-medium tracking-[0.2em] uppercase transition-all duration-200 hover:-translate-y-0.5 hover:bg-gold-hover">
                                Finalizar Compra
                            </button>

                            <div className="flex flex-col gap-2">
                                {[
                                    "Pagamento seguro",
                                    "Troca em até 30 dias",
                                    "Suporte via WhatsApp",
                                ].map((item) => (
                                    <div
                                        key={item}
                                        className="flex items-center gap-2"
                                    >
                                        <div className="w-1 h-1 bg-gold rounded-full" />
                                        <span className="text-[11px] text-muted-foreground tracking-wide">
                                            {item}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
