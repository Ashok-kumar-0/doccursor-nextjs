// components/LayoutWrapper.tsx
"use client";

import { usePathname } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useEffect } from "react";
import DoccureScripts from "@/components/DoccureScripts";
import CallModals from "./CallModals";


export default function LayoutWrapper({ children }: { children: React.ReactNode }) {
    DoccureScripts();
    useEffect(() => {
        require("bootstrap/dist/js/bootstrap.bundle.min.js");
        
    }, []);
    const pathname = usePathname();

    const isChatPage = pathname.includes("/chat");

    return (
        <body className={isChatPage ? "chat-page" : "min-h-full flex flex-col"}>
            <div className="main-wrapper">
                
                {/* ❗ Hide header/footer on chat page (optional but recommended) */}
                 <Header />

                {children}

                {!isChatPage && <Footer />}
            </div>
            <CallModals/>
        </body>
    );
}