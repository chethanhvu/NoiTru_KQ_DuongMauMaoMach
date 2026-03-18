import { useState, useEffect } from "react";
import Button from "../components/ui/button/Button";
//import Input from "../components/form/input/InputField";
import Select from "../components/form/Select";
//import Label from "../components/form/Label";
import DatePicker from "../components/form/date-picker";
//import Data_DM_KHOA from "../data/Data_DanhMucKhoa.json";
//import Data_DM_PHONG from "../data/Data_DanhMucPhong.json";
import { fetchCateMedexahHisByOffsetAndLimit } from "../services/patientApiNew"; // ← thêm import
import { fetchCateMedexalHisByOffsetAndLimit } from "../services/patientApiNew"; // ← thêm import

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
    onFilter: (
        medexalreceiveid?: string | number,
        dateFrom?: string,  // format: "2025/12/17 00:00:00"
        dateTo?: string     // format: "2025/12/25 23:59:59"
    ) => void;
}
export default function PatientFilterNew({ onFilter }: PatientFilterProps) {
    // State để lưu danh sách từ HIS (nếu cần dùng sau này)
    const [cateMedexahsHis, setCateMedexahsHis] = useState<any[]>([]);
    const [loadingCateMedexahs, setLoadingCateMedexahs] = useState(false);

    const [cateMedexalsHis, setCateMedexalsHis] = useState<any[]>([]);
    const [loadingCateMedexals, setLoadingCateMedexals] = useState(false);
    useEffect(() => {
        const loadCateMedexahsFromHis = async () => {
            setLoadingCateMedexahs(true);
            try {
                const data = await fetchCateMedexahHisByOffsetAndLimit();
                setCateMedexahsHis(data);
                //console.log("Danh sách Khoa HIS đã load:", data.length, "records");
            } catch (err) {
                console.error("Lỗi preload Khoa HIS:", err);
                // Không setError để tránh ảnh hưởng UI đăng nhập
            } finally {
                setLoadingCateMedexahs(false);
            }
        };

        loadCateMedexahsFromHis();

        const loadCateMedexalsFromHis = async () => {
            setLoadingCateMedexals(true);
            try {
                const data = await fetchCateMedexalHisByOffsetAndLimit();
                setCateMedexalsHis(data);
                //console.log("Danh sách Khu vực đã load:", data.length, "records");
            } catch (err) {
                console.error("Lỗi preload Khu vực HIS:", err);
                // Không setError để tránh ảnh hưởng UI đăng nhập
            } finally {
                setLoadingCateMedexals(false);
            }
        };

        loadCateMedexalsFromHis();
    }, []);

    const [selectedDepartId, setSelectedDepartId] = useState<string>("");
    const [selectedRoomId, setSelectedRoomId] = useState<string>("");
    const [fromDate, setFromDate] = useState<string>("");   // YYYY-MM-DD
    const [toDate, setToDate] = useState<string>("");       // YYYY-MM-DD
    const [loading, setLoading] = useState(false);
    // Chỉ lấy khoa có treatment = true (là khoa lâm sàng)
    const departs: Department[] = cateMedexahsHis.filter((k: any) => k.treatment === true);
    // Lọc phòng theo khoa được chọn
    const rooms: Room[] = selectedDepartId === ""
        ? []
        : cateMedexalsHis.filter((p: any) => p.idh === Number(selectedDepartId) && p.active === 1);

    // Chuẩn bị options từ departs
    const departOptions = [
        // { value: "", label: "" }, // option mặc định
        ...departs.map((khoa) => ({
            value: khoa.id,
            label: `${khoa.name} (${khoa.code})`,
        })),
    ];
    const roomOptions = selectedDepartId
        ? rooms.length > 0
            ? [
                //{ value: "", label: "-- Chọn phòng --" }, // option mặc định
                { value: "", label: "" }, // option mặc định
                ...rooms.map((phong) => ({
                    value: phong.id,
                    label: `${phong.name} (${phong.code})`,
                })),
            ]
            : []
        : [];
    // Hàm format ngày đúng định dạng API yêu cầu: 2025/11/26 00:00:00
    const formatToApiDate = (dateStr: string, isStart: boolean = true): string => {
        if (!dateStr) return "";
        const [year, month, day] = dateStr.split("-");
        return `${year}/${month}/${day} ${isStart ? "00:00:00" : "23:59:59"}`;
        // if (!dateStr) return "";
        // const [year, month, day] = dateStr.split("-");
        // if (dateStr === fromDate) {
        //     return `${year}/${month}/${day} 00:00:00`;
        // }
        // return `${year}/${month}/${day} 23:59:59`;
    };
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
            alert("Vui lòng chọn Khu vực!");
            return;
        }
        if (!fromDate) {
            alert("Vui lòng chọn Từ ngày!");
            return;
        }
        if (!toDate) {
            alert("Vui lòng chọn Đến ngày!");
            return;
        }
        setLoading(true);
        // Chuẩn bị tham số đúng định dạng API
        const apiDateFrom = fromDate ? formatToApiDate(fromDate, true) : undefined;
        const apiDateTo = toDate ? formatToApiDate(toDate, false) : undefined;
        // Gọi callback để cha xử lý việc fetch API
        onFilter(selectedRoomId, apiDateFrom, apiDateTo);
        setLoading(false);
    };

    return (
        <>
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-white/[0.1] p-4 sm:p-5 lg:p-6 mb-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 lg:gap-6">
                    {/* Khoa */}
                    <div>
                        {/* <p className="mb-1 text-[11px] sm:text-xs font-medium text-gray-600 dark:text-gray-400">
                            Khoa
                        </p> */}
                        <Select
                            options={departOptions}
                            value={selectedDepartId || null}
                            onChange={(value) => setSelectedDepartId(value as string)}
                            className="text-sm sm:text-sm dark:bg-dark-900 h-9"
                            isSearchable={true}
                            isClearable={false}
                            menuPlacement="auto"
                            menuPortalTarget={document.body}
                            placeholder="Khoa"
                        />
                    </div>

                    {/* Khu vực (Phòng) */}
                    <div>
                        {/* <p className="mb-1 text-[11px] sm:text-xs font-medium text-gray-600 dark:text-gray-400">
                            Khu vực
                        </p> */}
                        <Select
                            options={roomOptions}
                            value={selectedRoomId}
                            onChange={(value) => setSelectedRoomId(value as string)}
                            isDisabled={!selectedDepartId || rooms.length === 0}
                            className="text-sm sm:text-sm dark:bg-dark-900 h-9"
                            noOptionsMessage={() => null}
                            isSearchable={true}
                            isClearable={false}
                            menuPlacement="auto"
                            menuPortalTarget={document.body}
                            placeholder="Khu vực"
                        />
                    </div>

                    {/* Từ ngày */}
                    <div>
                        {/* <p className="mb-1 text-[11px] sm:text-xs font-medium text-gray-600 dark:text-gray-400">
                            Từ ngày
                        </p> */}
                        <DatePicker
                            id="from-date"
                            onChange={(dates) => {
                                const date = Array.isArray(dates) ? dates[0] : dates;
                                if (date instanceof Date && !isNaN(date.getTime())) {
                                    const year = date.getFullYear();
                                    const month = String(date.getMonth() + 1).padStart(2, "0");
                                    const day = String(date.getDate()).padStart(2, "0");
                                    setFromDate(`${year}-${month}-${day}`);
                                } else {
                                    setFromDate("");
                                }
                            }}
                            className="text-xs sm:text-sm dark:bg-dark-900 h-9"
                            placeholder="Từ ngày"
                        />
                    </div>

                    {/* Đến ngày */}
                    <div>
                        {/* <p className="mb-1 text-[11px] sm:text-xs font-medium text-gray-600 dark:text-gray-400">
                            Đến ngày
                        </p> */}
                        <DatePicker
                            id="to-date"
                            onChange={(dates) => {
                                const date = Array.isArray(dates) ? dates[0] : dates;
                                if (date instanceof Date && !isNaN(date.getTime())) {
                                    const year = date.getFullYear();
                                    const month = String(date.getMonth() + 1).padStart(2, "0");
                                    const day = String(date.getDate()).padStart(2, "0");
                                    setToDate(`${year}-${month}-${day}`);
                                } else {
                                    setToDate("");
                                }
                            }}
                            className="mb-1 text-xs sm:text-sm dark:bg-dark-900 h-9"
                            placeholder="Đến ngày"
                        />
                    </div>

                    {/* Nút Tìm kiếm */}
                    <div className="flex items-end mt-0">
                        <Button
                            className="w-full py-2 text-xs sm:text-sm font-medium"
                            size="sm"
                            variant="primary"
                            onClick={handleTimKiem}
                            disabled={loading}
                        >
                            {loading ? "Đang tìm..." : "Tìm kiếm"}
                        </Button>
                    </div>
                </div>
            </div>
            {/* <div
                className='bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-white/[0.1] p-6 mb-6'
            >
                <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
                    <div>
                        <h4 className="text-lg font-semibold text-gray-800 dark:text-white/90 lg:mb-6">
                            Personal Information
                        </h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 lg:gap-6">
                            <div className="lg:col-span-1">
                                <p className="mb-1 text-xs text-gray-500 dark:text-gray-400">Khoa</p>
                                <Select
                                    options={departOptions}
                                    value={selectedDepartId || null}
                                    onChange={(value) => setSelectedDepartId(value as string)}
                                    className="dark:bg-dark-900"
                                    isSearchable={true}
                                    isClearable={false}
                                    menuPlacement="auto"
                                    menuPortalTarget={document.body}
                                />
                            </div>

                            <div className="lg:col-span-1">
                                <p className="mb-1 text-xs text-gray-500 dark:text-gray-400">Khu vực</p>
                                <Select
                                    options={roomOptions}
                                    value={selectedRoomId}
                                    onChange={(value) => setSelectedRoomId(value as string)}
                                    isDisabled={!selectedDepartId || rooms.length === 0}
                                    className="dark:bg-dark-900"
                                    noOptionsMessage={() => null}
                                />
                            </div>

                            <div className="lg:col-span-1">
                                <p className="mb-1 text-xs text-gray-500 dark:text-gray-400">Từ ngày</p>
                                <DatePicker
                                    id="from-date"
                                    label=""
                                    onChange={(dates) => {
                                        const date = Array.isArray(dates) ? dates[0] : dates;
                                        if (date instanceof Date && !isNaN(date.getTime())) {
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

                            <div className="lg:col-span-1">
                                <p className="mb-1 text-xs text-gray-500 dark:text-gray-400">Đến ngày</p>
                                <DatePicker
                                    id="to-date"
                                    label=""
                                    onChange={(dates) => {
                                        const date = Array.isArray(dates) ? dates[0] : dates;
                                        if (date instanceof Date && !isNaN(date.getTime())) {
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

                            <div className="lg:col-span-1 flex items-end">
                                <Button
                                    className="w-full lg:w-auto"
                                    size="sm"
                                    variant="primary"
                                    onClick={handleTimKiem}
                                    disabled={loading}
                                >
                                    {loading ? "Đang tìm..." : "Tìm kiếm"}
                                </Button>
                            </div>
                        </div>
                    </div>
                </div >
            </div > */}
        </>
    );
}