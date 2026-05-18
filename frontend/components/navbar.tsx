"use client";

import Link from "next/link";
import { Menu, ShoppingCart, User } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
    NavigationMenu,
    NavigationMenuItem,
    NavigationMenuLink,
    NavigationMenuList,
    navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from "@/components/ui/sheet";
import { ButtonBook } from "./button-book";
import { ModeToggle } from "./theme-toggle";
import { navbarMenuItems } from "@/data/siteData";

interface NavbarProps {
    transparent?: boolean;
}

const Navbar = ({ transparent = false }: NavbarProps) => {
    const isTransparent = transparent;

    return (
        <section
            className={cn(
                "py-5 w-full transition-all duration-300 z-20 fixed",
                isTransparent
                    ? " top-0 left-0 right-0 z-50 bg-transparent"
                    : " bg-background border-b border-border",
            )}
        >
            <div className="max-w-[1200px] mx-auto px-6">
                {/* Desktop */}
                <nav className="hidden items-center justify-between lg:flex">
                    {/* Esquerda - Logo + Links */}
                    <div className="flex items-center gap-10">
                        <Link
                            href="/"
                            className={cn(
                                "text-sm font-medium tracking-[0.25em] uppercase transition-colors",
                                isTransparent
                                    ? "text-foreground hover:text-gold"
                                    : "text-foreground hover:text-foreground/70",
                            )}
                        >
                            Barbearia Darwin
                        </Link>

                        <NavigationMenu>
                            <NavigationMenuList>
                                {navbarMenuItems.map((item) => (
                                    <NavigationMenuItem key={item.title}>
                                        <NavigationMenuLink
                                            asChild
                                            className={cn(
                                                navigationMenuTriggerStyle(),
                                                "bg-transparent text-[13px] tracking-[0.1em] uppercase transition-colors",
                                                isTransparent
                                                    ? "text-foreground/60 hover:text-foreground hover:bg-transparent focus:bg-transparent"
                                                    : "text-muted-foreground hover:text-foreground hover:bg-transparent",
                                            )}
                                        >
                                            <Link href={item.url}>
                                                {item.title}
                                            </Link>
                                        </NavigationMenuLink>
                                    </NavigationMenuItem>
                                ))}
                            </NavigationMenuList>
                        </NavigationMenu>
                    </div>

                    {/* Direita */}
                    <div className="flex items-center gap-5">
                        <Link
                            href="/cart"
                            className={cn(
                                "transition-colors",
                                isTransparent
                                    ? "text-foreground/60 hover:text-foreground"
                                    : "text-muted-foreground hover:text-foreground",
                            )}
                        >
                            <ShoppingCart className="w-4 h-4" />
                        </Link>

                        <Link
                            href="/profile"
                            className={cn(
                                "transition-colors",
                                isTransparent
                                    ? "text-foreground/60 hover:text-foreground"
                                    : "text-muted-foreground hover:text-foreground",
                            )}
                        >
                            <User className="w-5 h-5" />
                        </Link>

                        <Link
                            href="/book"
                            className={cn(
                                "text-[12px] font-medium tracking-[0.15em] uppercase px-5 py-2 transition-all duration-200 hover:-translate-y-px",
                                isTransparent
                                    ? "bg-gold text-foreground hover:bg-gold-hover"
                                    : "bg-foreground text-background hover:bg-foreground/90",
                            )}
                        >
                            Agendar
                        </Link>

                        <ModeToggle />
                    </div>
                </nav>

                {/* Mobile */}
                <div className="block lg:hidden">
                    <div className="flex items-center justify-between">
                        <Link
                            href="/"
                            className={cn(
                                "text-sm font-medium tracking-[0.25em] uppercase",
                                isTransparent
                                    ? "text-white"
                                    : "text-foreground",
                            )}
                        >
                            Darwin
                        </Link>

                        <Sheet>
                            <SheetTrigger asChild>
                                <Button
                                    variant="outline"
                                    size="icon"
                                    className={cn(
                                        "transition-colors",
                                        isTransparent
                                            ? "border-white/30 text-white bg-transparent hover:bg-white/10 hover:text-white"
                                            : "",
                                    )}
                                >
                                    <Menu className="size-4" />
                                </Button>
                            </SheetTrigger>
                            <SheetContent className="overflow-y-auto">
                                <SheetHeader>
                                    <SheetTitle>
                                        <Link
                                            href="/"
                                            className="text-sm font-medium tracking-[0.25em] uppercase"
                                        >
                                            Barbearia Darwin
                                        </Link>
                                    </SheetTitle>
                                </SheetHeader>
                                <div className="flex flex-col gap-6 p-4 mt-4">
                                    {navbarMenuItems.map((item) => (
                                        <Link
                                            key={item.title}
                                            href={item.url}
                                            className="text-[13px] tracking-[0.15em] uppercase text-muted-foreground transition-colors hover:text-foreground"
                                        >
                                            {item.title}
                                        </Link>
                                    ))}
                                    <Link
                                        href="/booking"
                                        className="text-[12px] font-medium tracking-[0.15em] uppercase bg-foreground text-background px-5 py-3 text-center mt-2"
                                    >
                                        Agendar
                                    </Link>
                                </div>
                            </SheetContent>
                        </Sheet>
                    </div>
                </div>
            </div>
        </section>
    );
};

export { Navbar };
