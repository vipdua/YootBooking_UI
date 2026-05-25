import SockJS from "sockjs-client";
import { Client } from "@stomp/stompjs";

import {
    getAccessToken,
} from "@/utils/tokenService";

class SocketService {

    client = null;

    connected = false;

    // ================= CONNECT =================
    connect(onConnected) {

        // tránh connect nhiều lần
        if (
            this.client &&
            this.connected
        ) {
            return;
        }

        const token =
            getAccessToken();

        const socket =
            new SockJS(
                `http://localhost:8080/ws-chat?token=${token}`
            );

        this.client =
            new Client({

                webSocketFactory:
                    () => socket,

                reconnectDelay: 5000,

                debug: (str) => {
                    console.log(
                        "STOMP:",
                        str
                    );
                },

                // ================= CONNECTED =================
                onConnect: () => {

                    console.log(
                        "Socket connected"
                    );

                    this.connected =
                        true;

                    onConnected?.();
                },

                // ================= ERROR =================
                onStompError:
                    (frame) => {

                        console.error(
                            "Broker error:",
                            frame
                        );
                    },

                // ================= CLOSE =================
                onWebSocketClose:
                    () => {

                        console.log(
                            "Socket closed"
                        );

                        this.connected =
                            false;
                    },
            });

        this.client.activate();
    }

    // ================= SUBSCRIBE =================
    subscribeConversation(
        conversationId,
        callback
    ) {

        if (
            !this.client ||
            !this.connected
        ) {

            console.warn(
                "Socket chưa connected"
            );

            return null;
        }

        return this.client.subscribe(

            `/topic/conversation/${conversationId}`,

            (message) => {

                const body =
                    JSON.parse(
                        message.body
                    );

                callback?.(body);
            }
        );
    }

    // ================= SUBSCRIBE NOTIFICATIONS =================
    subscribeNotifications(
        userId,
        callback
    ) {

        if (
            !this.client ||
            !this.connected
        ) {

            console.warn(
                "Socket chưa connected"
            );

            return null;
        }

        return this.client.subscribe(

            `/topic/notifications/${userId}`,

            (message) => {

                const body =
                    JSON.parse(
                        message.body
                    );

                callback?.(body);
            }
        );
    }

    // ================= SEND =================
    sendMessage(data) {

        if (
            !this.client ||
            !this.connected
        ) {
            return;
        }

        const token =
            getAccessToken();

        this.client.publish({

            destination:
                "/app/chat.send",

            body:
                JSON.stringify({

                    ...data,

                    token,
                }),
        });
    }

    // ================= DISCONNECT =================
    disconnect() {

        if (this.client) {

            this.client.deactivate();

            this.connected =
                false;

            console.log(
                "Socket disconnected"
            );
        }
    }
}

export default new SocketService();