const API_GET_ROLE_VUX = `${import.meta.env.VITE_BACKEND_URL}${import.meta.env.VITE_SRC_PAGES_ROLES_GET_ROLE_URL}`;
const API_FIND_ROLE_VUX = `${import.meta.env.VITE_BACKEND_URL}${import.meta.env.VITE_SRC_PAGES_ROLES_FIND_ROLE_URL}`;
const API_ADD_ROLE_VUX = `${import.meta.env.VITE_BACKEND_URL}${import.meta.env.VITE_SRC_PAGES_ROLES_ADD_ROLE_URL}`;
const API_EDIT_ROLE_VUX = `${import.meta.env.VITE_BACKEND_URL}${import.meta.env.VITE_SRC_PAGES_ROLES_EDIT_ROLE_URL}`;
const API_DELETE_ROLE_VUX = `${import.meta.env.VITE_BACKEND_URL}${import.meta.env.VITE_SRC_PAGES_ROLES_DELETE_ROLE_URL}`;

//API LẤY DANH SÁCH QUYỀN - VUX
export interface RolesVuxResponse {
    Data: RolesVuxItem[];
}
export interface RolesVuxItem {
    id: number;
    role_code: string;
    role_name: string;
    active: number
}
export const fetchRolesVux = async (
): Promise<RolesVuxItem[]> => {
    try {
        const response = await fetch(API_GET_ROLE_VUX, {
            method: "GET", // Đây là GET, không cần body
            headers: {
                "Content-Type": "application/json",
                "Accept": "application/json",
            },
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        //console.log("data fetchRolesVux:", data);

        return data || [];
    } catch (err) {
        console.error("Lỗi gọi API GET ROLE:", err);
        return [];
    }
};

//API TÌM TÀI KHOẢN BẰNG ID - VUX
export interface FindRolesVuxResponse {
    Data: FindRolesVuxItem[];
}
export interface FindRolesVuxItem {
    id: number;
    role_code: string;
    role_name: string;
    active: number;
}
export const fetchFindRolesVuxItemById = async (
    id: number,
): Promise<FindRolesVuxItem | null> => {
    if (!id) {
        alert("Không tìm thấy id")
        //onsole.log("idlink trống, không gọi API");
        //console.warn("idlink trống, không gọi API");
        return null;
    }
    try {
        const response = await fetch(API_FIND_ROLE_VUX + `/${id}`, {
            method: "GET", // Đây là GET, không cần body
            headers: {
                "Content-Type": "application/json",
                Accept: "application/json",
            },
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        //console.log("result fetchFindUsersVuxItemById:", result);

        // Xử lý nếu API trả mảng
        if (Array.isArray(data)) {
            return data.length > 0 ? data[0] : null;
        }

        return data as FindRolesVuxItem;
    } catch (err) {
        console.error("Lỗi gọi API tìm quyền:", err);
        return null;
    }
};

//API THÊM TÀI KHOẢN - VUX
/**
 * Thêm tài khoản
 * @param body - Object body gửi lên server (đúng format backend yêu cầu)
 * @returns Promise<any> - Kết quả từ server { Code, Message, ... }
 */
export const fetchAddRolesVux = async (body: any): Promise<any> => {
    try {
        const response = await fetch(API_ADD_ROLE_VUX, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(body),
        });

        if (!response.ok) {
            throw new Error(`Lỗi HTTP: ${response.status} - ${response.statusText}`);
        }

        const data = await response.json();
        return data;
    } catch (error) {
        console.error("Lỗi khi thêm quyền:", error);
        throw error; // Để component xử lý tiếp nếu cần
    }
};

//API SỬA TÀI KHOẢN - VUX
/**
 * Sửa tài khoản
 * @param body - Object body gửi lên server (đúng format backend yêu cầu)
 * @returns Promise<any> - Kết quả từ server { Code, Message, ... }
 */
export const fetchEditRolesVux = async (body: any): Promise<any> => {
    try {
        const response = await fetch(API_EDIT_ROLE_VUX, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(body),
        });

        if (!response.ok) {
            throw new Error(`Lỗi HTTP: ${response.status} - ${response.statusText}`);
        }

        const data = await response.json();
        return data;
    } catch (error) {
        //console.error("Lỗi khi sửa tài khoản:", error);
        //throw error; // Để component xử lý tiếp nếu cần
    }
};