import React from "react";
import Image from "next/image";

export const Logo = ({ className }: { className?: string }) => {
    return (
        <div className={className}>
            <Image
                src="/shadoflow-logo.png"
                alt="ShadoFlow"
                width={155}
                height={34}
                className="w-auto h-full object-contain brightness-0 invert"
                priority
            />
        </div>
    );
};
