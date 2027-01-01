import type { CSSProperties } from "react";
import Image from "next/image";

import { cn } from "@/lib/utils";

import styles from "./flutes.module.css";

/**
* A photograph seen through ribbed glass that clears.
* The ribs repeat the vertical panelling on the clinic's reception wall.
*
* - "load": clears once when the page opens (hero photographs).
* - "swap": wipes in over whatever is underneath (changing photographs).
* - "scroll": clears as the photograph scrolls into view.
*
* The complete photograph is always rendered as the base layer, so it stays
* visible without JavaScript and when reduced motion is requested.
*/
export function Flutes({
    src,
    alt = "",
    sizes,
    position = "center",
    ribs = 9,
    mode = "load",
    className,
}: {
    src: string;
    alt?: string;
    sizes: string;
    position?: string;
    ribs?: number;
    mode?: "load" | "swap" | "scroll";
    className?: string;
}) {
    const image = {
        src,
        fill: true,
        sizes,
        className: "object-cover",
        style: { objectPosition: position },
    } as const;

    return (
        <div
            className={cn(styles.stage, styles[mode], className)}
            style={{ "--ribs": ribs } as CSSProperties}
        >
            <div className={styles.base}>
                <Image {...image} alt={alt} preload={mode === "load"} />
            </div>

            {Array.from({ length: ribs }, (_, rib) => (
                <div
                    key={rib}
                    aria-hidden="true"
                    className={styles.rib}
                    style={{ "--rib": rib } as CSSProperties}
                >
                    <div className={styles.lens}>
                        <Image
                            {...image}
                            alt=""
                            loading={mode === "scroll" ? "lazy" : "eager"}
                        />
                    </div>
                </div>
            ))}
        </div>
    );
}
