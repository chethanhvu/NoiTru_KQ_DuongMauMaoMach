import DataHC from "../data/Data_HC.json"; // ĐÚNG ĐƯỜNG DẪN CỦA BẠN
import DataDMMM from "../data/Data_DMMM_NoiTru.json";
//import Data_DM_PHONG from "../data/Data_DanhMucPhong.json"; 
// export interface PatientResponseTest {
//     Code: number;
//     Message: string;
//     Data: PatientItemTest[];
// }
// export interface PatientItemTest {
//     HC_NGUOI_BENH_DG_HO_TEN: string;
//     patient_id: string;
//     HC_NGUOI_BENH_DG_NGAY_SINH: string;
//     HC_NGUOI_BENH_DG_GIOI_TINH: string;
//     KHOA_DIEU_TRI: {
//         ID: string,
//         MA: string,
//         MO_TA: string
//     } | null;
//     in_patient_bed_name: string; // Giường
//     in_patient_room_name: string; // Phòng
//     reception_queue_id: string; // Mã bệnh án
//     QLNB_DG_VAO_VIEN_DG_THOI_DIEM_VAO_VIEN: string; // Ngày giờ vào viện
//     QLNB_DG_RA_VIEN_DG_NGAY_RA_VIEN?: string | null; // Ngày giờ ra viện
//     CHI_SO_SINH_TON?: any[];
// }

const API_POST_DSBN_NOITRU = `${import.meta.env.VITE_BACKEND_HIS_URL}${import.meta.env.VITE_SRC_SERVICES_PATIENT_URL}`;
const API_POST_DMMM_NOITRU = `${import.meta.env.VITE_BACKEND_HIS_URL}${import.meta.env.VITE_SRC_SERVICES_DMMM_URL}`;

export interface PatientResponse {
    Code: number;
    Message: string;
    Data: PatientItem[];
    offset: number;
    limit: number;
}

export interface PatientItem {
    //MODEL DSBN NỘI TRÚ
    idline: string;
    patid: string;
    idlink: string;
    fullname: string;
    yearbr: number;
    monthbr: number;
    daybr: number;
    sex: number;
    emecode: number;
    medicalcode: string;
    idobject: number; // ID đối tượng
    objectcode: string; // Mã đối tượng
    objectname: string; // Tên đối tượng
    bhi: string;
    statusname: string;
    doctorid: string;
    doctorname: string;
    isemergency: string;
    typrec: string;
    address: string; // Địa chỉ
    type: string;
    medicalrecordid: string;
    transferinfoid: string;
    pricelist: string; // ID Khoa // VD: 19 - K19 - Khoa Ngoại tổng hợp
    hospitalizationcode: string;
    hospcode: string; //Mã bệnh nhân
    medexareceiveid: string; // ID chuyên khoa // VD: 14 - K19.2 - Ngoại tổng hợp [khoa ngoại]
    medexalreceiveid: string; // ID Phòng // VD: 253 - PIPNGOAI - Khu điều trị ngoại
    profiletemplatetypeid: string; // ID hồ sơ bệnh án // VD: 62591 - BenhAnNgoaiKhoa - Bệnh án ngoại khoa
    statustranferid: string; // ID tình trạng // VD: 62601 - DaNhanVaoKhu - Đã nhận vào khu
    statustranfercode: string; // Mã tình trạng // VD: DaNhanVaoKhu
    namemedicaltype: string;
    status: number; // Trạng thái
    hospitalizationtypeid: number;
    statusprofileid: number; // Mã trạng thái HSBA
    statusprofilecode: string;// Tên trạng thái HSBA
    hospitalizationdate: string; // Thời gian nhập viện
    disfrohosdate: string; // Thời gian ra viện
    totaltreatmentday: number;
    icdIn: string; // Chẩn đoán vào
    icdOut: string; // Chẩn đoán ra
    nohi: string;
    strday: string;
    endday: string;
    ratehi: string;
    hosphiname: string;
    hosphicode: string;
    idlinepatienthi: string;
    managstatusid: string;
    phone: number;
    destroydate: string;
    reasoncancel: string;
    hosnum: string; // Mã đăng ký
    regdate: string;// Thời gian vào viện
    bebname: string;
    sourcepayattachid: string;
    sourcepayattachname: string;
    pricelistname: string; // Tên bảng giá
    recordcode: string; // Mã bệnh án
    patientNote: string;
    roomid: string;
    roomname: string;
    siterf: string;
    usercr: string;
    timecr: string;
    userup: string;
    timeup: string;
    computer: string;
    ismodify: string;
}

