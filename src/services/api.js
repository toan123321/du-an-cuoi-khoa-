import axios from "axios";

const api = axios.create({
    baseURL: "https://airbnbnew.cybersoft.edu.vn/api",
    headers: {
        TokenCybersoft: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ0ZW5Mb3AiOiJOb2RlanMgNTYiLCJIZXRIYW5TdHJpbmciOiIxOC8wMi8yMDI3IiwiSGV0SGFuVGltZSI6IjE4MDI5MDg4MDAwMDAiLCJuYmYiOjE3ODQzMDc2MDAsImV4cCI6MTgwMzA1NjQwMH0.RiaDcTrAFwAGAxBXfijN58m_wjU4g28CRAAloAObq1U",
    },
});

export default api;