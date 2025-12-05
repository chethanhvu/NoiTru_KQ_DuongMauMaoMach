
import { useState } from "react";
import {
    Table,
    TableBody,
    TableCell,
    TableHeader,
    TableRow,
} from "../../ui/table";

import Badge from "../../ui/badge/Badge";
import Button from "../../ui/button/Button"; // ← thêm import
import { Modal } from "../../ui/modal/index";   // ← thêm import

interface ListPatient {
    id: number;
    thoigianvao: string;
    thoigiannhap: string;
    mabenhnhan: string;
    tenbenhnhan: string;
    diachi: string;
    ngaysinh: string;
    mayte: string;
    phong: string;
    giuong: string;
    trangthai: string;
}
interface ListYlenh {
    id: number;
    ngaygiotao: string;
    dienbienbenh: string;
    mach: string;
    huyetap: string;
    nhiptho: string;
    nhietdo: string;
    chieucao: string;
    cannang: string;
    bmi: string;
    spo2: string;
    bacsi: string;
    trangthai: string;
    idbenhnhan: string;
    chidinh?: {
        machidinh: string;
        tenchidinh: string;
        bacsichidinh: string;
        thoigianchidinh: string;
        dieuduongthuchien: string;
        thoigianthuchien: string;
        ghichu: string;
        trangthaichidinh: string
    }[];
}

// Define the table data using the interface
const tableData: ListPatient[] = [
    {
        id: 1,
        thoigianvao: "18/11/2025 08:33",
        thoigiannhap: "18/11/2025 10:35",
        mabenhnhan: "25336029451",
        tenbenhnhan: "TRẦN KIM HÙNG",
        diachi: "460/4 Nơ Trang Long, Phường Bình Lợi Trung, Thành phố Hồ Chí Minh",
        ngaysinh: "02/09/1950",
        mayte: "07976825006288",
        phong: "P401",
        giuong: "Giường kế hoạch khoa nội - nhi H006",
        trangthai: "Active",
    },
    {
        id: 2,
        thoigianvao: "18/11/2025 09:36",
        thoigiannhap: "18/11/2025 11:10",
        mabenhnhan: "25336029536",
        tenbenhnhan: "HUỲNH HỮU ÍCH",
        diachi: "Số 49/19, Đường Lê Văn Duyệt, Phường Gia Định, Thành phố Hồ Chí Minh",
        ngaysinh: "08/04/1941",
        mayte: "07976825006291",
        phong: "P405",
        giuong: "Giường kế hoạch khoa nội - nhi H008",
        trangthai: "Active",
    },
    {
        id: 3,
        thoigianvao: "19/11/2025 01:22",
        thoigiannhap: "19/11/2025 02:50",
        mabenhnhan: "23336005626",
        tenbenhnhan: "NGUYỄN THÀNH NAM",
        diachi: "127/7C Xô Viết Nghệ Tĩnh, Phường Thạnh Mỹ Tây, Thành phố Hồ Chí Minh",
        ngaysinh: "07/06/1952",
        mayte: "07976825006304",
        phong: "P403",
        giuong: "Giường kế hoạch khoa nội - nhi H009",
        trangthai: "Active",
    },
    {
        id: 4,
        thoigianvao: "19/11/2025 09:58",
        thoigiannhap: "19/11/2025 10:35",
        mabenhnhan: "24336011716",
        tenbenhnhan: "HỒ THỊ HƯỜNG",
        diachi: "245/22 Bình Lợi, Phường Bình Lợi Trung, Thành phố Hồ Chí Minh",
        ngaysinh: "01/01/1950",
        mayte: "07976825006310",
        phong: "P402",
        giuong: " Giường kê thêm khoa nội - nhi T004",
        trangthai: "Active",
    },

];