export const fetchPatientsFromApi = async (
    //medexalreceiveid?: string | number,
    //dateFrom?: string,  // YYYY/MM/DD 00:00:00
    //dateTo?: string     // YYYY/MM/DD 23:59:59
): Promise<PatientItem[]> => {
    // const body = {
    //     offset: 0,
    //     limit: 1000,
    //     lstPara: [
    //         {
    //             fieldname: "TypeList",
    //             operation: 0,
    //             value: "ListPatientIn",
    //             typeofvalue: 0,
    //             siterf: 1,
    //             usercr: "admin",
    //             userup: "admin",
    //             computer: "NHUTDH",
    //             timeup: "2025-11-26T17:06:20.8937803+07:00",
    //             timecr: null,
    //             attributes: null,
    //             ismodify: 0,
    //             active: null,
    //         }
    //     ]
    // };
    const body = {
        offset: 0,
        limit: 1000,
        lstPara: [
            {
                fieldname: "medexalreceiveid",
                operation: 5,
                value: "254",
                typeofvalue: 0,
                siterf: 1,
                usercr: "admin",
                userup: "admin",
                computer: "NHUTDH",
                timeup: "2025-11-26T17:06:20.8937803+07:00",
                timecr: null,
                attributes: null,
                ismodify: 0,
                active: null
            },
            {
                fieldname: "dateFrom",
                operation: 2,
                value: "2025/12/01 00:00:00",
                typeofvalue: 4,
                siterf: 1,
                usercr: "admin",
                userup: "admin",
                compute: "NHUTDH",
                timeup: "2025-11-26T17:06:20.8937803+07:00",
                timecr: null,
                attributes: null,
                ismodify: 0,
                active: null
            },
            {
                fieldname: "dateTo",
                operation: 4,
                value: "2025/12/20 23:59:59",
                typeofvalue: 4,
                siterf: 1,
                usercr: "admin",
                userup: "admin",
                computer: "NHUTDH",
                timeup: "2025-11-26T17:06:20.8937803+07:00",
                timecr: null,
                attributes: null,
                ismodify: 0,
                active: null
            },
            {
                fieldname: "TypeList",
                operation: 0,
                value: "ListPatientIn",
                typeofvalue: 0,
                siterf: 1,
                usercr: "admin",
                userup: "admin",
                computer: "NHUTDH",
                timeup: "2025-11-26T17:06:20.8937803+07:00",
                timecr: null,
                attributes: null,
                ismodify: 0,
                active: null
            }
        ]
    };

    // Thêm điều kiện phòng
    // if (medexalreceiveid && medexalreceiveid !== "") {
    //     body.lstPara.unshift({ // unshift => ưu tiên lọc trước
    //         fieldname: "medexalreceiveid",
    //         operation: 5, // 5 = equal
    //         value: String(medexalreceiveid),
    //         typeofvalue: 0,
    //         siterf: 1,
    //         usercr: "admin",
    //         userup: "admin",
    //         computer: "NHUTDH",
    //         timeup: "2025-11-26T17:06:20.8937803+07:00",
    //         timecr: null,
    //         attributes: null,
    //         ismodify: 0,
    //         active: null,
    //     });
    // }

    // Thêm điều kiện ngày vào viện
    // if (dateFrom) {
    //     body.lstPara.push({ // push => không ảnh hưởng thứ tự
    //         fieldname: "dateFrom",
    //         operation: 2, // >=
    //         //value: dateFrom,
    //         value: "2025/11/21 00:00:00",
    //         typeofvalue: 4, // datetime
    //         siterf: 1,
    //         usercr: "admin",
    //         userup: "admin",
    //         computer: "NHUTDH",
    //         timeup: "2025-11-26T17:06:20.8937803+07:00",
    //         timecr: null,
    //         attributes: null,
    //         ismodify: 0,
    //         active: null,
    //     });
    // }

    // if (dateTo) {
    //     body.lstPara.push({
    //         fieldname: "dateTo",
    //         operation: 4, // <=
    //         //value: dateTo,
    //         value: "2025/11/28 23:59:59",
    //         typeofvalue: 4,
    //         siterf: 1,
    //         usercr: "admin",
    //         userup: "admin",
    //         computer: "NHUTDH",
    //         timeup: "2025-11-26T17:06:20.8937803+07:00",
    //         timecr: null,
    //         attributes: null,
    //         ismodify: 0,
    //         active: null,
    //     });
    // }

    try {
        //const response = await fetch(API_POST_DSBN_NOITRU, {
        const response = await fetch(
            "/api/GetListInpatientMedicalByTypeList"
            //"http://10.0.0.35:7770/api/EMR/v1/EmrMedicalRecord/GetListInpatientMedicalByTypeList"
            //API_POST_DSBN_NOITRU
            , {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "username": "emr",
                    "token": "hisemr",
                    "siterf": "1",
                    "Accept": "application/json, text/plain, */*",
                    //"Origin": "http://localhost:3000/",
                    // "Authorization": "Bearer ...", // nếu cần token
                },
                body: JSON.stringify(body),
            });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const result: PatientResponse = await response.json();

        if (result.Code !== 200) {
            console.error("API lỗi:", result.Message);
            return [];
        }

        return result.Data || [];
    } catch (err) {
        console.error("Lỗi gọi API:", err);
        return [];
    }
}

