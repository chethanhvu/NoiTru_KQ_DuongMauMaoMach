// src/services/api.ts

// Chỉ dùng /his-api ở dev → Vite proxy
// Ở production: nếu cùng domain thì dùng trực tiếp, nếu khác thì dùng Nginx proxy cùng cách
const API_HIS_PREFIX = '/api';

export const API_ENDPOINTS = {
    //MENU: `${import.meta.env.VITE_BACKEND_URL}`,
    //PATIENT_LIST: `${import.meta.env.VITE_BACKEND_HIS_URL}${import.meta.env.VITE_SRC_SERVICES_PATIENT_URL}`,
    PATIENT_LIST: `${API_HIS_PREFIX}${import.meta.env.VITE_SRC_SERVICES_PATIENT_URL}`,
    DMMM_LIST: `${API_HIS_PREFIX}${import.meta.env.VITE_SRC_SERVICES_DMMM_URL}`,

    // API lấy kết quả lab theo idlink (GET)
    RESULT_LAB_BY_IDLINK: (idlink: string) =>
        // `${API_HIS_PREFIX}/api/EMR/v1/EmrResultLab/GetEmrResultLabByIdlink/${idlink}`,
        `${API_HIS_PREFIX}${import.meta.env.VITE_SRC_SERVICES_DMMM_URL}/${idlink}`,
    // OTHER_API:
    SAVE_RESULT_DMMM_LIST: `${API_HIS_PREFIX}${import.meta.env.VITE_SRC_SERVICES_SAVE_DMMM_URL}`,
    //SAVE_RESULT_PERFORMER_LIST: `${import.meta.env.VITE_SRC_SERVICES_SAVE_PERFORMER_URL}`,
} as const;