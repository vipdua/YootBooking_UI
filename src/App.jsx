import { ToastContainer } from "react-toastify";

import "react-toastify/dist/ReactToastify.css";

import { useEffect } from "react";

import AppRoutes from "@/routes/AppRoutes";

import socketService from "@/services/socketService";

function App() {

    useEffect(() => {

        socketService.connect(() => {

            console.log(
                "Global socket connected"
            );
        });

        return () => {

            socketService.disconnect();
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
                style={{
                    zIndex: 9999
                }}
            />

        </>
    );
}

export default App;