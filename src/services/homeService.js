import publicRequest from "./publicRequest";

export const homeService = {

    getBanners(position) {
        return publicRequest.get("/banners", {
            params: { position }
        });
    }

};