export const fetchPatients = async (status?: number): Promise<PatientItem[]> => {
    //console.log("Bắt đầu lọc với:", { khoaId }); // DEBUG

    // Lấy toàn bộ dữ liệu từ file JSON
    //const rawData = DataHC as { Code: number; Message: string; Data: PatientItem[] };

    if (DataHC.Code !== 200 || !DataHC.Data) {
        console.error("File JSON lỗi định dạng!");
        return [];
    }

    //let result = rawData.Data;
    let result: PatientItem[] = DataHC.Data;
    //const result = DataHC.Data;

    // BƯỚC 1: LỌC BỆNH NHÂN ĐANG NẰM VIỆN (chưa có ngày ra viện HOẶC ra viện > hôm nay)
    // const today = new Date();
    // today.setHours(23, 59, 59, 999); //cuối này hôm nay

    // result = result.filter(p => {
    //     const ngayVaoStr = p.QLNB_DG_VAO_VIEN_DG_THOI_DIEM_VAO_VIEN;
    //     if (!ngayVaoStr) return false;

    //     const ngayVao = new Date(ngayVaoStr);
    //     // Nếu có ngày ra viện → chỉ giữ lại nếu chưa ra viện
    //     if (p.QLNB_DG_RA_VIEN_DG_NGAY_RA_VIEN) {
    //         const ngayRa = new Date(p.QLNB_DG_RA_VIEN_DG_NGAY_RA_VIEN);
    //         return ngayRa > today; // vẫn đang nằm
    //     }

    //     // Nếu không có ngày ra viện → chắc chắn đang nằm viện
    //     return ngayVao <= today;
    // });

    // LỌC THEO ID KHOA (nếu có chọn khoa)
    // if (khoaId && khoaId !== "all") {
    //     result = result.filter(p => {
    //         return p.KHOA_DIEU_TRI?.ID === khoaId;
    //     });
    // }

    // LỌC THEO TRẠNG THÁI
    if (status == 1) {
        result = result.filter(p => {
            return p.status === 1;
        });
    }

    // === 3. LỌC THEO NGÀY VÀO VIỆN ===
    // if (fromDate || toDate) {
    //     result = result.filter(p => {
    //         const ngayVaoStr = p.QLNB_DG_VAO_VIEN_DG_THOI_DIEM_VAO_VIEN;
    //         if (!ngayVaoStr) return false;

    //         const ngayVao = new Date(ngayVaoStr);
    //         // Reset giờ để so sánh chính xác theo ngày
    //         ngayVao.setHours(0, 0, 0, 0);

    //         let match = true;

    //         if (fromDate) {
    //             const from = new Date(fromDate);
    //             from.setHours(0, 0, 0, 0);
    //             match = match && ngayVao >= from;
    //         }

    //         if (toDate) {
    //             const to = new Date(toDate);
    //             to.setHours(23, 59, 59, 999);
    //             match = match && ngayVao <= to;
    //         }

    //         return match;
    //     });
    // }

    console.log(`Kết quả cuối: ${result.length} bệnh nhân`);
    return result;
};

