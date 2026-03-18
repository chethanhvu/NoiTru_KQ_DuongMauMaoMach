import { useState, useEffect } from "react";
import {
    Table,
    TableBody,
    TableCell,
    TableHeader,
    TableRow,
} from "../../ui/table";
import { PencilIcon } from "../../../icons";
import Button from "../../ui/button/Button";
import Input from "../../form/input/InputField";
import { Modal } from "../../ui/modal/index";
import { fetchUserHisByOffsetAndLimit, UserHisItem } from "../../../services/patientApiNew"; // ← thêm import
import { PatientItem } from "../../../services/patientApiNew"; // ← thêm import
import { fetchYLenhByIdLink } from "../../../services/patientApiNew"; // ← thêm import
import { saveKetQuaDuongMau } from "../../../services/patientApiNew"; // ← thêm import
import { saveNguoiThucHien } from "../../../services/patientApiNew"; // ← thêm import
import Alert from "../../ui/alert/Alert";

interface TableDSBNProps {
    data: PatientItem[];
}
export default function TableDSBN({ data }: TableDSBNProps) {
    const [toast, setToast] = useState<{
        show: boolean;
        variant: "success" | "error" | "warning" | "info";
        title: string;
        message: string;
    } | null>(null);
    // Hàm show toast (dễ gọi từ bất kỳ đâu)
    const showToast = (
        variant: "success" | "error" | "warning" | "info",
        title: string,
        message: string,
        autoHide = true,
        duration = 10000 // 5 giây
    ) => {
        setToast({ show: true, variant, title, message });

        if (autoHide) {
            setTimeout(() => {
                setToast(null);
            }, duration);
        }
    };
    // Hàm đóng thủ công (nếu cần nút ×)
    const closeToast = () => setToast(null);

    const [currentUser, setCurrentUser] = useState<UserHisItem | null>(null);
    useEffect(() => {
        var userItem = sessionStorage.getItem('currentUser');
        //console.log("userItem", userItem);
        if (userItem) {
            setCurrentUser(JSON.parse(userItem) as UserHisItem);
        }
    }, []);

    if (data.length === 0) {
        return <div className="text-center py-10 text-gray-500">Không có dữ liệu</div>;
    }

    // State để lưu danh sách user từ HIS (nếu cần dùng sau này)
    const [usersHis, setUsersHis] = useState<any[]>([]);
    // Gọi API lấy danh sách user HIS ngay khi component mount
    useEffect(() => {
        const loadUsersFromHis = async () => {
            try {
                // Gọi với offset=1, limit=1000 (hoặc giá trị bạn muốn)
                const data = await fetchUserHisByOffsetAndLimit();
                setUsersHis(data);
                //console.log("Danh sách user HIS đã load:", data.length, "records");
            } catch (err) {
                console.error("Lỗi preload user HIS:", err);
                // Không setError để tránh ảnh hưởng UI đăng nhập
            }
        };

        loadUsersFromHis();
    }, []); // [] → chỉ chạy 1 lần khi mount

    // FORMAT THỜI GIAN
    const formatTime = (iso?: string) => {
        if (!iso) return "--:--";
        return new Date(iso).toLocaleTimeString("vi-VN", {
            hour: "2-digit",
            minute: "2-digit",
        });
    };
    const formatDateVN = (iso?: string): string => {
        if (!iso) return "--/--/----";

        const date = new Date(iso);

        // Kiểm tra nếu ngày không hợp lệ
        if (isNaN(date.getTime())) return "--/--/----";

        const day = date.getDate().toString().padStart(2, "0");
        const month = (date.getMonth() + 1).toString().padStart(2, "0"); // tháng bắt đầu từ 0
        const year = date.getFullYear();

        return `${day}/${month}/${year}`;
    }

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [modalTitle, setModalTitle] = useState("");
    const [modalContent, setModalContent] = useState<any[]>([]);
    const [selectedPatient, setSelectedPatient] = useState<any>({
        fullname: "",
        hospcode: "",
        currentRoadMauItem: null // Bản ghi đường máu đang nhập KQ
    });
    const handleViewOrder = async (patient: PatientItem) => {
        if (!patient.idlink) {
            //alert("Không tìm thấy idlink của bệnh nhân này");
            showToast("warning", "Thông báo", "Không tìm thấy idlink của bệnh nhân này !");
            return;
        }

        //console.log("Đang lấy y lệnh cho bệnh nhân:", patient.fullname, patient.hospcode, "idlink:", patient.idlink);

        const results = await fetchYLenhByIdLink(patient.idlink);

        if (results.length > 0) {
            // console.log("=== DỮ LIỆU THÔ TỪ API Y LỆNH ===");
            // console.table(results);  // ← cách tốt nhất để xem cấu trúc
            // // CONSOLE.LOG RA BẢNG
            // results.forEach((item, index) => {
            //     console.log(`Item ${index + 1}:`);
            //     console.log("  userreceived     →", item.userreceived);
            //     console.log("  ecodeinlis       →", item.ecodeinlis);
            //     console.log("  -------------------");
            // });

            // === SẮP XẾP THEO THỜI GIAN TỪ CŨ ĐẾN MỚI ===
            const sortedResults = [...results].sort((a: any, b: any) => {
                const timeA = new Date(a.recdate || "1970-01-01").getTime();
                const timeB = new Date(b.recdate || "1970-01-01").getTime();
                return timeA - timeB; // cũ → mới
            });

            // === MAP FULLNAME TỪ DataUser ===
            const mappedResults = sortedResults.map((item: any) => {
                const userChiDinh = item.userreceived?.trim();// Loại bỏ khoảng trắng thừa
                const userThucHien = item.ecodeinlis?.trim();
                const ketQua = item.result?.trim();

                //console.log("userChiDinh", userChiDinh);
                //console.log("userThucHien", userThucHien);
                //console.log("ketQua", ketQua);

                // TRƯỜNG HỢP ĐẶC BIỆT: userreceived rỗng hoặc null/undefined
                if (!userChiDinh || userChiDinh === "") {
                    return { ...item, displayNurseNameChiDinh: "" };
                }
                if (!userThucHien || userThucHien === "") {
                    return { ...item, displayNurseNameThucHien: "" };
                }



                const userMatchChiDinh = usersHis?.find((u: any) =>
                    u.username === userChiDinh || u.code === userChiDinh
                );
                const userMatchThucHien = usersHis?.find((u: any) =>
                    u.username === userThucHien || u.code === userThucHien
                );

                const displayNameChiDinh = userMatchChiDinh?.fullname || userChiDinh;
                const displayNameThucHien = userMatchThucHien?.fullname || userThucHien;
                const displayDatePrint = ketQua ? formatTime(item.dateprint) : "";

                return {
                    ...item,
                    displayNurseNameChiDinh: displayNameChiDinh,
                    displayNurseNameThucHien: displayNameThucHien,
                    displayDateTimeThucHien: displayDatePrint,
                };
            });

            // Mở modal hiển thị
            setModalTitle(`Y LỆNH - ĐƯỜNG MÁU: ${patient.fullname} (${patient.hospcode})`);
            setSelectedPatient(patient);
            setModalContent(mappedResults);
            setIsModalOpen(true);
        } else {
            //alert("Không có kết quả xét nghiệm nào");
            showToast("warning", "Thông báo", "Không có kết quả xét nghiệm nào");
        }
    };

    // Hàm helper tính class màu chữ dựa trên giá trị
    const getResultColorClass = (value: string): string => {
        if (!value) return "text-gray-900 dark:text-white";

        // Chuyển dấu phẩy thành chấm để parse thành số
        const numStr = value.replace(",", ".");
        const num = parseFloat(numStr);

        if (isNaN(num)) return "text-gray-900 dark:text-white";

        if (num < 3.89) {
            return "text-indigo-600 dark:text-indigo-400";
        }
        if (num > 5.5) {
            return "text-red-600 dark:text-red-400";
        }

        // Trong khoảng bình thường
        return "text-gray-900 dark:text-white";
    };

    const [resultError, setResultError] = useState(false);
    const [isModalOpenRes, setIsModalOpenRes] = useState(false);
    const handleCloseRes = () => { setIsModalOpenRes(false); setIsModalOpen(true); setCurrentAddItem; };
    const handleShowRes = () => { setIsModalOpenRes(true); }
    const handleViewRes = (item: any) => {
        if (!item) {
            //alert("Không tìm thấy thông tin chỉ định");
            showToast("warning", "Thông báo", "Không tìm thấy thông tin chỉ định");
            return;
        }

        // Lưu toàn bộ item (bản ghi đường máu) vào state
        setSelectedPatient((prev: any) => ({
            ...prev,
            currentRoadMauItem: item
        }));

        // Gán toàn bộ item (copy để tránh mutate gốc modalContent)
        setCurrentAddItem({ ...item });

        //console.log("Bản ghi đang nhập KQ:", item);
        //console.log("Result hiện tại:", item.result);
        //console.log("ServiceOrderIdLine:", item.serviceorderidline);
        handleShowRes();
        // Reset loading
        //setTimeout(() => setLoadingIdLink(null), 300);
    };

    const calculateIsAbnormal = (result: string | number | null | undefined): number => {
        if (!result) return 0; // chưa có kết quả → coi như bình thường

        // Chuyển đổi về số (hỗ trợ cả dấu phẩy và chấm)
        const cleaned = String(result).trim().replace(",", ".");
        const num = parseFloat(cleaned);

        if (isNaN(num)) return 0; // không phải số → coi như bình thường

        // Điều kiện chính
        if (num >= 3.89 && num <= 5.5) {
            return 0; // bình thường
        }

        return 1; // bất thường
    };

    const [currentAddItem, setCurrentAddItem] = useState<any>(null);
    const handleLuuKetQua = async () => {
        if (!currentAddItem) return;

        const newResult = currentAddItem.result?.trim();
        if (!newResult.trim()) {
            alert("Vui lòng nhập kết quả đường huyết!");
            return;
        }

        const num = parseFloat(newResult);
        if (isNaN(num) || num < 0.1 || num > 30) {
            alert("Kết quả phải là số từ 0.1 đến 30.0 mmol/L");
            return;
        }

        // Tính lại isabnormal một cách chắc chắn
        const isAbnormal = calculateIsAbnormal(newResult);
        //const isAbnormal = (num < 3.89 || num > 5.5) ? 1 : 0;
        //console.log("isAbnormal", isAbnormal);

        const userCr = currentAddItem.usercr?.trim();// Loại bỏ khoảng trắng thừa
        const userMatchCr = usersHis?.find((u: any) =>
            u.username === currentAddItem.usercr
        );
        const displayNameCr = userMatchCr?.code || userCr;

        //Format DatePrint
        // const formatDateShort = (dateStr: string): string => {
        //     return dateStr.split('.')[0]; // cắt bỏ .123Z
        // };
        const formatDateShort = (date: Date): string => {
            const year = date.getFullYear();
            const month = String(date.getMonth() + 1).padStart(2, "0");
            const day = String(date.getDate()).padStart(2, "0");
            const hours = String(date.getHours()).padStart(2, "0");
            const minutes = String(date.getMinutes()).padStart(2, "0");
            const seconds = String(date.getSeconds()).padStart(2, "0");
            return `${year}-${month}-${day}T${hours}:${minutes}:${seconds}`;
        };
        // Format Year
        const getYearNumber = (dateStr: string): number => {
            if (!dateStr) return new Date().getFullYear();
            return parseInt(dateStr.split("-")[0], 10);
        };
        // Format máy tính, iPad, iphone, android
        const getComputerName = (): string => {
            const userAgent = navigator.userAgent.toLowerCase();

            if (/iphone|ipad|iPod/.test(userAgent)) {
                return "iPhone/iPad";
            } else if (/android/.test(userAgent)) {
                return "Android Device";
            } else if (/windows/.test(userAgent)) {
                return "Windows PC";
            } else if (/mac/.test(userAgent)) {
                return "Mac Computer";
            } else {
                return "Mobile Device"; // fallback
            }
        };

        // === PHÂN BIỆT INSERT VS UPDATE BẰNG IDLINE ===
        const isInsert = currentAddItem.idline !== "00000000-0000-0000-0000-000000000000" || !currentAddItem.idline;
        let body;
        if (isInsert) {
            // === BODY UPDATE - tận dụng tối đa dữ liệu cũ (như model sửa của fen) ===
            body = {
                idline: currentAddItem.idline,
                slipprintedhidline: currentAddItem.slipprintedhidline,
                slipprintedhcode: "DUONGMAU",
                slipprintedlidline: currentAddItem.slipprintedlidline,
                serviceorderidline: currentAddItem.serviceorderidline, // KEY CHÍNH
                servicecode: "XN.SH.0146",
                testcode: "SH_Glumm",
                testname: "Xét nghiệm đường máu mao mạch tại giường (một lần) [D]",
                result: newResult,
                isabnormal: isAbnormal, // nếu trong ngưỡng thì bằng 0 / ngoài ngưỡng thì bằng 1
                refrange: "3.89 - 5.50",
                abindexlow: 3.89,
                abindexhigh: 5.5,
                grouporder: 1,
                testorder: 1,
                genconclusion: currentAddItem.genconclusion || "",
                ecodeinlis: currentUser?.code, // Lấy codeuser từ user đăng nhập hiện tại
                recnumber: currentAddItem.recnumber || "",
                recdate: currentAddItem.recdate,
                dateprint: formatDateShort(new Date()),
                year: getYearNumber(new Date().toISOString()),
                unitname: "mmol/L",
                idlink: currentAddItem.idlink,
                patid: "00000000-0000-0000-0000-000000000000",
                servicename: null,
                serviceGroupName: null,
                serviceGroupCode: null,
                ResultHtmt: null,
                DateResultString: formatDateVN(new Date().toISOString()),
                boorang: null,
                rang: null,
                timegetsample: formatDateShort(new Date()),
                usergetsample: currentUser?.code, // người nhận mẫu, lấy codeuser từ user đăng nhập hiện tại #
                timereceived: formatDateShort(new Date()),
                userreceived: displayNameCr, // người chỉ định, giá trị là codeuser #
                IsBelowLowIndex: false,
                IsAboveHighIndex: true,
                doctorSignature: currentAddItem.doctorSignature || null,
                nurseSignature: currentAddItem.doctorSignature || null,
                siterf: 1,
                usercr: currentAddItem.usercr,
                userup: currentUser?.username,
                computer: getComputerName(),
                timeup: formatDateShort(new Date()),
                timecr: currentAddItem.timecr,
                attributes: null,
                ismodify: 1,
                active: currentAddItem.active
            };
        } else {
            // Body đúng chuẩn yêu cầu: mảng 1 object
            body =
            {
                siterf: 1,
                idline: currentAddItem.idline, // backend dựa vào đây để phân biệt insert/update
                idlink: currentAddItem.idlink,
                slipprintedhidline: currentAddItem.slipprintedhidline,
                slipprintedhcode: currentAddItem.slipprintedhcode || "", //Lưu
                slipprintedlidline: currentAddItem.slipprintedlidline,
                serviceorderidline: currentAddItem.serviceorderidline, // KEY CHÍNH
                servicecode: "XN.SH.0146",
                testcode: "SH_Glumm", //lưu
                testname: "Xét nghiệm đường máu mao mạch tại giường (một lần) [D]", //lưu
                result: newResult, // Giá trị mới người dùng nhập
                unitname: "mmol/L", //#
                isabnormal: isAbnormal, // nếu trong ngưỡng thì bằng 0 / ngoài ngưỡng thì bằng 1 #
                refrange: "3.89 - 5.50", //#
                abindexlow: 3.89, //#
                abindexhigh: 5.5, //#
                grouporder: 1, //lưu
                testorder: 1, //lưu
                genconclusion: currentAddItem.genconclusion || "",
                ecodeinlis: currentUser?.code, // Lấy codeuser từ user đăng nhập hiện tại #
                recnumber: currentAddItem.recnumber || "",
                recdate: currentAddItem.recdate,
                dateprint: formatDateShort(new Date()), // Thời gian in/lưu #
                year: getYearNumber(new Date().toISOString()), //lưu
                active: currentAddItem.active,
                usercr: currentAddItem.usercr, // đăng nhập user nào lấy user đó #
                timecr: currentAddItem.timecr,
                machinecodelis: currentAddItem.machinecodelis || "",
                timegetsample: formatDateShort(new Date()),
                usergetsample: currentUser?.code, // người nhận mẫu, lấy codeuser từ user đăng nhập hiện tại #
                timereceived: formatDateShort(new Date()),
                userreceived: displayNameCr, // người chỉ định, giá trị là codeuser #
                doctorSignature: currentAddItem.doctorSignature || null,
                nurseSignature: currentAddItem.nurseSignature || null,
            };
        }
        try {
            const apiResult = await saveKetQuaDuongMau(body);
            //console.log("TableDSBNTest - apiResult", apiResult);

            const idline_log = body.idline;
            //console.log("idline_log", idline_log);
            const idlink_log = body.idlink;
            //console.log("idlink_log", idlink_log);
            const serviceorderidline_log = body.serviceorderidline;
            //console.log("serviceorderidline_log", serviceorderidline_log);
            const result_log = body.result;
            //console.log("result_log", result_log);
            const usergetsample_log = body.usergetsample;
            //console.log("usergetsample_log", usergetsample_log);
            const timegetsample_log = body.timegetsample;
            //console.log("timegetsample_log", timegetsample_log);

            const body_log = {
                id: 0,
                username: String(currentUser?.username),
                code: String(currentUser?.code),
                idline: idline_log,
                idlink: idlink_log,
                serviceorderidline: serviceorderidline_log,
                result: result_log,
                usergetsample: String(usergetsample_log),
                timegetsample: timegetsample_log,
                active: 1,
            };

            saveNguoiThucHien(body_log)
                .catch((err) => {
                    console.error("Lưu log thất bại: ", err);
                })

            if (apiResult.Code === 200) {
                alert("Lưu kết quả thành công!");

                const freshResults = await fetchYLenhByIdLink(selectedPatient.idlink);
                //console.log("TableDSBNTest - freshResults", freshResults);

                // Cập nhật lại modalContent (tùy chọn: reload hoặc update local) => Dữ liệu hiển thị không phải là dữ liệu mới nhất từ server 
                // const updatedContent = modalContent.map((contentItem: any) =>
                //     contentItem.serviceorderidline === currentAddItem.serviceorderidline
                //         ? { ...contentItem, result: newResult, isabnormal: isAbnormal }
                //         : contentItem
                // );

                if (freshResults?.length > 0) {
                    // === SẮP XẾP THEO THỜI GIAN TỪ CŨ ĐẾN MỚI ===
                    const sortedResults = [...freshResults].sort((a: any, b: any) => {
                        const timeA = new Date(a.recdate || "1970-01-01").getTime();
                        const timeB = new Date(b.recdate || "1970-01-01").getTime();
                        return timeA - timeB; // cũ → mới
                    });

                    // === MAP FULLNAME TỪ DataUser ===
                    const mappedResults = sortedResults.map((item: any) => {
                        const userChiDinh = item.userreceived?.trim();// Loại bỏ khoảng trắng thừa
                        const userThucHien = item.ecodeinlis?.trim();
                        const ketQua = item.result?.trim();
                        //console.log("userChiDinh", userChiDinh);
                        //console.log("userThucHien", userThucHien);
                        //console.log("ketQua", ketQua);

                        // TRƯỜNG HỢP ĐẶC BIỆT: userreceived rỗng hoặc null/undefined
                        if (!userChiDinh || userChiDinh === "") {
                            return { ...item, displayNurseNameChiDinh: "" };
                        }
                        if (!userThucHien || userThucHien === "") {
                            return { ...item, displayNurseNameThucHien: "" };
                        }

                        const userMatchChiDinh = usersHis?.find((u: any) =>
                            u.username === userChiDinh || u.code === userChiDinh
                        );
                        const userMatchThucHien = usersHis?.find((u: any) =>
                            u.username === userThucHien || u.code === userThucHien
                        );

                        const displayNameChiDinh = userMatchChiDinh?.fullname || userChiDinh;
                        const displayNameThucHien = userMatchThucHien?.fullname || userThucHien;
                        const displayDatePrint = ketQua ? formatTime(item.dateprint) : "";

                        return {
                            ...item,
                            displayNurseNameChiDinh: displayNameChiDinh,
                            displayNurseNameThucHien: displayNameThucHien,
                            displayDateTimeThucHien: displayDatePrint,
                        };
                    });

                    //console.log("mappedResults", mappedResults);
                    // Cập nhật state bằng dữ liệu mới nhất từ server
                    setModalContent(mappedResults);
                } else {
                    setModalContent([]); // trường hợp không có dữ liệu
                }

                handleCloseRes(); // Đóng form nhập
            } else {
                alert("Lưu thất bại: " + apiResult.Message);
            }
        } catch (err) {
            console.error("Lỗi lưu kết quả:", err);
            alert("Lỗi kết nối server!");
        }
    }

    return (
        <>
            {/* TOAST NOTIFICATION - nổi trên cùng */}
            {toast?.show && (
                <div
                    className="
                        fixed bottom-4 right-4 z-[9999] w-[90%] max-w-xs sm:max-w-md 
                        animate-fade-in-up
                    "
                >
                    <div className="relative shadow-xl rounded-xl overflow-hidden bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
                        {/* Nút đóng */}
                        <button
                            onClick={closeToast}
                            className="absolute top-2 right-2 z-10 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 text-xl font-bold leading-none"
                        >
                            ×
                        </button>

                        {/* Alert gốc */}
                        <Alert
                            variant={toast.variant}
                            title={toast.title}
                            message={toast.message}
                            showLink={false}
                        />
                    </div>
                </div>
            )}
            {/* ================== TABLE DANH SÁCH BỆNH NHÂN ================== */}
            <div className="overflow-hidden rounded-xl border border-gray-200 bg-white dark:border-white/[0.05] dark:bg-white/[0.03]">
                <div className="max-h-96 overflow-y-auto">
                    <Table>
                        <HeaderTable />
                        <TableBody className="divide-y divide-gray-100 dark:divide-white/[0.05]">
                            {data.map((p) => (
                                <TableRow key={p.idlink || p.patid}>
                                    {/* <TableCell className="px-4 py-3 text-gray-500 text-start text-theme-xs dark:text-gray-400">{p.hospcode}</TableCell> */}
                                    <TableCell className="px-4 py-3 text-gray-500 text-start text-theme-xs dark:text-gray-400">{p.fullname}</TableCell>
                                    <TableCell className="px-4 py-3 text-gray-500 text-start text-theme-xs dark:text-gray-400">{p.daybr}/{p.monthbr}/{p.yearbr}</TableCell>
                                    <TableCell className="px-4 py-3 text-gray-500 text-start text-theme-xs dark:text-gray-400">{p.roomname || "-"}</TableCell>
                                    <TableCell className="px-1 py-3">
                                        <Button
                                            size="sm"
                                            variant="outline"
                                            onClick={() => handleViewOrder(p)}
                                        >
                                            Nhập KQ
                                        </Button>
                                    </TableCell>
                                    <TableCell className="px-1 py-3">
                                        <Button
                                            size="sm"
                                            variant="outline"
                                            //onClick={() => handleViewOrder(p)}
                                        >
                                            Y lệnh
                                        </Button>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </div>
            </div>
            {/* ================== MODAL TẤT CẢ ĐƯỜNG MÁU MAO MẠCH ================== */}
            <Modal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                title={modalTitle}
                size="xl" // hoặc "lg", tùy bạn có prop size không
            >
                <div className="p-4 sm:p-6 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100">
                    <div className="mb-4 sm:mb-6 text-center border-b-2 border-gray-300 dark:border-gray-700 pb-4">
                        <h2 className="text-xl sm:text-2xl font-bold text-blue-800 dark:text-blue-400">
                            PHIẾU THEO DÕI <br className="sm:hidden" />ĐƯỜNG HUYẾT MAO MẠCH
                        </h2>
                        <p className="mt-2 text-base sm:text-lg">
                            Họ và tên: <span className="font-bold text-blue-900 dark:text-blue-300">{selectedPatient?.fullname}</span>
                            <br className="sm:hidden" /> |
                            Mã BN: <span className="font-mono font-bold text-gray-900 dark:text-gray-100">{selectedPatient?.hospcode}</span>
                        </p>
                    </div>

                    <div className="w-full rounded-lg border border-black overflow-hidden shadow-sm">
                        <div className="max-h-[60vh] overflow-y-auto">
                            <table className="w-full min-w-max border-collapse border border-black text-center table-auto">
                                <HeaderTableModel />
                                <tbody className="bg-gray-100 dark:bg-gray-800 sticky top-0 z-10">
                                    {modalContent.length === 0 ? (
                                        <tr>
                                            <td colSpan={8} className="border border-black py-8 text-gray-500">
                                                Không có dữ liệu
                                            </td>
                                        </tr>
                                    ) : (
                                        modalContent.map((item: any, index: number) => (
                                            <tr key={index} className={item.isabnormal ? "bg-red-50 dark:bg-red-900/30" : ""}>
                                                <td className="border border-black px-1 py-2 text-xs sm:px-3 sm:py-3 sm:text-sm text-gray-900 dark:text-gray-200">{index + 1}</td>
                                                <td className="border border-black py-2 text-xs sm:py-3 sm:text-sm">{formatTime(item.recdate)} - <br className="sm:hidden" />{formatDateVN(item.recdate)}</td>
                                                <td className="border border-black py-2 text-xs sm:py-3 sm:text-sm">{item.displayNurseNameChiDinh || ""}</td>
                                                <td className="border border-black py-2 text-xs sm:py-3 sm:text-sm">{item.displayNurseNameThucHien || ""}</td>
                                                <td className="border border-black py-2 text-xs sm:py-3 sm:text-sm">
                                                    {item.displayDateTimeThucHien || ""}
                                                </td>
                                                <td className={`border border-black py-2 text-lg sm:py-3 sm:text-2xl font-bold ${getResultColorClass(item?.result ?? "")}`}>
                                                    {item.result || ""}
                                                </td>
                                                <td className="border border-black">
                                                    <Button
                                                        size="sm"
                                                        variant="outline"
                                                        onClick={() => handleViewRes(item)}
                                                    >
                                                        <PencilIcon />
                                                    </Button>
                                                </td>
                                            </tr>
                                        ))
                                    )}
                                    {modalContent.length < 10 &&
                                        [...Array(10 - modalContent.length)].map((_, i) => (
                                            <tr key={`empty-${i}`}>
                                                <td className="border border-black py-2 text-xs sm:py-3 text-gray-400 dark:text-gray-600">{modalContent.length + i + 1}</td>
                                                <td className="border border-black py-2 text-xs sm:py-3"></td>
                                                <td className="border border-black py-2 text-xs sm:py-3"></td>
                                                <td className="border border-black py-2 text-xs sm:py-3"></td>
                                                <td className="border border-black py-2 text-xs sm:py-3"></td>
                                                <td className="border border-black py-2 text-xs sm:py-3"></td>
                                                <td className="border border-black py-2 text-xs sm:py-3"></td>
                                                <td className="border border-black py-2 text-xs sm:py-3"></td>
                                            </tr>
                                        ))}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    <div className="mt-4 text-right text-sm">
                        Tổng số lần đo có kết quả:{' '}
                        <span className="font-bold text-blue-800 dark:text-blue-400 text-base">
                            {modalContent.filter((item: any) =>
                                item.result && item.result.toString().trim() !== "" && item.result.toString().trim() !== "-"
                            ).length}
                        </span>
                    </div>
                </div>
            </Modal>
            {/* ================== MODAL NHẬP KẾT QUẢ ĐƯỜNG MÁU MAO MẠCH ================== */}
            <Modal
                isOpen={isModalOpenRes}
                onClose={handleCloseRes}// Quay lại modal danh sách
                className="max-w-3xl w-full max-h-[95vh] p-0" // p-0 để tự do thiết kế bên trong
                //className="max-w-2xl p-0 overflow-hidden"
                closeOnOverlayClick={false}
                showCloseButton={true}
            >
                <div className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white p-6 text-center">
                    <h2 className="text-l font-bold">
                        KẾT QUẢ XÉT NGHIỆM <br className="sm:hidden" />ĐƯỜNG MÁU MAO MẠCH TẠI GIƯỜNG
                    </h2>
                </div>
                <div className="p-8 bg-gray-50 dark:bg-gray-900">
                    {/* Thông tin bệnh nhân & chỉ định */}
                    {/* <div className="mb-6 text-center">
                        <p className="text-lg font-semibold text-gray-800 dark:text-white">
                          {selectedPatient?.tenbenhnhan} • Mã BN: {selectedPatient?.mabenhnhan}
                        </p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          Phòng: {selectedPatient?.phong} • Giường: {selectedPatient?.giuong}
                        </p>
                        <p className="mt-2 text-sm font-medium text-brand-600">
                          Chỉ định: Xét nghiệm đường máu mao mạch tại giường • Mã: XN.SH.0146
                        </p>
                      </div> */}
                    {/* PHẦN NHẬP KẾT QUẢ + NGƯỠNG – ĐẸP NGANG 1 DÒNG */}
                    <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg border border-gray-200 dark:border-white/[0.1]">
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-end">
                            {/* 1. Ô nhập kết quả */}
                            <div className="text-center lg:col-span-3">
                                <div className="flex flex-col items-center justify-center gap-3">
                                    {/* <div>{selectedPatient?.currentRoadMauItem?.result}</div> */}
                                    <div className="flex items-center gap-4">
                                        <label className="text-l font-medium text-gray-700 dark:text-gray-300">
                                            Kết quả:
                                        </label>
                                        <Input
                                            type="text"
                                            //step="0.1"
                                            //inputMode="decimal"
                                            className={`w-32 px-4 py-2 text-1xl font-bold text-center rounded-xl border-4 focus:outline-none 
                                                ${getResultColorClass(currentAddItem?.result ?? "")}`}
                                            value={currentAddItem?.result || ""} // hiển thị kết quả hiện tại
                                            onChange={(e) => {
                                                const inputValue = e.target.value;
                                                const filtered = inputValue.replace(/[^0-9,]/g, "").replace(/\./g, ",");;

                                                // Phát hiện nhập ký tự không hợp lệ
                                                if (filtered !== inputValue) {
                                                    setResultError(true);
                                                    setTimeout(() => setResultError(false), 1800); // Tắt sau ~2s
                                                }

                                                // Kiểm tra nhiều dấu phẩy
                                                if ((filtered.match(/,/g) || []).length > 1) {
                                                    setResultError(true);
                                                    setTimeout(() => setResultError(false), 1800);
                                                    return; // Không cập nhật state
                                                }

                                                let formatted = filtered;

                                                if (formatted.startsWith(",")) formatted = "0" + formatted;
                                                if (formatted === "" || formatted === "0") formatted = "";

                                                const parts = formatted.split(",");
                                                if (parts[1] && parts[1].length > 2) {
                                                    formatted = parts[0] + "," + parts[1].slice(0, 2);
                                                }

                                                // Tính isabnormal mới dựa trên formatted hiện tại
                                                // Tính isabnormal ngay lập tức
                                                const newIsAbnormal = calculateIsAbnormal(formatted);

                                                setCurrentAddItem((prev: any) => ({
                                                    ...prev,
                                                    result: formatted,
                                                    isabnormal: newIsAbnormal
                                                }));
                                            }}
                                            error={resultError}
                                            hint={resultError ? "Chỉ được nhập số và một dấu phẩy (,)" : undefined}
                                        />
                                        <span className="text-l font-bold text-gray-700 dark:text-gray-300">
                                            mmol/L
                                        </span>
                                    </div>
                                </div>
                            </div>
                            {/* 2. Cận dưới + Cận trên + Giới hạn – CẢ 3 NẰM NGANG 1 DÒNG */}
                            <div className="lg:col-span-3">
                                <div
                                    //className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center"
                                    className="grid grid-cols-3 gap-4 text-center"
                                >
                                    {/* Cận bất thường dưới */}
                                    <div>
                                        <p className="text-xs text-gray-600 dark:text-gray-400 mb-0">Cận bất thường dưới:</p>
                                        <p className="text-l font-bold text-blue-600">3,89</p>
                                    </div>

                                    {/* Cận bất thường trên */}
                                    <div>
                                        <p className="text-xs text-gray-600 dark:text-gray-400 mb-0">Cận bất thường trên:</p>
                                        <b className="text-l font-bold text-red-600">5,5</b>
                                    </div>

                                    {/* Giới hạn tham chiếu */}
                                    <div>
                                        <p className="text-xs text-gray-600 dark:text-gray-400 mb-0">Giới hạn tham chiếu:</p>
                                        <p className="text-l font-bold text-gray-700">3,89 - 5,5</p>
                                        {/* <p className="text-2xl font-bold text-green-600">3,89 - 5,5</p> */}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="mt-5 flex justify-center gap-2">
                        <Button
                            size="sm"
                            variant="primary"
                            className="bg-cyan-600 hover:bg-cyan-700 text-white font-bold px-5"
                            onClick={handleLuuKetQua}
                        >
                            Lưu Kết quả
                        </Button>

                        <Button
                            size="sm"
                            variant="outline"
                            className="border-red-600 text-red-600 hover:bg-red-50 font-bold"
                            onClick={handleCloseRes}
                        >
                            Đóng
                        </Button>
                        {/* <Button
                          size="sm"
                          variant="outline"
                          className="border-blue-600 text-blue-600 hover:bg-blue-50 font-bold"
                          onClick={handleInKetQua}
                        >
                          In Kết quả
                        </Button> */}
                    </div>
                </div>
            </Modal>
        </>
    );
}
// Header riêng cho dễ đọc
function HeaderTable() {
    return (
        <TableHeader className="border-b border-gray-100 dark:border-white/[0.05]">
            <TableRow>
                {/* <TableCell isHeader>Mã BN</TableCell> */}
                <TableCell isHeader>Tên BN</TableCell>
                <TableCell isHeader>Ngày sinh</TableCell>
                <TableCell isHeader>Phòng</TableCell>
                <TableCell isHeader>{''}</TableCell>
                <TableCell isHeader>{''}</TableCell>
            </TableRow>
        </TableHeader>
    )
}

// function HeaderTableModel1() {
//     return (
//         <thead className="bg-gray-100 dark:bg-gray-800 sticky top-0 z-10">
//             <tr>
//                 <th className="border border-black px-1 py-2 text-xs sm:px-2 sm:py-3 sm:text-sm font-bold text-gray-900 dark:text-gray-200" rowSpan={2}>STT</th>
//                 <th className="border border-black px-1 py-2 text-xs sm:px-3 sm:py-3 sm:text-sm font-bold text-gray-900 dark:text-gray-200" rowSpan={2}>Ngày giờ <br className="sm:hidden" />chỉ định</th>
//                 {/* <th className="border border-black px-1 py-2 text-xs sm:px-3 sm:py-3 sm:text-sm font-bold text-gray-900 dark:text-gray-200" rowSpan={2}>Ngày <br className="sm:hidden" />chỉ định</th> */}
//                 <th className="border border-black px-1 py-2 text-xs sm:px-4 sm:py-3 sm:text-sm font-bold text-gray-900 dark:text-gray-200" rowSpan={2}>BS <br className="sm:hidden" />chỉ định</th>
//                 <th className="border border-black px-1 py-2 text-xs sm:px-4 sm:py-3 sm:text-sm font-bold text-gray-900 dark:text-gray-200" rowSpan={2}>ĐD <br className="sm:hidden" />thực hiện</th>
//                 <th className="border border-black px-1 py-2 text-xs sm:px-3 sm:py-3 sm:text-sm font-bold text-gray-900 dark:text-gray-200" rowSpan={2}>Giờ <br className="sm:hidden" />thực hiện</th>
//                 <th className="border border-black px-2 py-2 text-xs sm:px-4 sm:py-3 sm:text-base font-bold text-red-600 dark:text-red-400" colSpan={1}>
//                     KẾT QUẢ <br className="sm:hidden" />(mmol/l)
//                 </th>
//                 <th className="border border-black px-2 py-2 text-xs sm:px-6 sm:py-3 sm:text-sm font-bold text-gray-900 dark:text-gray-200 min-w-28">
//                     Nhập KQ
//                 </th>
//             </tr>
//         </thead>
//     )
// }

function HeaderTableModel() {
    const headerClasses =
        "border border-black px-1 py-2 text-xs sm:px-3 sm:py-3 sm:text-sm font-bold text-gray-900 dark:text-gray-200 " +
        "sticky top-0 z-[20] bg-gray-100 dark:bg-gray-800 shadow-md";  // Thêm shadow-md để nổi bật hơn
    return (
        <thead>
            <tr>
                <th className={`${headerClasses} `} rowSpan={2}>STT</th>
                <th className={`${headerClasses} `} rowSpan={2}>
                    Ngày giờ <br className="sm:hidden" />chỉ định
                </th>
                <th className={`${headerClasses} `} rowSpan={2}>BS <br className="sm:hidden" />chỉ định</th>
                <th className={`${headerClasses} `} rowSpan={2}>ĐD <br className="sm:hidden" />thực hiện</th>
                <th className={`${headerClasses} `} rowSpan={2}>Giờ <br className="sm:hidden" />thực hiện</th>
                <th className={`${headerClasses} text-red-600 dark:text-red-400 `} colSpan={1}>
                    KẾT QUẢ <br className="sm:hidden" />(mmol/l)
                </th>
                <th className={`${headerClasses} min-w-[70px]`}>Nhập KQ</th>
            </tr>
        </thead>
    );
}