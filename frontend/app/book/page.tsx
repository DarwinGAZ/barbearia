"use client";

import { CalendarBookedDates } from "@/components/calendar-book";
import { useState } from "react";

const services = [
    { id: "corte", label: "Corte Clássico", duration: "45min", price: "R$ 45" },
    {
        id: "barba",
        label: "Barba Tradicional",
        duration: "30min",
        price: "R$ 35",
    },
    { id: "navalha", label: "Navalha", duration: "30min", price: "R$ 40" },
    {
        id: "completo",
        label: "Pacote Completo",
        duration: "1h30",
        price: "R$ 99",
    },
];

export default function Book() {
    const [selectedService, setSelectedService] = useState<string | null>(null);
    const [selectedTime, setSelectedTime] = useState<string | null>(null);
    const [selectedDate, setSelectedDate] = useState<Date | undefined>(
        undefined,
    );

    const formatDate = (date: Date | undefined) => {
        if (!date) return "—";
        return date.toLocaleDateString("pt-BR", {
            day: "2-digit",
            month: "long",
            year: "numeric",
        });
    };

    return (
        <div className="min-h-screen bg-background pt-28 pb-20 px-6">
            <div className="max-w-[1200px] mx-auto">
                {/* Header */}
                <div className="mb-16">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="w-8 h-px bg-gold" />
                        <span className="text-[11px] tracking-[0.3em] uppercase text-gold">
                            Agendamento
                        </span>
                    </div>
                    <h1
                        className="text-5xl font-black text-foreground"
                        style={{ fontFamily: "'Playfair Display', serif" }}
                    >
                        Reserve seu{" "}
                        <em className="italic text-gold">horário</em>
                    </h1>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-8">
                    {/* Esquerda - Formulário */}
                    <div className="flex flex-col gap-8">
                        {/* Serviço */}
                        <div>
                            <p className="text-[11px] tracking-[0.25em] uppercase text-foreground mb-4">
                                01 — Escolha o serviço
                            </p>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                {services.map((s) => (
                                    <button
                                        key={s.id}
                                        onClick={() => setSelectedService(s.id)}
                                        className={`flex items-center justify-between p-4 border text-left transition-all duration-200 ${
                                            selectedService === s.id
                                                ? "border-gold bg-gold/5 text-foreground/30"
                                                : "border-white/10 text-white/50 hover:border-white/30 hover:text-white/80"
                                        }`}
                                    >
                                        <div>
                                            <p className="text-[13px] text-foreground font-medium tracking-wide">
                                                {s.label}
                                            </p>
                                            <p className="text-[11px] text-foreground/30 mt-0.5">
                                                {s.duration}
                                            </p>
                                        </div>
                                        <span
                                            className={`text-[13px] font-bold ${selectedService === s.id ? "text-gold" : "text-foreground/30"}`}
                                        >
                                            {s.price}
                                        </span>
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Data */}
                        <div>
                            <p className="text-[11px] tracking-[0.25em] uppercase text-foreground mb-4">
                                02 — Escolha a data
                            </p>
                            <CalendarBookedDates />
                        </div>
                    </div>

                    {/* Direita - Resumo */}
                    <div className="lg:sticky lg:top-28 h-fit border border-white/10 p-8 flex flex-col gap-6">
                        <div className="flex items-center gap-3">
                            <div className="w-4 h-px bg-gold" />
                            <span className="text-[10px] tracking-[0.3em] uppercase text-gold">
                                Resumo
                            </span>
                        </div>

                        <div className="flex flex-col gap-4">
                            <div className="flex justify-between items-center py-3 border-b border-white/10">
                                <span className="text-[12px] text-foreground/40 uppercase tracking-wider">
                                    Serviço
                                </span>
                                <span className="text-[13px] text-foreground">
                                    {selectedService
                                        ? services.find(
                                              (s) => s.id === selectedService,
                                          )?.label
                                        : "—"}
                                </span>
                            </div>
                            <div className="flex justify-between items-center py-3 border-b border-white/10">
                                <span className="text-[12px] text-foreground/40 uppercase tracking-wider">
                                    Data
                                </span>
                                <span className="text-[13px] text-foreground text-right">
                                    {formatDate(selectedDate)}
                                </span>
                            </div>
                            <div className="flex justify-between items-center py-3 border-b border-white/10">
                                <span className="text-[12px] text-foreground/40 uppercase tracking-wider">
                                    Horário
                                </span>
                                <span className="text-[13px] text-foreground">
                                    {selectedTime ?? "—"}
                                </span>
                            </div>
                            <div className="flex justify-between items-center py-3">
                                <span className="text-[12px] text-foreground/40 uppercase tracking-wider">
                                    Total
                                </span>
                                <span className="text-xl font-bold text-gold">
                                    {selectedService
                                        ? services.find(
                                              (s) => s.id === selectedService,
                                          )?.price
                                        : "—"}
                                </span>
                            </div>
                        </div>

                        <button className="w-full bg-gold text-background py-4 text-[12px] font-medium tracking-[0.2em] uppercase transition-all duration-200 hover:-translate-y-0.5 hover:bg-gold-hover mt-2">
                            Confirmar Agendamento
                        </button>

                        <p className="text-[11px] text-foreground/40 text-center tracking-wide">
                            Você receberá uma confirmação por email
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
