import Header from "@/components/Header/Header";
import ChatBoxContainer from "@/components/Chat/ChatBoxContainer";
import { Outlet, useLocation, } from "react-router-dom";
import Footer from "../Footer/Footer";
import { useEffect, } from "react";
import { toast, } from "react-toastify";

import { usePreviousPath, } from "@/hooks/usePreviousPath";

export default function MainLayout() {

    const location = useLocation();

    usePreviousPath();

    // ================= CHAT PAGE =================
    const isChatPage = location.pathname.startsWith("/chat");

    // ================= SHOW CHAT =================
    const showChat = location.pathname === "/home" || location.pathname === "/appointment" || location.pathname.startsWith("/services");

    // ================= TOAST LISTENER =================
    useEffect(() => {

        if (
            location.state?.message
        ) {

            toast.error(
                location.state.message
            );

            // clear state
            window.history.replaceState(
                {},
                document.title
            );
        }

    }, [location]);

    // ================= UI LOGIC =================
    const isHome =
        location.pathname ===
        "/home";

    const noPadding =
        isHome;

    return (

        <>

            {/* HEADER */}
            {!isChatPage && (

                <Header />
            )}

            {/* MAIN */}
            <div
                className="
                    main-content
                "

                style={{
                    paddingTop:

                        noPadding ||
                            isChatPage

                            ? 0
                            : "40px"
                }}
            >

                <Outlet />

            </div>

            {/* FOOTER */}
            {!isChatPage && (

                <Footer />
            )}

            {/* CHAT SUPPORT */}
            {showChat && (

                <ChatBoxContainer />
            )}

        </>
    );
}