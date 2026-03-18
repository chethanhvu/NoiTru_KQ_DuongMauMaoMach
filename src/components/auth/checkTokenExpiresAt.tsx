//import { useState } from "react";

//const [currentUser, setCurrentUser] = useState({ username: '', code: '' });
//import { useNavigate } from 'react-router-dom';
import { NavigateFunction } from 'react-router-dom'; // Import type nếu cần TS

export const checkAndClearInvalidSession = async (navigate: NavigateFunction) => {
    //const navigate = useNavigate();
    const authToken = sessionStorage.getItem("authToken");
    const currentUserStr = sessionStorage.getItem("currentUser");
    const currentUserLocalStr = localStorage.getItem("currentUserLocal");
    const tokenExpiresAtStr = localStorage.getItem("tokenExpiresAt");

    //console.log("authToken", authToken);
    //console.log("currentUserStr", currentUserStr);
    //console.log("tokenExpiresAtStr", tokenExpiresAtStr);

    // Nếu thiếu token hoặc user → clear và ở lại signin
    if (!tokenExpiresAtStr || !authToken || !currentUserStr || !currentUserLocalStr) {
        localStorage.clear();
        sessionStorage.clear();
        //console.log("Clear vì thiếu token hoặc user");
        return;
    }

    // Parse expiresAt an toàn (xử lý format ISO với Z)
    let expiresAt: Date | null = null;
    try {
        // Cắt microsecond (từ '.' đến trước 'Z') để tránh lỗi parse ở một số browser
        let cleaned = tokenExpiresAtStr;
        const dotIndex = cleaned.lastIndexOf('.');
        if (dotIndex !== -1 && cleaned.endsWith('Z')) {
            cleaned = cleaned.substring(0, dotIndex) + 'Z';
        }

        expiresAt = new Date(cleaned);

        //console.log("Parsed expiresAt:", expiresAt.toISOString());

        if (isNaN(expiresAt.getTime())) {
            throw new Error("Invalid date");
        }
    } catch (e) {
        console.error("Lỗi parse tokenExpiresAt:", e);
        expiresAt = null;
    }

    const now = new Date(); // Thời gian hiện tại (local time, nhưng so sánh UTC ok vì expires là UTC)

    // Kiểm tra hết hạn
    const isExpiredOrInvalid = !expiresAt || expiresAt <= now;

    if (isExpiredOrInvalid) {
        localStorage.clear();
        sessionStorage.clear();
        console.log("Phiên đăng nhập đã hết hạn, vui lòng đăng nhập lại !", {
            expiresAt: expiresAt?.toISOString(),
            now: now.toISOString(),
            isExpired: isExpiredOrInvalid,
        });
        //alert("Clear vì token hết hạn hoặc invalid");
        alert("Phiên đăng nhập đã hết hạn, vui lòng đăng nhập lại !");
        return; // Ở lại signin
    }

    // Còn hạn → parse user và redirect theo role (giữ session)
    try {
        const user = JSON.parse(currentUserLocalStr);
        //console.log("Parsed user object:", user);  // Debug: xem toàn bộ object

        const userRole = user?.role; // hoặc lấy từ data.user nếu bạn lưu ở local
        //console.log("userRole:", userRole);

        if (userRole === 1 || userRole === 2) {
            navigate("/home", { replace: true });
        } else if (userRole === 4) {
            navigate("/danh-sach-benh-nhan-noi-tru", { replace: true });
        } else {
            // Role lạ → clear
            localStorage.clear();
            sessionStorage.clear();
        }
        //console.log("Session còn hạn → redirect theo role:", userRole);
    } catch (e) {
        console.error("Lỗi parse currentUser:", e);
        localStorage.clear();
        sessionStorage.clear();
    }
};