// src/constants/api.ts
//const BASE = import.meta.env.VITE_BACKEND_HIS_URL;
const PREFIX = import.meta.env.VITE_SRC_SERVICES_PATIENT_URL;

// Tự động tạo full URL chuẩn 100%
export const HIS_API = {
  DSBN_NOI_TRU: `${PREFIX}/GetListInpatientMedicalByTypeList`,
//   Y_LENH: `${PREFIX}/GetMedicalOrderList`,
//   CHI_SO_SINH_TON: `${PREFIX}/GetVitalSignList`,
//   XET_NGHIEM: `${PREFIX}/GetLabResultList`,
//   NHAP_KET_QUA: `${PREFIX}/SaveLabResult`,
  // thêm thoải mái...
} as const;