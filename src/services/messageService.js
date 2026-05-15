import axiosClient from "@/services/axiosClient";

export const messageService = {

    // ================= CREATE CONVERSATION =================
    createConversation() {

        return axiosClient.post(
            "/messages/conversations"
        );
    },

    // ================= GET MY CONVERSATIONS =================
    getMyConversations() {

        return axiosClient.get(
            "/messages/conversations"
        );
    },

    // ================= GET MESSAGES =================
    getMessages(
        conversationId,
        params = {}
    ) {

        return axiosClient.get(

            `/messages/conversation/${conversationId}`,

            {
                params,
            }
        );
    },

    // ================= SEND MESSAGE =================
    sendMessage(data) {

        return axiosClient.post(
            "/messages",
            data
        );
    },
};