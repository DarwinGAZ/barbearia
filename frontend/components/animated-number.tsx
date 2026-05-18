"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export const AnimatedNumber = ({ value }: { value: number }) => {
    const ref = useRef<HTMLSpanElement>(null);

    useEffect(() => {
        const obj = { val: 0 };

        gsap.to(obj, {
            val: value,
            duration: 2,
            ease: "power3.out",
            scrollTrigger: {
                trigger: ref.current,
                start: "top 80%",
                once: true,
            },
            onUpdate: () => {
                if (ref.current) {
                    ref.current.textContent = Math.floor(obj.val).toString();
                }
            },
        });
    }, [value]);

    return <span ref={ref}>0</span>;
};
