"use client";

import { useEffect, useState } from "react";
import { Navbar } from "./navbar";

export function NavbarWrapper() {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return <Navbar transparent={!scrolled} />;
}
