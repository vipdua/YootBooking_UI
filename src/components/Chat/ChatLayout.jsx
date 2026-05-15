import { useEffect, useState } from "react";
import ConversationSidebar from "./ConversationSidebar";
import ChatWindow from "./ChatWindow";
import socketService from "@/services/socketService";
import { messageService } from "@/services/messageService";
import { useSearchParams } from "react-router-dom";
import "./ChatLayout.scss";

export default function ChatLayout() {
    const [conversations, setConversations] = useState([]);
    const [activeConversation, setActiveConversation] = useState(null);
    const [messages, setMessages] = useState([]);
    const [searchParams] = useSearchParams();
    const conversationId = searchParams.get("conversationId");

    // ================= LOAD CONVERSATIONS =================
    const loadConversations =
        async () => {

            try {

                const res =
                    await messageService
                        .getMyConversations();

                const data =
                    res.data?.data || [];

                setConversations(data);

                // ================= AUTO SELECT =================
                if (conversationId) {

                    const found =
                        data.find(
                            (conversation) =>
                                conversation.id ===
                                Number(conversationId)
                        );

                    if (found) {

                        setActiveConversation(
                            found
                        );
                    }
                }

            } catch (err) {

                console.error(
                    "Load conversations error:",
                    err
                );
            }
        };

    // ================= LOAD MESSAGES =================
    const loadMessages =
        async (
            conversationId
        ) => {

            try {

                const res =
                    await messageService
                        .getMessages(
                            conversationId,
                            {
                                page: 1,
                                size: 50,
                                sortBy:
                                    "createdAt",
                                sortDir:
                                    "asc",
                            }
                        );

                setMessages(
                    res.data?.data || []
                );

            } catch (err) {

                console.error(
                    "Load messages error:",
                    err
                );
            }
        };

    // ================= FIRST LOAD =================
    useEffect(() => {

        loadConversations();

        socketService.connect(() => {

            console.log(
                "Socket fully connected"
            );
        });

        return () => {

            socketService.disconnect();
        };

    }, []);

    // ================= SUBSCRIBE =================
    useEffect(() => {

        if (
            !activeConversation
        ) {
            return;
        }

        loadMessages(
            activeConversation.id
        );

        const subscription =
            socketService
                .subscribeConversation(

                    activeConversation.id,

                    (message) => {

                        // chỉ append đúng conversation
                        if (
                            message.conversationId !==
                            activeConversation.id
                        ) {
                            return;
                        }

                        setMessages(
                            (prev) => {

                                // tránh duplicate
                                const exists =
                                    prev.some(
                                        (m) =>
                                            m.id ===
                                            message.id
                                    );

                                if (exists) {
                                    return prev;
                                }

                                return [
                                    ...prev,
                                    message,
                                ];
                            }
                        );
                    }
                );

        return () => {

            subscription?.unsubscribe();
        };

    }, [activeConversation?.id]);

    return (

        <div className="chat-layout">

            {/* SIDEBAR */}
            <ConversationSidebar
                conversations={
                    conversations
                }
                activeConversation={
                    activeConversation
                }
                onSelectConversation={
                    setActiveConversation
                }
            />

            {/* CHAT */}
            <ChatWindow
                conversation={
                    activeConversation
                }
                messages={
                    messages
                }
                onSendMessage={(
                    content
                ) => {

                    if (
                        !activeConversation
                    ) {
                        return;
                    }

                    socketService
                        .sendMessage({

                            conversationId:
                                activeConversation.id,

                            content,

                            type: "TEXT",
                        });
                }}
            />

        </div>
    );
}