import axios from "axios";

const airbnbApi = axios.create({
    baseURL: "https://airbnbnew.cybersoft.edu.vn/api",
    headers: {
        "Content-Type": "application/json",
    },
});

airbnbApi.interceptors.request.use(
    (config) => {
        // Token CyberSoft dùng để gọi API
        config.headers.tokenCybersoft =
            "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ0ZW5Mb3AiOiJOb2RlanMgNTYiLCJIZXRIYW5TdHJpbmciOiIxOC8wMi8yMDI3IiwiSGV0SGFuVGltZSI6IjE4MDI5MDg4MDAwMDAiLCJuYmYiOjE3ODQzMDc2MDAsImV4cCI6MTgwMzA1NjQwMH0.RiaDcTrAFwAGAxBXfijN58m_wjU4g28CRAAloAObq1U";

        // Token đăng nhập của user
        const accessToken =
            localStorage.getItem("airbnb_accessToken");

        if (accessToken) {
            config.headers.Authorization =
                `Bearer ${accessToken}`;
        }

        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

export default airbnbApi;