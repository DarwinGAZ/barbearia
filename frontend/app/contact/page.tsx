import { contactPageData } from "@/data/siteData";

export default function Contact() {
    return (
        <div className="py-16">
            <h1 className="text-4xl font-bold mb-8">Contact</h1>
            <p className="text-lg text-muted-foreground">
                Entre em contato conosco.
            </p>
            <div className="mt-8">
                <p>Email: contato@barbearia.com</p>
                <p>Telefone: (85) 99999-9999</p>
            </div>
        </div>
    );
}
