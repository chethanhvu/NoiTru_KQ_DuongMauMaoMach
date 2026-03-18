const API_POST_DSBN_NOITRU = `${import.meta.env.VITE_BACKEND_URL}${import.meta.env.VITE_SRC_SERVICES_GET_PATIENT_LIST_URL}`;
const API_GET_DMMM_NOITRU = `${import.meta.env.VITE_BACKEND_URL}${import.meta.env.VITE_SRC_SERVICES_DMMM_URL}`;
const API_POST_SAVE_RESULT_DMMM_NOITRU = `${import.meta.env.VITE_BACKEND_URL}${import.meta.env.VITE_SRC_SERVICES_SAVE_DMMM_URL}`;
const API_SAVE_RESULT_PERFORMER_LIST = `${import.meta.env.VITE_BACKEND_URL}${import.meta.env.VITE_SRC_SERVICES_SAVE_PERFORMER_URL}`;
const API_GET_USER_HIS = `${import.meta.env.VITE_BACKEND_URL}${import.meta.env.VITE_SRC_COM_AUTH_SIGNIN_GET_USER_URL}`;
const API_GET_CATEMEDEXAH_HIS = `${import.meta.env.VITE_BACKEND_URL}${import.meta.env.VITE_SRC_COM_AUTH_SIGNIN_GET_CATEMEDEXAH_URL}`;
const API_GET_CATEMEDEXAL_HIS = `${import.meta.env.VITE_BACKEND_URL}${import.meta.env.VITE_SRC_COM_AUTH_SIGNIN_GET_CATEMEDEXAL_URL}`;

const API_GET_USER_IN_ACCTIVE_VUX = `${import.meta.env.VITE_BACKEND_URL}${import.meta.env.VITE_SRC_PAGES_ACCOUNTS_GET_USER_IN_ACCTIVE_URL}`;
const API_GET_USER_IN_STATUS_VUX = `${import.meta.env.VITE_BACKEND_URL}${import.meta.env.VITE_SRC_PAGES_ACCOUNTS_GET_USER_IN_STATUS_URL}`;
const API_GET_USER_VUX = `${import.meta.env.VITE_BACKEND_URL}${import.meta.env.VITE_SRC_PAGES_ACCOUNTS_GET_USER_URL}`;
const API_FIND_USER_VUX = `${import.meta.env.VITE_BACKEND_URL}${import.meta.env.VITE_SRC_PAGES_ACCOUNTS_FIND_USER_URL}`;
const API_ADD_USER_VUX = `${import.meta.env.VITE_BACKEND_URL}${import.meta.env.VITE_SRC_PAGES_ACCOUNTS_ADD_USER_URL}`;
const API_EDIT_USER_VUX = `${import.meta.env.VITE_BACKEND_URL}${import.meta.env.VITE_SRC_PAGES_ACCOUNTS_EDIT_USER_URL}`;
const API_DELETE_USER_VUX = `${import.meta.env.VITE_BACKEND_URL}${import.meta.env.VITE_SRC_PAGES_ACCOUNTS_DELETE_USER_URL}`;

