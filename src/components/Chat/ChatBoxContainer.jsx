import { useState } from "react";

import ChatLayout from "./ChatLayout";
import SupportChatButton from "./SupportChatButton";

import "./ChatBoxContainer.scss";

export default function ChatBoxContainer() {

    // ================= OPEN =================
    const [open, setOpen] =
        useState(false);

    return (

        <div className="chat-box-container">

            {/* CHAT WINDOW */}
            {open && (

                <ChatLayout
                    onClose={() =>
                        setOpen(false)
                    }
                />
            )}

            {/* FLOATING BUTTON */}
            {!open && (

                <SupportChatButton
                    onOpen={() =>
                        setOpen(true)
                    }
                />
            )}

        </div>
    );
}