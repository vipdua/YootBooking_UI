import { useNavigate } from "react-router-dom";

import {
    getUserFromToken,
} from "@/utils/tokenService";

import {
    messageService,
} from "@/services/messageService";

import "./SupportChatButton.scss";

export default function SupportChatButton() {

    const navigate =
        useNavigate();

    // ================= CURRENT USER =================
    const currentUser =
        getUserFromToken();

    // ================= HIDE STAFF =================
    if (
        currentUser?.role ===
        "STAFF"
    ) {
        return null;
    }

    // ================= OPEN CHAT =================
    const handleOpenChat =
        async () => {

            try {

                const res =

                    await messageService
                        .createConversation();

                const conversation =
                    res.data?.data;

                if (!conversation) {
                    return;
                }

                navigate(

                    `/chat?conversationId=${conversation.id}`
                );

            } catch (err) {

                console.error(

                    "Create conversation error:",

                    err
                );
            }
        };

    return (

        <button
            className="
                support-chat-button
            "

            onClick={
                handleOpenChat
            }
        >

            💬 Hỗ trợ

        </button>
    );
}