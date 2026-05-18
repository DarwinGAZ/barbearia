"use client";

import { LeftVisual } from "@/components/auth/leftVisual";
import Link from "next/link";

export default function Register() {
    return (
        <div className="min-h-screen bg-background flex pt-22">
            {/* Esquerda - Visual */}
            <LeftVisual />

            {/* Direita - Formulário */}
            <div className="flex-1 flex flex-col items-center justify-center px-6 py-16">
                <div className="w-full max-w-[400px]">
                    {/* Header */}
                    <div className="mb-10">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="w-6 h-px bg-gold" />
                            <span className="text-[10px] tracking-[0.3em] uppercase text-gold">
                                Criar conta
                            </span>
                        </div>
                        <h1
                            className="text-4xl font-black text-white"
                            style={{ fontFamily: "'Playfair Display', serif" }}
                        >
                            Criar sua{" "}
                            <em className="italic text-gold">conta</em>
                        </h1>
                    </div>

                    {/* Toggle */}
                    <div className="flex border border-white/10 mb-8">
                        <Link
                            href="/auth/login"
                            className="flex-1 py-2.5 text-[11px] tracking-[0.2em] uppercase text-center text-white/30 hover:text-white/60 transition-colors"
                        >
                            Entrar
                        </Link>
                        <div className="flex-1 py-2.5 text-[11px] tracking-[0.2em] uppercase text-center bg-gold text-foreground font-medium">
                            Cadastrar
                        </div>
                    </div>

                    {/* Campos */}
                    <div className="flex flex-col gap-4">
                        <div className="flex flex-col gap-1.5">
                            <label className="text-[11px] tracking-[0.2em] uppercase text-white/30">
                                Nome completo
                            </label>
                            <input
                                type="text"
                                placeholder="João Silva"
                                className="bg-transparent border border-white/10 text-white/70 placeholder:text-white/20 px-4 py-3 text-[13px] focus:outline-none focus:border-gold transition-colors duration-200"
                            />
                        </div>

                        <div className="flex flex-col gap-1.5">
                            <label className="text-[11px] tracking-[0.2em] uppercase text-white/30">
                                Email
                            </label>
                            <input
                                type="email"
                                placeholder="joao@email.com"
                                className="bg-transparent border border-white/10 text-white/70 placeholder:text-white/20 px-4 py-3 text-[13px] focus:outline-none focus:border-gold transition-colors duration-200"
                            />
                        </div>

                        <div className="flex flex-col gap-1.5">
                            <label className="text-[11px] tracking-[0.2em] uppercase text-white/30">
                                Telefone
                            </label>
                            <input
                                type="tel"
                                placeholder="(81) 99999-9999"
                                className="bg-transparent border border-white/10 text-white/70 placeholder:text-white/20 px-4 py-3 text-[13px] focus:outline-none focus:border-gold transition-colors duration-200"
                            />
                        </div>

                        <div className="flex flex-col gap-1.5">
                            <label className="text-[11px] tracking-[0.2em] uppercase text-white/30">
                                Senha
                            </label>
                            <input
                                type="password"
                                placeholder="••••••••"
                                className="bg-transparent border border-white/10 text-white/70 placeholder:text-white/20 px-4 py-3 text-[13px] focus:outline-none focus:border-gold transition-colors duration-200"
                            />
                        </div>

                        <div className="flex flex-col gap-1.5">
                            <label className="text-[11px] tracking-[0.2em] uppercase text-white/30">
                                Confirmar senha
                            </label>
                            <input
                                type="password"
                                placeholder="••••••••"
                                className="bg-transparent border border-white/10 text-white/70 placeholder:text-white/20 px-4 py-3 text-[13px] focus:outline-none focus:border-gold transition-colors duration-200"
                            />
                        </div>
                    </div>

                    {/* Botão */}
                    <Link
                        href="/login"
                        className="block w-full bg-gold text-foreground py-4 text-[12px] font-medium tracking-[0.2em] uppercase transition-all duration-200 hover:-translate-y-0.5 hover:bg-gold-hover mt-8 text-center"
                    >
                        Criar conta
                    </Link>

                    {/* Divider */}
                    <div className="flex items-center gap-4 my-6">
                        <div className="flex-1 h-px bg-white/10" />
                    </div>
                </div>
            </div>
        </div>
    );
}
