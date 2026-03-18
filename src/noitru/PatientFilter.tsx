import { useState, useEffect } from "react";
import Button from "../components/ui/button/Button";
import DatePicker from "../components/form/date-picker";
//import { fetchPatients } from "../services/patientApi";
import { fetchPatientsFromApi } from "../services/patientApi";
import Data_DM_KHOA from "../data/Data_DanhMucKhoa.json";
import Data_DM_PHONG from "../data/Data_DanhMucPhong.json";

interface Department {
    id: number;
    name: string;
    code: string;
    treatment: boolean;
}

interface Room {
    id: number;
    idh: number;
    name: string;
    code: string;
}

interface PatientFilterProps {
    onFilter: (patients: any[]) => void;
}
// interface FilterValues {
//   phong: string;
//   trangthai: string;
//   ngayvaotu: string;
//   ngayvaoden: string;
// }
// interface PatientFilterProps {
//   onFilter: (filters: FilterValues) => void;
//   onReset?: () => void;
// }
//export default function PatientFilter({ onFilter }: PatientFilterProps) {
export default function PatientFilter({ onFilter }: { onFilter: (data: any[]) => void }) {
    //const [phong, setPhong] = useState("all");
    // const [statusId, setStatusId] = useState("");
    // const [fromDate, setFromDate] = useState("");
    // const [toDate, setToDate] = useState("");
    const [selectedDepartId, setSelectedDepartId] = useState<string>("");
    const [selectedRoomId, setSelectedRoomId] = useState<string>("");
    const [fromDate, setFromDate] = useState<string>("");
    const [toDate, setToDate] = useState<string>("");
    const [loading, setLoading] = useState(false);

    // Chỉ lấy khoa có treatment = true (là khoa lâm sàng)
    const departs: Department[] = Data_DM_KHOA.Data.filter((k: any) => k.treatment === true);

    // Hàm format ngày đúng định dạng API yêu cầu: 2025/11/26 00:00:00
    const formatDateForAPI = (dateStr: string): string => {
        if (!dateStr) return "";
        // dateStr đang có dạng "2025-11-26"
        //const d = new Date(dateStr);
        // const year = d.getFullYear();
        // const month = String(d.getMonth() + 1).padStart(2, "0");
        // const day = String(d.getDate()).padStart(2, "0");
        const [year, month, day] = dateStr.split("-");
        if (dateStr === fromDate) {
            return `${year}/${month}/${day} 00:00:00`;
        }
        return `${year}/${month}/${day} 23:59:59`;
    };

    // Lọc phòng theo khoa được chọn
    const rooms: Room[] = selectedDepartId === ""
        ? []
        : Data_DM_PHONG.Data.filter((p: any) => p.idh === Number(selectedDepartId) && p.active === 1);

    // Khi đổi khoa → reset phòng
    useEffect(() => {
        setSelectedRoomId("");
    }, [selectedDepartId]);

    // Xử lý nút Tìm kiếm
    const handleTimKiem = async () => {
        if (!selectedDepartId) {
            alert("Vui lòng chọn Khoa!");
            return;
        }
        if (!selectedRoomId) {
            alert("Vui lòng chọn Phòng!");
            return;
        }

        setLoading(true);
        try {
            console.log("Gọi API với medexalreceiveid =", selectedRoomId);
            const data = await fetchPatientsFromApi(
                selectedRoomId,
                fromDate ? formatDateForAPI(fromDate) : undefined,
                toDate ? formatDateForAPI(toDate) : undefined
            );
            onFilter(data);
            console.log("Đã hiển thị:", data.length, "bệnh nhân đang nằm viện");
        } catch (err) {
            alert("Lỗi kết nối đến server!");
            onFilter([]);
        } finally {
            setLoading(false);
        }
    };

    const handleTimKiems = async () => {
        // console.log("Bấm tìm kiếm – đang lọc bệnh nhân nội trú hiện hành...");
        // console.log("Tìm kiếm với:", { statusId });
        console.log("Tìm kiếm với:", { departs });
        console.log("Tìm kiếm với:", { rooms });

        setLoading(true);
        try {
            // GỌI API MỚI: CHỈ CẦN TRUYỀN KHOA (ngày sẽ tự động lọc đến hôm nay)
            const data = await fetchPatientsFromApi(
                selectedRoomId !== 'all' ? selectedRoomId : undefined,
            );
            onFilter(data);
            console.log("Đã hiển thị:", data.length, "bệnh nhân đang nằm viện");
        } catch (err) {
            alert("Lỗi tải dữ liệu!");
        } finally {
            setLoading(false);
        }
    };

    const handleLamMoi = () => {
        setSelectedDepartId("");
        setSelectedRoomId("");
        setFromDate("");
        setToDate("");
        onFilter([]);
    };
    // const handleLamMoi = async () => {
    //     setKhoa("all");
    //     setFromDate("");
    //     setToDate("");
    //     setMaBenhAn("");
    //     setLoading(true);
    //     const data = await fetchPatients(); // tất cả bệnh nhân đang nằm
    //     onFilter(data);
    //     setLoading(false);
    // };

    //const isValidDateRange = !fromDate || !toDate || new Date(toDate) >= new Date(fromDate);
    return (
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-white/[0.1] p-6 mb-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-5 flex items-center gap-2">
                Tìm kiếm bệnh nhân nội trú
                {/* Hiển thị khu vực đang xem */}
                {/* {selectedDepartId && selectedRoomId && (
                    <div className="mt-5 p-4 bg-gradient-to-r from-brand-50 to-blue-50 dark:from-brand-900/20 dark:to-blue-900/20 rounded-lg border border-brand-200 dark:border-brand-800">
                        <p className="text-sm font-semibold text-brand-700 dark:text-brand-300">
                            Đã chọn:
                            <span className="text-gray-900 dark:text-white">
                                {" "}{departs.find(k => k.id === Number(selectedDepartId))?.name}
                            </span>
                            {" → "}
                            <span className="text-gray-900 dark:text-white font-bold">
                                {rooms.find(p => p.id === Number(selectedRoomId))?.name}
                            </span>
                        </p>
                    </div>
                )} */}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                {/* Combo Khoa */}
                <div>
                    <label className="block text-sm font-medium mb-2 text-gray-700">Khoa</label>
                    <select
                        value={selectedDepartId}
                        onChange={(e) => setSelectedDepartId(e.target.value)}
                        className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-500 focus:border-brand-500"
                    >
                        <option value=""></option>
                        {departs.map((khoa) => (
                            <option key={khoa.id} value={khoa.id}>
                                {khoa.name} ({khoa.code})
                            </option>
                        ))}
                    </select>
                </div>

                {/* Combo Phòng - chỉ hiện khi đã chọn khoa */}
                <div>
                    <label className="block text-sm font-medium mb-2 text-gray-700">Phòng</label>
                    <select
                        value={selectedRoomId}
                        onChange={(e) => setSelectedRoomId(e.target.value)}
                        disabled={!selectedDepartId}
                        className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-500 focus:border-brand-500 disabled:bg-gray-100"
                    >
                        <option value="">
                            {selectedDepartId
                                ? rooms.length > 0
                                    ? "-- Chọn phòng --"
                                    : "Không có phòng"
                                //: "Vui lòng chọn khoa trước"}
                                : ""}
                        </option>
                        {rooms.map((phong) => (
                            <option key={phong.id} value={phong.id}>
                                {phong.name} ({phong.code})
                            </option>
                        ))}
                    </select>
                </div>
                {/* Từ ngày */}
                <div className="sm:col-span-1">
                    <DatePicker
                        id="from-date"
                        label="Từ ngày"
                        placeholder="dd/mm/yyyy"
                        defaultDate={fromDate}
                        // onChange={(dates) => {
                        //     const date = Array.isArray(dates) ? dates[0] : dates;
                        //     if (date) {
                        //         setFromDate(date.toISOString().split("T")[0]);
                        //     }
                        // }}
                        onChange={(dates) => {
                            const date = Array.isArray(dates) ? dates[0] : dates;
                            if (date instanceof Date && !isNaN(date)) {
                                // CÁCH ĐÚNG: lấy ngày theo giờ local Việt Nam
                                const year = date.getFullYear();
                                const month = String(date.getMonth() + 1).padStart(2, "0");
                                const day = String(date.getDate()).padStart(2, "0");
                                setFromDate(`${year}-${month}-${day}`);
                            } else {
                                setFromDate("");
                            }
                        }}
                    />
                </div>

                {/* Đến ngày */}
                <div className="sm:col-span-0">
                    <DatePicker
                        id="to-date"
                        label="Đến ngày"
                        placeholder="dd/mm/yyyy"
                        defaultDate={toDate}
                        onChange={(dates) => {
                            const date = Array.isArray(dates) ? dates[0] : dates;
                            if (date instanceof Date && !isNaN(date)) {
                                const year = date.getFullYear();
                                const month = String(date.getMonth() + 1).padStart(2, "0");
                                const day = String(date.getDate()).padStart(2, "0");
                                setToDate(`${year}-${month}-${day}`);
                            } else {
                                setToDate("");
                            }
                        }}
                    />
                </div>

                {/* <div>
                    <label className="block text-sm font-medium mb-2">Từ ngày</label>
                    <input type="date" value={fromDate} onChange={e => setFromDate(e.target.value)} className="w-full px-4 py-3 rounded-lg border" />
                </div>

                <div>
                    <label className="block text-sm font-medium mb-2">Đến ngày</label>
                    <input type="date" value={toDate} onChange={e => setToDate(e.target.value)} className="w-full px-4 py-3 rounded-lg border" />
                </div> */}

                <div className="flex items-end gap-3">
                    <Button variant="outline" onClick={handleLamMoi} disabled={loading}>
                        Làm mới
                    </Button>
                    <Button variant="primary" onClick={() => {
                        console.log("Bấm tìm kiếm với:", { selectedRoomId });
                        handleTimKiem();
                    }} disabled={loading}>
                        {loading ? "Đang tìm..." : "Tìm kiếm"}
                    </Button>

                </div>

            </div>
            {/* Nút hành động */}
            {/* <div className="mt-6 flex justify-end gap-3">
                <Button
                    size="md"
                    variant="outline"
                    onClick={handleLamMoi}
                    className="border-gray-400 text-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700"
                >
                    Làm mới
                </Button>
                <Button
                    size="md"
                    variant="primary"
                    onClick={handleTimKiem}
                    className="bg-brand-600 hover:bg-brand-700 text-white font-medium shadow-md"
                >
                    Tìm kiếm
                </Button>
            </div> */}
        </div>
    );
}