// Define the table data using the interface
const tableYlenh: ListYlenh[] = [
    {
        id: 1,
        ngaygiotao: "20/11/2025 07:00",
        dienbienbenh: "Nhận bệnh",
        mach: "100",
        huyetap: "160/90",
        nhiptho: "30",
        nhietdo: "37",
        chieucao: "0,0",
        cannang: "0,0",
        bmi: "",
        spo2: "100,0",
        bacsi: "BS. Phạm Nguyễn Mai Vy",
        trangthai: "Active",
        idbenhnhan: "1",
        chidinh: [
            {
                machidinh: "XN.SH.0146",
                tenchidinh: "Xét nghiệm đường máu mao mạch tại giường (một lần) [D]",
                bacsichidinh: "BS. Nguyễn Trọng Nhân",
                thoigianchidinh: "08:00 19/11/2025 ",
                dieuduongthuchien: "",
                thoigianthuchien: "",
                ghichu: "lúc 6h ngày 20/11/2025",
                trangthaichidinh: "Active"
            },
            {
                machidinh: "XN.HH.0033",
                tenchidinh: "Tổng phân thích tế bào ngoại vi (bằng máy đếm laser) [Máu] [C]",
                bacsichidinh: "BS. Nguyễn Trọng Nhân",
                thoigianchidinh: "08:00 19/11/2025 ",
                dieuduongthuchien: "",
                thoigianthuchien: "",
                ghichu: "lúc 6h ngày 20/11/2025",
                trangthaichidinh: "Active"
            },
        ]
    },
    {
        id: 2,
        ngaygiotao: "18/11/2025 07:33",
        dienbienbenh: "Y lệnh",
        mach: "",
        huyetap: "",
        nhiptho: "",
        nhietdo: "",
        chieucao: "",
        cannang: "",
        bmi: "",
        spo2: "",
        bacsi: "BS. Phạm Nguyễn Mai Vy",
        trangthai: "Active",
        idbenhnhan: "2",
        chidinh: []
    },
    {
        id: 3,
        ngaygiotao: "18/11/2025 09:09",
        dienbienbenh: "Thuốc 20/11/2025",
        mach: "",
        huyetap: "",
        nhiptho: "",
        nhietdo: "",
        chieucao: "",
        cannang: "",
        bmi: "",
        spo2: "",
        bacsi: "BS. Phạm Nguyễn Mai Vy",
        trangthai: "Active",
        idbenhnhan: "3",
        chidinh: []
    },
    {
        id: 4,
        ngaygiotao: "18/11/2025 15:09",
        dienbienbenh: "Thuốc 21/11/2025",
        mach: "",
        huyetap: "",
        nhiptho: "",
        nhietdo: "",
        chieucao: "",
        cannang: "",
        bmi: "",
        spo2: "",
        bacsi: "BS. Phạm Nguyễn Mai Vy",
        trangthai: "Active",
        idbenhnhan: "1",
        chidinh: [
            {
                machidinh: "XN.SH.0146",
                tenchidinh: "Xét nghiệm đường máu mao mạch tại giường (một lần) [D]",
                bacsichidinh: "BS. Nguyễn Trọng Nhân",
                thoigianchidinh: "08:00 19/11/2025 ",
                dieuduongthuchien: "",
                thoigianthuchien: "",
                ghichu: "lúc 6h ngày 20/11/2025",
                trangthaichidinh: "Active"
            },
            {
                machidinh: "XN.HH.0033",
                tenchidinh: "Tổng phân thích tế bào ngoại vi (bằng máy đếm laser) [Máu] [C]",
                bacsichidinh: "BS. Nguyễn Trọng Nhân",
                thoigianchidinh: "08:00 19/11/2025 ",
                dieuduongthuchien: "",
                thoigianthuchien: "",
                ghichu: "lúc 6h ngày 20/11/2025",
                trangthaichidinh: "Active"
            },
        ]
    },
    {
        id: 5,
        ngaygiotao: "18/11/2025 17:09",
        dienbienbenh: "Thuốc 21/11/2025",
        mach: "",
        huyetap: "",
        nhiptho: "",
        nhietdo: "",
        chieucao: "",
        cannang: "",
        bmi: "",
        spo2: "",
        bacsi: "BS. Phạm Nguyễn Mai Vy",
        trangthai: "Active",
        idbenhnhan: "1",
        chidinh: [
            {
                machidinh: "XN.SH.0146",
                tenchidinh: "Xét nghiệm đường máu mao mạch tại giường (một lần) [D]",
                bacsichidinh: "BS. Nguyễn Trọng Nhân",
                thoigianchidinh: "08:00 19/11/2025 ",
                dieuduongthuchien: "",
                thoigianthuchien: "",
                ghichu: "lúc 6h ngày 20/11/2025",
                trangthaichidinh: "Active"
            },
            {
                machidinh: "XN.HH.0033",
                tenchidinh: "Tổng phân thích tế bào ngoại vi (bằng máy đếm laser) [Máu] [C]",
                bacsichidinh: "BS. Nguyễn Trọng Nhân",
                thoigianchidinh: "08:00 19/11/2025 ",
                dieuduongthuchien: "",
                thoigianthuchien: "",
                ghichu: "lúc 6h ngày 20/11/2025",
                trangthaichidinh: "Active"
            },
        ]
    },
];

