import {
    useEffect,
    useRef,
    useState,
} from "react";

import {
    Bell,
    CalendarDays,
    MessageCircle,
    CreditCard,
    CheckCheck,
} from "lucide-react";

import {
    useNavigate,
} from "react-router-dom";

import socketService from "@/services/socketService";

import {
    getCurrentUser,
} from "@/utils/tokenService";

import axiosClient from "@/services/axiosClient";

import "./NotificationBell.scss";

export default function NotificationBell() {

    // ================= STATE =================
    const [notifications, setNotifications] =
        useState([]);

    const [unreadCount, setUnreadCount] =
        useState(0);

    const [open, setOpen] =
        useState(false);

    // ================= REF =================
    const dropdownRef =
        useRef(null);

    // ================= NAVIGATE =================
    const navigate =
        useNavigate();

    // ================= CURRENT USER =================
    const currentUser =
        getCurrentUser();

    // ================= FETCH NOTIFICATIONS =================
    const fetchNotifications =
        async () => {

            try {

                const res =
                    await axiosClient.get(
                        "/notifications?page=1&limit=20"
                    );

                setNotifications(
                    res.data.data || []
                );

            } catch (err) {

                console.error(
                    "Fetch notifications error:",
                    err
                );
            }
        };

    // ================= FETCH UNREAD =================
    const fetchUnreadCount =
        async () => {

            try {

                const res =
                    await axiosClient.get(
                        "/notifications/unread-count"
                    );

                setUnreadCount(
                    res.data.data || 0
                );

            } catch (err) {

                console.error(
                    "Fetch unread count error:",
                    err
                );
            }
        };

    // ================= MARK ALL AS READ =================
    const markAllAsRead =
        async () => {

            try {

                const unread =
                    notifications.filter(
                        (n) => !n.isRead
                    );

                await Promise.all(

                    unread.map((n) =>

                        axiosClient.put(
                            `/notifications/${n.id}/read`
                        )
                    )
                );

                setNotifications((prev) =>

                    prev.map((item) => ({
                        ...item,
                        isRead: true,
                    }))
                );

                setUnreadCount(0);

            } catch (err) {

                console.error(
                    "Mark all as read failed:",
                    err
                );
            }
        };

    // ================= HANDLE CLICK =================
    const handleNotificationClick =
        async (notification) => {

            try {

                // unread -> read
                if (!notification.isRead) {

                    await axiosClient.put(
                        `/notifications/${notification.id}/read`
                    );

                    setUnreadCount((prev) =>
                        Math.max(prev - 1, 0)
                    );

                    setNotifications((prev) =>

                        prev.map((item) =>

                            item.id === notification.id
                                ? {
                                    ...item,
                                    isRead: true,
                                }
                                : item
                        )
                    );
                }

                // redirect
                if (notification.targetUrl) {

                    navigate(
                        notification.targetUrl
                    );
                }

                setOpen(false);

            } catch (error) {

                console.error(
                    "Mark notification failed:",
                    error
                );
            }
        };

    // ================= FORMAT TIME =================
    const formatTime = (
        date
    ) => {

        if (!date) {
            return "";
        }

        const now =
            new Date();

        const target =
            new Date(date);

        const diff =
            Math.floor(
                (now - target) / 1000
            );

        if (diff < 60) {
            return "Vừa xong";
        }

        if (diff < 3600) {

            return `${Math.floor(diff / 60)} phút trước`;
        }

        if (diff < 86400) {

            return `${Math.floor(diff / 3600)} giờ trước`;
        }

        return target.toLocaleString(
            "vi-VN",
            {
                day: "2-digit",
                month: "2-digit",
                hour: "2-digit",
                minute: "2-digit",
            }
        );
    };

    // ================= GET ICON =================
    const getNotificationIcon =
        (type) => {

            switch (type) {

                case "APPOINTMENT_CREATED":
                    return <CalendarDays size={18} />;

                case "CHAT_MESSAGE":
                    return <MessageCircle size={18} />;

                case "PAYMENT_SUCCESS":
                    return <CreditCard size={18} />;

                default:
                    return <Bell size={18} />;
            }
        };

    // ================= SOCKET =================
    useEffect(() => {

        if (!currentUser?.id) {
            return;
        }

        fetchNotifications();

        fetchUnreadCount();

        const timer = setTimeout(() => {

            const subscription =
                socketService.subscribeNotifications(

                    currentUser.id,

                    (notification) => {

                        setNotifications((prev) => [

                            {
                                ...notification,
                                animate: true,
                            },

                            ...prev,
                        ]);

                        setUnreadCount(
                            (prev) => prev + 1
                        );
                    }
                );

            return () => {
                subscription?.unsubscribe();
            };

        }, 1000);

        return () => {
            clearTimeout(timer);
        };

    }, [currentUser?.id]);

    // ================= REFRESH WHEN OPEN =================
    useEffect(() => {

        if (open) {

            fetchNotifications();

            fetchUnreadCount();
        }

    }, [open]);

    // ================= CLICK OUTSIDE =================
    useEffect(() => {

        const handleClickOutside = (
            e
        ) => {

            if (
                dropdownRef.current &&
                !dropdownRef.current.contains(e.target)
            ) {

                setOpen(false);
            }
        };

        document.addEventListener(
            "mousedown",
            handleClickOutside
        );

        return () => {

            document.removeEventListener(
                "mousedown",
                handleClickOutside
            );
        };

    }, []);

    return (

        <div
            className="
                notification-bell
            "

            ref={dropdownRef}
        >

            {/* BUTTON */}
            <button
                className="
                    notification-bell__button
                "

                onClick={() =>
                    setOpen(!open)
                }
            >

                <Bell
                    size={22}
                    strokeWidth={2.2}
                    color="#ffffff"
                />

                {unreadCount > 0 && (

                    <span
                        className="
                            notification-bell__badge
                        "
                    >

                        {unreadCount}

                    </span>
                )}

            </button>

            {/* DROPDOWN */}
            {open && (

                <div
                    className="
                        notification-bell__dropdown
                    "
                >

                    {/* HEADER */}
                    <div
                        className="
                            notification-bell__header
                        "
                    >

                        <span>
                            Thông báo
                        </span>

                        {unreadCount > 0 && (

                            <button
                                className="
                                    notification-bell__read-all
                                "

                                onClick={
                                    markAllAsRead
                                }
                            >

                                <CheckCheck size={16} />

                                Đọc tất cả

                            </button>
                        )}

                    </div>

                    {/* LIST */}
                    <div
                        className="
                            notification-bell__list
                        "
                    >

                        {notifications.length === 0 && (

                            <div
                                className="
                                    notification-bell__empty
                                "
                            >

                                Chưa có thông báo

                            </div>
                        )}

                        {notifications.map(
                            (notification) => (

                                <div

                                    key={notification.id}

                                    className={`
                                        notification-bell__item
                                        ${!notification.isRead
                                            ? "unread"
                                            : ""}
                                        ${notification.animate
                                            ? "animate"
                                            : ""}
                                    `}

                                    onClick={() =>
                                        handleNotificationClick(
                                            notification
                                        )
                                    }
                                >

                                    {/* ICON */}
                                    <div
                                        className="
                                            notification-bell__icon
                                        "
                                    >

                                        {
                                            getNotificationIcon(
                                                notification.type
                                            )
                                        }

                                    </div>

                                    {/* BODY */}
                                    <div
                                        className="
                                            notification-bell__body
                                        "
                                    >

                                        <div
                                            className="
                                                notification-bell__title
                                            "
                                        >

                                            {
                                                notification.title
                                            }

                                        </div>

                                        <div
                                            className="
                                                notification-bell__content
                                            "
                                        >

                                            {
                                                notification.content
                                            }

                                        </div>

                                        <div
                                            className="
                                                notification-bell__time
                                            "
                                        >

                                            {
                                                formatTime(
                                                    notification.createdAt
                                                )
                                            }

                                        </div>

                                    </div>

                                </div>
                            )
                        )}

                    </div>

                </div>
            )}

        </div>
    );
}