//API LẤY DANH SÁCH ĐƯỜNG MÁU MAO MẠCH BẰNG IDLINK
export interface YLenhResponse {
    Code: number;
    Message: string;
    Data: YLenhItem[];
}
export interface YLenhItem {
    siterf: string;
    idline: string;
    idlink: string;
    slipprintedhidline: string;
    slipprintedhcode: string;
    slipprintedlidline: string;
    serviceorderidline: string;
    servicecode: string;
    testcode: string;
    testname: string;
    result: string;
    unitname: string;
    isabnormal: string;
    refrange: string;
    abindexlow: string;
    abindexhigh: string;
    grouporder: string;
    testorder: string;
    genconclusion: string;
    ecodeinlis: string;
    recnumber: string;
    recdate: string;
    dateprint: string;
    year: string;
    active: number;
    usercr: string;
    timecr: string;
    machinecodelis: string;
    timegetsample: string;
    usergetsample: string;
    timereceived: string;
    userreceived: string;
    doctorSignature: string;
    nurseSignature: string
}
// Hàm giả lập API – sau này chỉ cần thay bằng fetch thật
// Đang lấy trực tiếp từ data json, không dùng hàm này
export const fetchYLenhByIdLink = async (idlink: string): Promise<YLenhItem[]> => {
  // Giả lập delay như API thật
  await new Promise(resolve => setTimeout(resolve, 600));

  if (DataDMMM.Code !== 200 || !DataDMMM.Data) return [];

  return DataDMMM.Data.filter((item: any) => item.idlink === idlink);
};

// export const fetchYLenhByIdLink = async (idlink: string): Promise<YLenhItem[]> => {
//   if (!idlink) return [];

//   try {
//     const response = await fetch(
//     //   `http://10.0.0.35:7770/api/EMR/v1/EmrResultLab/GetEmrResultLabByIdlink/${idlink}`,
//       API_POST_DMMM_NOITRU + `/${idlink}`,
//       {
//         method: "GET",
//         headers: {
//           "Content-Type": "application/json",
//           username: "emr",
//           token: "hisemr",
//           siterf: "1",
//         },
//       }
//     );

//     if (!response.ok) throw new Error(`HTTP ${response.status}`);

//     const result: YLenhResponse = await response.json();

//     if (result.Code !== 200) {
//       console.warn("API y lệnh trả về lỗi:", result.Message);
//       return [];
//     }

//     return result.Data || [];
//   } catch (err) {
//     console.error("Lỗi gọi API y lệnh:", err);
//     return [];
//   }
// };