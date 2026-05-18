export function LeftVisual() {
    return (
        <div
            className="hidden lg:flex flex-col justify-between w-[45%] p-16 relative overflow-hidden"
            style={{
                backgroundImage:
                    "linear-gradient(135deg, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.4) 100%), url('/bg-home.jpg')",
                backgroundSize: "cover",
                backgroundPosition: "center",
            }}
        >
            <div>
                <div className="flex items-center gap-3 mb-6">
                    <div className="w-8 h-px bg-gold" />
                    <span className="text-[10px] tracking-[0.3em] uppercase text-gold">
                        Est. 2010 · Recife
                    </span>
                </div>
                <blockquote
                    className="text-4xl font-black text-white leading-tight"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                >
                    A arte começa <em className="italic text-gold">antes</em> da
                    cadeira.
                </blockquote>
                <p className="text-white/40 text-[13px] mt-4 leading-relaxed max-w-[320px]">
                    Agende seu horário, acompanhe seu histórico e gerencie seus
                    serviços com facilidade.
                </p>
            </div>
        </div>
    );
}
