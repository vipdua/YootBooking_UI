import { ToastContainer, toast } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';
import AppRoutes from '@/routes/AppRoutes'
import { useEffect } from "react";
import { chatSocket } from "./services/chatSocket";

function App() {
    useEffect(() => {

        chatSocket.connect((msg) => {
            console.log("Global message:", msg);

            if (msg?.content) {
                toast.info(`📩 ${msg.content}`);
            }
        });

        return () => {
            chatSocket.disconnect();
        };
    }, []);

    return (
        <>
            <AppRoutes />

            <ToastContainer
                position="top-right"
                autoClose={3000}
                newestOnTop
                pauseOnHover
                theme="colored"
                style={{ zIndex: 9999 }}
            />
        </>
    )
}

export default App;