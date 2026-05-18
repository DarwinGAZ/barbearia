import Link from "next/link";
import {
    footerColumns,
    footerPolicyLinks,
    footerSocialLinks,
} from "@/data/siteData";

export const Footer = () => {
    return (
        <footer className="bg-background border-t border-white/10 pt-20 pb-10 px-6">
            <div className="max-w-[1200px] mx-auto">
                {/* Top */}
                <div className="grid grid-cols-1 lg:grid-cols-[2fr_1fr_1fr_1fr] gap-16 pb-16 border-b border-white/10">
                    {/* Brand */}
                    <div className="flex flex-col gap-6">
                        <div>
                            <div className="flex items-center gap-3 mb-4">
                                <div className="w-6 h-px bg-gold" />
                                <span className="text-[10px] tracking-[0.3em] uppercase text-gold">
                                    Est. 2010
                                </span>
                            </div>
                            <h3
                                className="text-3xl font-black text-foreground"
                                style={{
                                    fontFamily: "'Playfair Display', serif",
                                }}
                            >
                                Barbearia{" "}
                                <em className="italic text-gold">Darwin</em>
                            </h3>
                        </div>
                        <p className="text-foreground/40 text-[13px] leading-[1.8] max-w-[280px]">
                            Cortes clássicos, navalha tradicional e barba
                            refinada. Técnica apurada num ambiente que respeita
                            seu tempo.
                        </p>
                        {/* Redes sociais */}
                        <div className="flex items-center gap-4">
                            {footerSocialLinks.map((s) => (
                                <Link
                                    key={s.label}
                                    href={s.href}
                                    className="w-9 h-9 border border-foreground/20 flex items-center justify-center text-[10px] tracking-widest text-foreground/40 hover:border-gold hover:text-gold transition-all duration-200"
                                >
                                    {s.label}
                                </Link>
                            ))}
                        </div>
                    </div>

                    {/* Links */}
                    {footerColumns.map((col) => (
                        <div key={col.title} className="flex flex-col gap-6">
                            <div className="flex items-center gap-3">
                                <div className="w-4 h-px bg-gold" />
                                <span className="text-[10px] tracking-[0.3em] uppercase text-gold">
                                    {col.title}
                                </span>
                            </div>
                            <ul className="flex flex-col gap-3">
                                {col.links.map((link) => (
                                    <li key={link.label}>
                                        <Link
                                            href={link.href}
                                            className="text-[13px] text-foreground/40 tracking-[0.05em] hover:text-foreground transition-colors duration-200"
                                        >
                                            {link.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                {/* Bottom */}
                <div className="flex flex-col lg:flex-row items-center justify-between gap-4 pt-8">
                    <p className="text-[11px] text-foreground/20 tracking-[0.15em] uppercase">
                        © {new Date().getFullYear()} Barbearia Darwin. Todos os
                        direitos reservados.
                    </p>
                    <div className="flex items-center gap-6">
                        {footerPolicyLinks.map((item) => (
                            <Link
                                key={item}
                                href="#"
                                className="text-[11px] text-foreground/20 tracking-[0.15em] uppercase hover:text-foreground/50 transition-colors duration-200"
                            >
                                {item}
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    );
};
