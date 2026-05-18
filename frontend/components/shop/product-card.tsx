import { Product } from "@/types/product";

export const ProductCard = ({ product }: { product: Product }) => {
    return (
        <div className="group relative bg-background p-8 flex flex-col gap-6 transition-colors duration-200 hover:bg-white/5 cursor-pointer">
            {/* Imagem placeholder */}
            <div className="aspect-square bg-white/5 flex items-center justify-center border border-white/10 group-hover:border-white/20 transition-colors duration-200">
                <div className="w-16 h-16 border border-white/20 rounded-full flex items-center justify-center">
                    <div className="w-6 h-6 bg-gold/40 rounded-full" />
                </div>
            </div>

            {/* Info */}
            <div className="flex flex-col gap-1">
                <span className="text-[10px] tracking-[0.25em] uppercase text-white/30">
                    {product.categoryName}
                </span>
                <h3
                    className="text-white font-medium text-lg"
                    style={{
                        fontFamily: "'Playfair Display', serif",
                    }}
                >
                    {product.name}
                </h3>
                <p className="text-white/30 text-[12px] leading-relaxed mt-1">
                    {product.name}
                </p>
            </div>

            {/* Footer do card */}
            <div className="flex items-center justify-between mt-auto">
                <span className="text-gold font-bold text-lg">
                    R$ {product.unitPrice.toFixed(2).replace(".", ",")}
                </span>
                <button className="text-[11px] tracking-[0.15em] uppercase text-white/30 border border-white/10 px-4 py-2 hover:border-gold hover:text-gold transition-all duration-200">
                    Adicionar
                </button>
            </div>
        </div>
    );
};
