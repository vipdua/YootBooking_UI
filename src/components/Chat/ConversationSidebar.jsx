import {
    getUserFromToken,
} from "@/utils/tokenService";

import "./ConversationSidebar.scss";

export default function ConversationSidebar({

    conversations,

    activeConversation,

    onSelectConversation,
}) {

    // ================= CURRENT USER =================
    const currentUser =
        getUserFromToken();

    const isStaff =
        currentUser?.includes?.(
            "@"
        ) === true;

    // ================= TIME =================
    const formatTime = (
        date
    ) => {

        if (!date) {
            return "";
        }

        return new Date(date)
            .toLocaleTimeString(
                "vi-VN",
                {
                    hour: "2-digit",
                    minute: "2-digit",
                }
            );
    };

    return (

        <div className="conversation-sidebar">

            {/* HEADER */}
            <div className="conversation-sidebar__header">

                <h2>
                    Tin nhắn
                </h2>

            </div>

            {/* LIST */}
            <div className="conversation-sidebar__list">

                {conversations.length === 0 && (

                    <div
                        className="
                            conversation-sidebar__empty
                        "
                    >

                        Chưa có cuộc trò chuyện

                    </div>
                )}

                {conversations.map(
                    (conversation) => {

                        const isActive =
                            activeConversation?.id ===
                            conversation.id;

                        // ================= DISPLAY =================
                        const displayName =

                            currentUser ===
                                conversation.supportStaffName

                                ? conversation.customerName
                                : conversation.supportStaffName;

                        const displayAvatar =

                            currentUser ===
                                conversation.supportStaffName

                                ? conversation.customerAvatar
                                : conversation.supportStaffAvatar;

                        return (

                            <div
                                key={
                                    conversation.id
                                }

                                className={`
                                    conversation-sidebar__item
                                    ${isActive
                                        ? "active"
                                        : ""}
                                `}

                                onClick={() =>
                                    onSelectConversation?.(
                                        conversation
                                    )
                                }
                            >

                                {/* AVATAR */}
                                <div
                                    className="
        conversation-sidebar__avatar
    "
                                >

                                    <img
                                        src={
                                            displayAvatar ||
                                            "https://i.pravatar.cc/100"
                                        }

                                        alt={
                                            displayName
                                        }
                                    />

                                    <span
                                        className="
            conversation-sidebar__online
        "
                                    />

                                </div>

                                {/* INFO */}
                                <div
                                    className="
                                        conversation-sidebar__info
                                    "
                                >

                                    {/* TOP */}
                                    <div
                                        className="
                                            conversation-sidebar__top
                                        "
                                    >

                                        <h4>
                                            {
                                                displayName ||
                                                "Unknown User"
                                            }
                                        </h4>

                                        <span>
                                            {
                                                formatTime(
                                                    conversation.lastMessageTime
                                                )
                                            }
                                        </span>

                                    </div>

                                    {/* LAST MESSAGE */}
                                    <p>

                                        {
                                            conversation.lastMessage ||
                                            "Chưa có tin nhắn"
                                        }

                                    </p>

                                </div>

                            </div>
                        );
                    }
                )}

            </div>

        </div>
    );
}