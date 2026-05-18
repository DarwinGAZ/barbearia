export type MenuItem = {
    title: string;
    url: string;
};

export type StatItem = {
    value: string;
    label: string;
    sub: string;
};

export type ProductItem = {
    name: string;
    price: string;
    category: string;
    badge: string | null;
};

export type FooterLink = {
    label: string;
    href: string;
};

export type FooterColumn = {
    title: string;
    links: FooterLink[];
};

export type CtaLink = {
    label: string;
    href: string;
};

export const navbarMenuItems: MenuItem[] = [
    { title: "Home", url: "/" },
    { title: "Shop", url: "/shop" },
    { title: "Contact", url: "/contact" },
];

export const heroData = {
    eyebrow: "Est. 2010 · Recife",
    titlePrefix: "A Arte do",
    titleEmphasis: "Barbeiro",
    subtitle: "Expert Haircuts & Grooming",
    description:
        "Cortes clássicos, navalha tradicional e barba refinada. Nossos barbeiros combinam técnica apurada com um ambiente que respeita seu tempo — sem pressa, sem compromisso com o genérico.",
    primaryCta: { label: "Agendar Agora", href: "/booking" } as CtaLink,
    secondaryCta: { label: "Conheça a Loja", href: "/shop" } as CtaLink,
};

export const statsData: StatItem[] = [
    {
        value: "+1000",
        label: "Clientes satisfeitos",
        sub: "desde 2010",
    },
    {
        value: "15+",
        label: "Anos de experiência",
        sub: "no mercado",
    },
    {
        value: "90%",
        label: "Taxa de retorno",
        sub: "dos clientes",
    },
    {
        value: "4.9★",
        label: "Avaliação média",
        sub: "no Google",
    },
];

export const storeSection = {
    eyebrow: "Nossa Loja",
    titlePrefix: "Produtos",
    titleEmphasis: "Selecionados",
    ctaLabel: "Ver tudo",
    ctaHref: "/shop",
    mobileCtaLabel: "Ver todos os produtos",
    mobileCtaHref: "/shop",
};

export const featuredProducts: ProductItem[] = [
    {
        name: "Pomada Matte",
        price: "R$ 49,90",
        category: "Finalizador",
        badge: "Mais vendido",
    },
    {
        name: "Óleo de Barba",
        price: "R$ 69,90",
        category: "Barba",
        badge: null,
    },
    {
        name: "Shampoo Antiqueda",
        price: "R$ 54,90",
        category: "Cabelo",
        badge: "Novo",
    },
];

export const footerSocialLinks: FooterLink[] = [
    { label: "IG", href: "#" },
    { label: "FB", href: "#" },
    { label: "WA", href: "#" },
];

export const footerColumns: FooterColumn[] = [
    {
        title: "Navegação",
        links: [
            { label: "Home", href: "/" },
            { label: "Loja", href: "/shop" },
            { label: "Agendamento", href: "/booking" },
            { label: "Sobre", href: "/about" },
            { label: "Contato", href: "/contact" },
        ],
    },
    {
        title: "Contato",
        links: [
            { label: "Recife, PE", href: "#" },
            { label: "(81) 99999-9999", href: "tel:+5581999999999" },
            { label: "contato@darwin.com", href: "mailto:contato@darwin.com" },
            { label: "Seg–Sáb, 9h–20h", href: "#" },
        ],
    },
];

export const footerPolicyLinks: string[] = ["Privacidade", "Termos"];

export const bookPageData = {
    title: "Agendar Serviço",
    description: "Escolha uma data e horário para agendar seu serviço.",
    fields: {
        name: {
            label: "Seu Nome",
            placeholder: "Seu nome completo",
        },
        email: {
            label: "Email",
            placeholder: "seu@email.com",
        },
        date: {
            label: "Data",
        },
        time: {
            label: "Horário",
        },
    },
    submitLabel: "Agendar",
};

export const contactPageData = {
    title: "Contact",
    description: "Entre em contato conosco.",
    email: "contato@barbearia.com",
    phone: "(85) 99999-9999",
};

export const shopPageData = {
    title: "Shop",
    description: "Conheça nossos produtos disponíveis.",
};
