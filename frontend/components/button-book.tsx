import { Button } from "./ui/button";

type Props = {
    classname?: string;
    style?: React.CSSProperties;
    children?: React.ReactNode;
};

export const ButtonBook = ({ classname = "", style, children }: Props) => {
    return (
        <div>
            <Button
                className={`bg-gold text-foreground px-9 py-7 text-[13px] font-medium tracking-[0.15em] uppercase transition-transform duration-200 hover:-translate-y-0.5 hover:bg-gold-hover ${+classname}  `}
                style={style}
            >
                {children}
            </Button>
        </div>
    );
};