export default function DuongHuyetHighlight() {
    // State để lưu bệnh nhân đang được chọn xem chi tiết
    const [selectedPatient, setSelectedPatient] = useState<ListPatient | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    //const [selectedYlenh, setSelectedYlenh] = useState<number | null>(null);
    const [isModalOpenYlenh, setIsModalOpenYlenh] = useState(false);

    const openModal = (patient: ListPatient) => {
        setSelectedPatient(patient);
        setIsModalOpen(true);
    };
    // Lưu bệnh nhân được chọn để lấy id
    const openModalYlenh = (patient: ListPatient) => {
        setSelectedPatient(patient);
        setIsModalOpenYlenh(true);
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setIsModalOpenYlenh(false);
        setSelectedPatient(null);
    };

    // Lọc y lệnh theo id bệnh nhân
    const yLenhCuaBenhNhan = selectedPatient
        ? tableYlenh.filter(y => y.idbenhnhan === String(selectedPatient.id))
        : [];
    return (
        <>
            <div className="overflow-hidden rounded-xl border border-gray-200 bg-white dark:border-white/[0.05] dark:bg-white/[0.03]">
                <div className="max-w-full overflow-x-auto">
                    <Table>
                        <TableHeader className="border-b border-gray-100 dark:border-white/[0.05]">
                            <TableRow>
                                <TableCell
                                    isHeader
                                    className="px-5 py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400"
                                >
                                    Mã bệnh nhân
                                </TableCell>
                                <TableCell
                                    isHeader
                                    className="px-5 py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400"
                                >
                                    Tên bệnh nhân
                                </TableCell>
                                <TableCell
                                    isHeader
                                    className="px-5 py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400"
                                >
                                    Địa chỉ
                                </TableCell>
                                <TableCell
                                    isHeader
                                    className="px-5 py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400"
                                >
                                    Ngày sinh
                                </TableCell>
                                <TableCell
                                    isHeader
                                    className="px-5 py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400"
                                >
                                    Mã y tế
                                </TableCell>
                                <TableCell
                                    isHeader
                                    className="px-5 py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400"
                                >
                                    Phòng
                                </TableCell>
                                <TableCell
                                    isHeader
                                    className="px-5 py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400"
                                >
                                    Giường
                                </TableCell>
                                {/* <TableCell
                isHeader
                className="px-5 py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400"
              >
                User
              </TableCell>
              <TableCell
                isHeader
                className="px-5 py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400"
              >
                Project Name
              </TableCell>
              <TableCell
                isHeader
                className="px-5 py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400"
              >
                Team
              </TableCell>
              <TableCell
                isHeader
                className="px-5 py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400"
              >
                Status
              </TableCell>
              <TableCell
                isHeader
                className="px-5 py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400"
              >
                Budget
              </TableCell> */}
                            </TableRow>
                        </TableHeader>

                        <TableBody className="divide-y divide-gray-100 dark:divide-white/[0.05]">
                            {tableData.map((listpatient) => (
                                <TableRow key={listpatient.id}>
                                    <TableCell className="px-4 py-3 text-gray-500 text-start text-theme-sm dark:text-gray-400">
                                        {listpatient.mabenhnhan}
                                    </TableCell>
                                    <TableCell className="px-4 py-3 text-gray-500 text-start text-theme-sm dark:text-gray-400">
                                        {listpatient.tenbenhnhan}
                                    </TableCell>
                                    <TableCell className="px-4 py-3 text-gray-500 text-start text-theme-sm dark:text-gray-400">
                                        {listpatient.diachi}
                                    </TableCell>
                                    <TableCell className="px-4 py-3 text-gray-500 text-start text-theme-sm dark:text-gray-400">
                                        {listpatient.ngaysinh}
                                    </TableCell>
                                    <TableCell className="px-4 py-3 text-gray-500 text-start text-theme-sm dark:text-gray-400">
                                        {listpatient.mayte}
                                    </TableCell>
                                    <TableCell className="px-4 py-3 text-gray-500 text-start text-theme-sm dark:text-gray-400">
                                        {listpatient.phong}
                                    </TableCell>
                                    <TableCell className="px-4 py-3 text-gray-500 text-start text-theme-sm dark:text-gray-400">
                                        {listpatient.giuong}
                                    </TableCell>
                                    <TableCell className="px-4 py-3">
                                        <Button
                                            size="sm"
                                            variant="primary"
                                            onClick={() => openModal(listpatient)}
                                        >
                                            Xem
                                        </Button>
                                    </TableCell>
                                    <TableCell className="px-4 py-3">
                                        <Button
                                            size="sm"
                                            variant="outline"
                                            onClick={() => openModalYlenh(listpatient)}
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
            {/* Modal hiện thông tin chi tiết */}
            <Modal
                isOpen={isModalOpen}
                onClose={closeModal}
                className="max-w-4xl max-h-[90vh] overflow-y-auto p-8"
                closeOnOverlayClick={false} // QUAN TRỌNG: false = không tắt khi click ngoài
            >
                {selectedPatient && (
                    <div className="space-y-6">
                        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                            Thông tin y lệnh:
                        </h2>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
                            <div>
                                <span className="font-medium text-gray-600 dark:text-gray-400">Mã bệnh nhân:</span>
                                <p className="mt-1 text-gray-900 dark:text-white">{selectedPatient.mabenhnhan}</p>
                            </div>
                            <div>
                                <span className="font-medium text-gray-600 dark:text-gray-400">Họ tên:</span>
                                <p className="mt-1 text-gray-900 dark:text-white font-semibold">{selectedPatient.tenbenhnhan}</p>
                            </div>
                            <div>
                                <span className="font-medium text-gray-600 dark:text-gray-400">Ngày sinh:</span>
                                <p className="mt-1">{selectedPatient.ngaysinh}</p>
                            </div>
                            <div>
                                <span className="font-medium text-gray-600 dark:text-gray-400">Mã y tế:</span>
                                <p className="mt-1">{selectedPatient.mayte}</p>
                            </div>
                            <div>
                                <span className="font-medium text-gray-600 dark:text-gray-400">Địa chỉ:</span>
                                <p className="mt-1">{selectedPatient.diachi}</p>
                            </div>
                            <div>
                                <span className="font-medium text-gray-600 dark:text-gray-400">Phòng:</span>
                                <p className="mt-1 font-medium text-brand-600">{selectedPatient.phong}</p>
                            </div>
                            <div>
                                <span className="font-medium text-gray-600 dark:text-gray-400">Giường:</span>
                                <p className="mt-1">{selectedPatient.giuong}</p>
                            </div>
                            <div>
                                <span className="font-medium text-gray-600 dark:text-gray-400">Thời gian vào viện:</span>
                                <p className="mt-1">{selectedPatient.thoigianvao}</p>
                            </div>
                            <div>
                                <span className="font-medium text-gray-600 dark:text-gray-400">Thời gian nhập viện:</span>
                                <p className="mt-1">{selectedPatient.thoigiannhap}</p>
                            </div>
                            <div>
                                <span className="font-medium text-gray-600 dark:text-gray-400">Trạng thái:</span>
                                <Badge className="mt-1" size="sm" color="success">
                                    {selectedPatient.trangthai}
                                </Badge>
                            </div>
                        </div>

                        <div className="pt-4 border-t border-gray-200 dark:border-white/[0.1] flex justify-end">
                            <Button variant="outline" onClick={closeModal}>
                                Đóng
                            </Button>
                        </div>
                    </div>
                )}
            </Modal>
            {/* MODAL Y LỆNH - SIÊU XỊN VỚI THANH CUỘN MƯỢT */}
            <Modal
                isOpen={isModalOpenYlenh}
                onClose={closeModal}
                className="max-w-6xl w-full max-h-[95vh] p-0" // p-0 để tự do thiết kế bên trong
                closeOnOverlayClick={false}
                showCloseButton={true}
            >
                <div className="flex flex-col h-full bg-white dark:bg-gray-900 rounded-3xl overflow-hidden">
                    {/* Header cố định */}
                    <div className="px-8 py-6 border-b border-gray-200 dark:border-white/[0.1] bg-white dark:bg-gray-900">
                        <div className="flex items-center justify-between">
                            <div>
                                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                                    Y lệnh & Diễn biến bệnh
                                </h2>
                                {selectedPatient && (
                                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                                        <span className="font-semibold text-brand-600">{selectedPatient.tenbenhnhan}</span>
                                        {" • "} Mã BN: <span className="font-mono font-bold">{selectedPatient.mabenhnhan}</span>
                                        {" • "} Phòng: <span className="font-medium">{selectedPatient.phong}</span>
                                        {" • "} Giường: <span className="font-medium">{selectedPatient.giuong}</span>
                                    </p>
                                )}
                            </div>
                            {/* <Button variant="outline" size="sm" onClick={closeModal}>
                Đóng
              </Button> */}
                        </div>
                    </div>
                    {/* Thêm ngay sau phần Header, trước danh sách y lệnh */}
                    <div className="mb-6 p-6 bg-gradient-to-r from-amber-50 to-orange-50 dark:from-amber-900/30 dark:to-orange-900/30 rounded-2xl border border-amber-200 dark:border-amber-800">
                        <h3 className="text-lg font-bold text-amber-900 dark:text-amber-200 mb-4 flex items-center gap-2">
                            Đường huyết gần nhất (XN.SH.0146)
                        </h3>

                        {/* Tìm tất cả chỉ định XN.SH.0146 trong toàn bộ y lệnh của bệnh nhân */}
                        {(() => {
                            const duongHuyetList = yLenhCuaBenhNhan
                                .flatMap(yl =>
                                    yl.chidinh
                                        .filter(cd => cd.machidinh === "XN.SH.0146")
                                        .map(cd => ({
                                            ...cd,
                                            ngaygiotao: yl.ngaygiotao,
                                            bacsi: yl.bacsi
                                        }))
                                )
                                .sort((a, b) => new Date(b.ngaygiotao).getTime() - new Date(a.ngaygiotao).getTime()); // mới nhất lên đầu

                            if (duongHuyetList.length === 0) {
                                return (
                                    <p className="text-amber-700 dark:text-amber-300">
                                        Chưa có kết quả đường huyết nào
                                    </p>
                                );
                            }

                            const moiNhat = duongHuyetList[0];

                            return (
                                <div className="space-y-3">
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <span className="text-3xl font-bold text-amber-900 dark:text-amber-200">
                                                {moiNhat.ghichu.includes("mmol/L") || moiNhat.ghichu.includes("mg/dL")
                                                    ? moiNhat.ghichu
                                                    : "Chưa có kết quả"}
                                            </span>
                                            <span className="ml-3 text-sm text-amber-700 dark:text-amber-300">
                                                ← Kết quả mới nhất
                                            </span>
                                        </div>
                                        <div className="text-right text-sm">
                                            <p className="font-medium text-amber-900 dark:text-amber-200">
                                                {moiNhat.ngaygiotao}
                                            </p>
                                            <p className="text-amber-700 dark:text-amber-300">
                                                BS: {moiNhat.bacsichidinh}
                                            </p>
                                        </div>
                                    </div>

                                    {/* Hiển thị lịch sử 3 lần gần nhất (tùy chọn) */}
                                    {duongHuyetList.length > 1 && (
                                        <details className="mt-3 text-sm">
                                            <summary className="cursor-pointer text-amber-800 dark:text-amber-300 hover:underline">
                                                Xem lịch sử ({duongHuyetList.length} lần)
                                            </summary>
                                            <div className="mt-2 pl-4 border-l-2 border-amber-400 dark:border-amber-700 space-y-1">
                                                {duongHuyetList.slice(1, 4).map((dh, i) => (
                                                    <div key={i} className="flex justify-between text-amber-700 dark:text-amber-300">
                                                        <span>{dh.ngaygiotao}</span>
                                                        <span className="font-medium">
                                                            {dh.ghichu || "Chưa có kết quả"}
                                                        </span>
                                                    </div>
                                                ))}
                                            </div>
                                        </details>
                                    )}
                                </div>
                            );
                        })()}
                    </div>
                </div>
            </Modal>
        </>
    );
}
