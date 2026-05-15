import { useEffect, useRef } from "react";

import MessageBubble from "./MessageBubble";

import MessageInput from "./MessageInput";

import {
    getUserFromToken,
} from "@/utils/tokenService";

import "./ChatWindow.scss";

export default function ChatWindow({

    conversation,

    messages,

    onSendMessage,
}) {

    // ================= CURRENT USER =================
    const currentUser =
        getUserFromToken();
    console.log("CURRENT USER:", currentUser);

    // ================= ROLE =================
    const isStaff =
        currentUser?.role ===
        "STAFF";

    // ================= DISPLAY INFO =================
    const displayName =

        isStaff
            ? conversation?.customerName
            : conversation?.supportStaffName;

    const displayAvatar =

        isStaff
            ? conversation?.customerAvatar
            : conversation?.supportStaffAvatar;

    // ================= SCROLL =================
    const bottomRef =
        useRef(null);

    useEffect(() => {

        bottomRef.current
            ?.scrollIntoView({

                behavior: "smooth",
            });

    }, [messages]);

    // ================= EMPTY =================
    if (!conversation) {

        return (

            <div className="chat-window chat-window--empty">

                <div
                    className="
                        chat-window__empty
                    "
                >

                    Chọn cuộc trò chuyện để bắt đầu

                </div>

            </div>
        );
    }

    return (

        <div className="chat-window">

            {/* HEADER */}
            <div className="chat-window__header">

                <div
                    className="
                        chat-window__user
                    "
                >

                    <div className="chat-window__avatar">

                        <img
                            src={
                                displayAvatar ||
                                "https://i.pravatar.cc/100"
                            }

                            alt={
                                displayName
                            }
                        />

                        <span className="chat-window__online" />

                    </div>

                    <div>

                        <h3>
                            {
                                displayName ||
                                "Unknown User"
                            }
                        </h3>

                        <span>
                            Đang hoạt động
                        </span>

                    </div>

                </div>

            </div>

            {/* BODY */}
            <div className="chat-window__body">

                {messages.map(
                    (message) => (

                        <MessageBubble

                            key={message.id}

                            message={message}

                            isMine={message.senderEmail === currentUser}
                        />
                    )
                )}

                <div ref={bottomRef} />

            </div>

            {/* INPUT */}
            <MessageInput
                onSendMessage={
                    onSendMessage
                }
            />

        </div>
    );
}