const API_GET_ROLE_VUX = `${import.meta.env.VITE_BACKEND_URL}${import.meta.env.VITE_SRC_PAGES_ROLES_GET_ROLE_URL}`;
const API_FIND_ROLE_VUX = `${import.meta.env.VITE_BACKEND_URL}${import.meta.env.VITE_SRC_PAGES_ROLES_FIND_ROLE_URL}`;
const API_ADD_ROLE_VUX = `${import.meta.env.VITE_BACKEND_URL}${import.meta.env.VITE_SRC_PAGES_ROLES_ADD_ROLE_URL}`;
const API_EDIT_ROLE_VUX = `${import.meta.env.VITE_BACKEND_URL}${import.meta.env.VITE_SRC_PAGES_ROLES_EDIT_ROLE_URL}`;
const API_DELETE_ROLE_VUX = `${import.meta.env.VITE_BACKEND_URL}${import.meta.env.VITE_SRC_PAGES_ROLES_DELETE_ROLE_URL}`;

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
    disfrohosdate?: string; // Thời gian ra viện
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
    phone?: number;
    destroydate?: string;
    reasoncancel?: string;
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
//API LẤY DANH SÁCH BỆNH NHÂN
export const fetchPatientsFromApi = async (
    medexalreceiveid?: string | number,
    dateFrom?: string,  // YYYY/MM/DD 00:00:00
    dateTo?: string     // YYYY/MM/DD 23:59:59
): Promise<PatientItem[]> => {
    // const lstParaInner: any[] = [
    //     {
    //         fieldname: "TypeList",
    //         operation: 0,
    //         value: "ListPatientIn",
    //         typeofvalue: 0,
    //         siterf: 1,
    //         usercr: "admin",
    //         userup: "admin",
    //         computer: "NHUTDH",
    //         timeup: new Date().toISOString(),
    //         timecr: null,
    //         attributes: null,
    //         ismodify: 0,
    //         active: null,
    //     },
    // ];
    // Thêm điều kiện phòng nếu có
    // if (medexalreceiveid !== undefined && medexalreceiveid !== "") {
    //     lstParaInner.push({
    //         fieldname: "medexalreceiveid",
    //         operation: 5, // equals
    //         value: String(medexalreceiveid),
    //         typeofvalue: 0,
    //         siterf: 1,
    //         usercr: "admin",
    //         userup: "admin",
    //         computer: "NHUTDH",
    //         timeup: new Date().toISOString(),
    //         timecr: null,
    //         attributes: null,
    //         ismodify: 0,
    //         active: null,
    //     });
    // }
    // Thêm điều kiện ngày nếu có
    // if (dateFrom) {
    //     lstParaInner.push({
    //         fieldname: "dateFrom",
    //         operation: 2, // >=
    //         value: dateFrom,
    //         typeofvalue: 4, // datetime
    //         siterf: 1,
    //         usercr: "admin",
    //         userup: "admin",
    //         computer: "NHUTDH",
    //         timeup: new Date().toISOString(),
    //         timecr: null,
    //         attributes: null,
    //         ismodify: 0,
    //         active: null,
    //     });
    // }
    // if (dateTo) {
    //     lstParaInner.push({
    //         fieldname: "dateTo",
    //         operation: 4, // <=
    //         value: dateTo,
    //         typeofvalue: 4,
    //         siterf: 1,
    //         usercr: "admin",
    //         userup: "admin",
    //         computer: "NHUTDH",
    //         timeup: new Date().toISOString(),
    //         timecr: null,
    //         attributes: null,
    //         ismodify: 0,
    //         active: null,
    //     });
    // }
    // const body = {
    //     offset: 0,
    //     limit: 1000,
    //     lstPara: lstParaInner,
    // };

    // Hàm tạo object điều kiện chung (để tránh lặp code)
    const createCondition = (
        fieldname: string,
        operation: number,
        value: string,
        typeofvalue: number
    ) => ({
        fieldname,
        operation,
        value,
        typeofvalue,
        siterf: 1,
        usercr: "admin",
        userup: "admin",
        computer: "NHUTDH", // hoặc "LOCAL" nếu bạn muốn
        timeup: new Date().toISOString(), // thời gian hiện tại
        timecr: null,
        attributes: null,
        ismodify: 0,
        active: null,
    });
    // Mảng lstPara - sẽ push theo đúng thứ tự bạn muốn
    const lstPara: any[] = [];

    // 1. medexalreceiveid - đầu tiên (nếu có)
    if (medexalreceiveid) {
        lstPara.push(
            createCondition("medexalreceiveid", 5, String(medexalreceiveid), 0)
        );
    }

    // 2. dateFrom - thứ hai (nếu có)
    if (dateFrom) {
        lstPara.push(
            createCondition("dateFrom", 2, dateFrom, 4)
        );
    }

    // 3. dateTo - thứ ba (nếu có)
    if (dateTo) {
        lstPara.push(
            createCondition("dateTo", 4, dateTo, 4)
        );
    }

    // 4. TypeList - luôn ở cuối
    lstPara.push(
        createCondition("TypeList", 0, "ListPatientIn", 0)
    );

    // Body cuối cùng - giống hệt Postman
    const body = {
        offset: 0,
        limit: 1000,
        lstPara,
    };

    // Debug: xem body trước khi gửi
    //console.log("Body gửi đi (theo đúng thứ tự Postman):");
    //console.log(JSON.stringify(body, null, 2));

    try {
        //console.log("Gọi API:", API_POST_DSBN_NOITRU); // Debug dễ
        const response = await fetch(
            API_POST_DSBN_NOITRU
            , {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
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
        console.error("Lỗi gọi API => patientApiNew.ts :", err);
        return [];
    }
}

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
export const fetchYLenhByIdLink = async (
    idlink: string,
    //fullname: string,
    //hospcode: string

): Promise<YLenhItem[]> => {
    // Giả lập delay như API thật
    if (!idlink) {
        alert("Không tìm thấy idlink")
        console.log("idlink trống, không gọi API");
        console.warn("idlink trống, không gọi API");
        return [];
    }

    // const url = API_ENDPOINTS.RESULT_LAB_BY_IDLINK(idlink);
    //console.log(`🔍 Gọi API kết quả xét nghiệm cho bệnh nhân: ${fullname || ''} (${hospcode || ''})`);
    // console.log(`URL: ${url}`);

    try {
        const response = await fetch(API_GET_DMMM_NOITRU + `/${idlink}`, {
            method: "GET", // Đây là GET, không cần body
            headers: {
                "Content-Type": "application/json",
                // username: "emr",
                // token: "hisemr",
                // siterf: "1",
                Accept: "application/json",
            },
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const result: YLenhResponse = await response.json();

        if (result.Code !== 200) {
            console.error("API trả lỗi:", result.Message);
            return [];
        }

        // Nếu bạn chỉ muốn lọc đường máu mao mạch (tùy chọn)
        // const dmmmData = result.Data.filter(item => 
        //   item.testcode === "GLU" || item.testname.toLowerCase().includes("đường máu")
        // );

        //console.log(`✅ Lấy được ${result.Data.length} kết quả xét nghiệm`);
        return result.Data || [];
    } catch (err) {
        console.error("Lỗi gọi API kết quả lab:", err);
        return [];
    }
};

/**
 * Lưu kết quả đường máu mao mạch (DMMM)
 * @param body - Object body gửi lên server (đúng format backend yêu cầu)
 * @returns Promise<any> - Kết quả từ server { Code, Message, ... }
 */
export const saveKetQuaDuongMau = async (body: any): Promise<any> => {

    try {
        const response = await fetch(API_POST_SAVE_RESULT_DMMM_NOITRU, {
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
        return data; // { Code: 200, Message: "...", ... }
    } catch (error) {
        console.error("Lỗi khi lưu kết quả đường máu:", error);
        throw error; // Để component xử lý tiếp nếu cần
    }
};

/**
 * Lưu kết quả đường máu mao mạch (DMMM)
 * @param body_log - Object body gửi lên server (đúng format backend yêu cầu)
 * @returns Promise<any> - Kết quả từ server { Code, Message, ... }
 */
export const saveNguoiThucHien = async (body_log: {
    id: number,
    username: string,
    code: string,
    idline: string,
    idlink: string,
    serviceorderidline: string,
    result: string,
    usergetsample: string,
    timegetsample: string,
    active: number,
}): Promise<any> => {
    try {
        const response = await fetch(API_SAVE_RESULT_PERFORMER_LIST, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(body_log),
        });

        if (!response.ok) {
            throw new Error(`Lỗi HTTP: ${response.status} - ${response.statusText}`);
        }

        const data = await response.json();
        console.log("Lưu log thành công.");
        return data; // { Code: 200, Message: "...", ... }
    } catch (error) {
        console.error("Lỗi khi lưu người thực hiện kết quả đường máu:", error);
        throw error; // Để component xử lý tiếp nếu cần
    }
};

//API LẤY DANH SÁCH USER - HIS
export interface UserHisResponse {
    Code: number;
    Message: string;
    Data: UserHisItem[];
}
export interface UserHisItem {
    username: string;
    gendername: string;
    prefixdisplay: string;
    codetypeuser: string;
    usernationalpha: string;
    passnationalpha: string;
    idline: number;
    code: string;
    fullname: string;
    birthdate: string;
    idgender: number;
    idtypeuser: number;
    idmedexah: number;
    active: number;
    phone: string;
    examnumber: number;
    lstUserInfoStudy: [];
    practicingcertificate: [];
    siterf: number;
    usercr: string;
    timecr: string;
    userup: string;
    timeup: string;
    computer: string;
    ismodify: number;
}
export const fetchUserHisByOffsetAndLimit = async (
): Promise<UserHisItem[]> => {
    // if (!offset) {
    //     alert("Không tìm thấy offset")
    //     console.log("offset trống, không gọi API");
    //     console.warn("offset trống, không gọi API");
    //     return [];
    // }
    // if (!limit) {
    //     alert("Không tìm thấy limit")
    //     console.log("limit trống, không gọi API");
    //     console.warn("limit trống, không gọi API");
    //     return [];
    // }

    try {
        const response = await fetch(API_GET_USER_HIS, {
            method: "GET", // Đây là GET, không cần body
            headers: {
                "Content-Type": "application/json",
                "Accept": "application/json",
            },
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const result: UserHisResponse = await response.json();

        //console.log(`🔍 result = `, result);

        if (result.Code !== 200) {
            console.error("API trả lỗi:", result.Message);
            return [];
        }

        //console.log(`✅ Lấy được ${result.Data.length} user từ His`);
        return result.Data || [];
    } catch (err) {
        console.error("Lỗi gọi API GET USER:", err);
        return [];
    }
};

//API LẤY DANH SÁCH KHOA - HIS
export interface CateMedexahHisResponse {
    Code: number;
    Message: string;
    Data: CateMedexahHisItem[];
}
export interface CateMedexahHisItem {
    id: number;
    iddepart: number;
    code: string;
    name: string;
    decrp: string;
    treatment: string;
    sort: number;
    active: number;
    usercontrol: string;
    lablecontrol: string;
    stored: string;
    siterf: number;
    usercr: string;
    timecr: string;
    userup: string;
    timeup: string;
    computer: string;
    ismodify: string;
}
export const fetchCateMedexahHisByOffsetAndLimit = async (
): Promise<CateMedexahHisItem[]> => {
    try {
        const response = await fetch(API_GET_CATEMEDEXAH_HIS, {
            method: "GET", // Đây là GET, không cần body
            headers: {
                "Content-Type": "application/json",
                "Accept": "application/json",
            },
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const result: CateMedexahHisResponse = await response.json();

        //console.log(`🔍 result = `, result);

        if (result.Code !== 200) {
            console.error("API trả lỗi:", result.Message);
            return [];
        }

        //console.log(`✅ Lấy được ${result.Data.length} khoa/ phòng từ His`);
        return result.Data || [];
    } catch (err) {
        console.error("Lỗi gọi API GET USER:", err);
        return [];
    }
};

//API LẤY DANH SÁCH KHU VỰC - HIS
export interface CateMedexalHisResponse {
    Code: number;
    Message: string;
    Data: CateMedexalHisItem[];
}
export interface CateMedexalHisItem {
    id: number;
    idh: number;
    code: string;
    name: string;
    decrp: string;
    sort: number;
    active: number;
    siterf: number;
    usercr: string;
    timecr: string;
    userup: string;
    timeup: string;
    computer: string;
    ismodify: string;
}
export const fetchCateMedexalHisByOffsetAndLimit = async (
): Promise<CateMedexalHisItem[]> => {
    try {
        const response = await fetch(API_GET_CATEMEDEXAL_HIS, {
            method: "GET", // Đây là GET, không cần body
            headers: {
                "Content-Type": "application/json",
                "Accept": "application/json",
            },
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const result: CateMedexalHisResponse = await response.json();

        //console.log(`🔍 result = `, result);

        if (result.Code !== 200) {
            console.error("API trả lỗi:", result.Message);
            return [];
        }

        //console.log(`✅ Lấy được ${result.Data.length} khu từ His`);
        return result.Data || [];
    } catch (err) {
        console.error("Lỗi gọi API GET USER:", err);
        return [];
    }
};

//API LẤY DANH SÁCH TÀI KHOẢN - VUX
export interface UsersVuxResponse {
    Data: UsersVuxItem[];
}
export interface UsersVuxItem {
    id: number;
    fullname: string;
    username: string;
    role: string;
    mail: string;
    status: number;
}
export const fetchUsersVux = async (
): Promise<UsersVuxItem[]> => {
    try {
        const response = await fetch(API_GET_USER_VUX, {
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
        //console.log("data fetchUsersVux:", data);

        return data || [];
    } catch (err) {
        console.error("Lỗi gọi API GET USER:", err);
        return [];
    }
};
//API LẤY SỐ DÒNG TÀI KHOẢN CÓ ACTIVE = 1  - VUX
export const fetchUsersInActiveVux = async (
): Promise<[]> => {
    try {
        const response = await fetch(API_GET_USER_IN_ACCTIVE_VUX, {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
                "Accept": "application/json",
            },
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        //console.log("data fetchUsersVux:", data);

        return data || [];
    } catch (err) {
        console.error("Lỗi gọi API GET USER IN ACTIVE:", err);
        return [];
    }
};
//API LẤY SỐ DÒNG TÀI KHOẢN CÓ ACTIVE = 1  - VUX
export const fetchUsersInStatusVux = async (
): Promise<[]> => {
    try {
        const response = await fetch(API_GET_USER_IN_STATUS_VUX, {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
                "Accept": "application/json",
            },
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        //console.log("data fetchUsersVux:", data);

        return data || [];
    } catch (err) {
        console.error("Lỗi gọi API GET USER IN STATUS:", err);
        return [];
    }
};

//API TÌM TÀI KHOẢN BẰNG ID - VUX
export interface FindUsersVuxResponse {
    Data: FindUsersVuxItem[];
}
export interface FindUsersVuxItem {
    id: number;
    fullname: string;
    username: string;
    password: string;
    role: number;
    mail: string;
    timeup: string;
    status: number;
}
export const fetchFindUsersVuxItemById = async (
    id: number,
): Promise<FindUsersVuxItem | null> => {
    if (!id) {
        alert("Không tìm thấy id")
        //onsole.log("idlink trống, không gọi API");
        //console.warn("idlink trống, không gọi API");
        return null;
    }
    try {
        const response = await fetch(API_FIND_USER_VUX + `/${id}`, {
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

        return data as FindUsersVuxItem;
    } catch (err) {
        console.error("Lỗi gọi API tìm user:", err);
        return null;
    }
};

//API THÊM TÀI KHOẢN - VUX
/**
 * Thêm tài khoản
 * @param body - Object body gửi lên server (đúng format backend yêu cầu)
 * @returns Promise<any> - Kết quả từ server { Code, Message, ... }
 */
export const fetchAddUsersVux = async (body: any): Promise<any> => {
    try {
        const response = await fetch(API_ADD_USER_VUX, {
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
        console.error("Lỗi khi thêm tài khoản:", error);
        throw error; // Để component xử lý tiếp nếu cần
    }
};

//API SỬA TÀI KHOẢN - VUX
/**
 * Sửa tài khoản
 * @param body - Object body gửi lên server (đúng format backend yêu cầu)
 * @returns Promise<any> - Kết quả từ server { Code, Message, ... }
 */
export const fetchEditUsersVux = async (body: any): Promise<any> => {
    try {
        const response = await fetch(API_EDIT_USER_VUX, {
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

//API XÓA TÀI KHOẢN - VUX
/**
 * Sửa tài khoản
 * @param body - Object body gửi lên server (đúng format backend yêu cầu)
 * @returns Promise<any> - Kết quả từ server { Code, Message, ... }
 */
export const fetchDeleteUsersVux = async (body: any): Promise<any> => {
    try {
        const response = await fetch(API_DELETE_USER_VUX, {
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
        console.error("Lỗi khi xóa tài khoản:", error);
        throw error; // Để component xử lý tiếp nếu cần
    }
};

//API LẤY DANH SÁCH QUYỀN - VUX
export interface RolesVuxResponse {
    Data: RolesVuxItem[];
}
export interface RolesVuxItem {
    id: number;
    role_code: string;
    role_name: string;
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

// export interface PatientItem {
//     siterf: number;
//     idline: string;
//     idlink: string;
//     slipprintedhcode: string;
//     slipprintedlidline: string;
//     serviceorderidline: string;
//     servicecode: string;
//     testcode: string;
//     testname: string;
//     result: string;
//     unitname: string;
//     isabnormal: string;
//     refrange: string;
//     abindexlow: string;
//     abindexhigh: string;
//     grouporder: string;
//     testorder: string;
//     genconclusion: string;
//     ecodeinlis: string;
//     recnumber: string;
//     recdate: string;
//     dateprint: string;
//     year: string;
//     active: string;
//     usercr: string;
//     timecr: string;
//     machinecodelis: string;
//     timegetsample: string;
//     usergetsample: string;
//     timereceived: string;
//     userreceived: string;
//     doctorSignature: string;
//     nurseSignature: string;
// }
// export const fetchSaveRes = async (
// ): Promise<YLenhItem[]> => {
//     if (!idlink) {
//         alert("Không tìm thấy idlink")
//         console.log("idlink trống, không gọi API");
//         console.warn("idlink trống, không gọi API");
//         return [];
//     }
//     const url = API_ENDPOINTS.RESULT_LAB_BY_IDLINK(idlink);
//     console.log(`🔍 Gọi API kết quả xét nghiệm cho bệnh nhân: ${fullname || ''} (${hospcode || ''})`);
//     console.log(`URL: ${url}`);
//     try {
//         const response = await fetch(url, {
//             method: "GET", // Đây là GET, không cần body
//             headers: {
//                 "Content-Type": "application/json",
//                 username: "emr",
//                 token: "hisemr",
//                 siterf: "1",
//                 Accept: "application/json",
//             },
//         });
//         if (!response.ok) {
//             throw new Error(`HTTP error! status: ${response.status}`);
//         }
//         const result: YLenhResponse = await response.json();
//         if (result.Code !== 200) {
//             console.error("API trả lỗi:", result.Message);
//             return [];
//         }
//         console.log(`✅ Lấy được ${result.Data.length} kết quả xét nghiệm`);
//         return result.Data || [];
//     } catch (err) {
//         console.error("Lỗi gọi API kết quả lab:", err);
//         return [];
//     }
// };