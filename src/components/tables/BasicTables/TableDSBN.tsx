import { useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableRow,
} from "../../ui/table";

import Badge from "../../ui/badge/Badge";

import { Modal } from "../../ui/modal/index";   // ← thêm import
import Button from "../../ui/button/Button"

//import Data from "../../../data/Data_HC.json";

// interface Order {
//   id: number;
//   user: {
//     image: string;
//     name: string;
//     role: string;
//   };
//   projectName: string;
//   team: {
//     images: string[];
//   };
//   status: string;
//   budget: string;
// }
interface TableDSBNProps {
  data: any[];
}

interface TableDSBNProps {
  filters?: {
    phong: string;
    trangthai: string;
    ngayvaotu: string;
    ngayvaoden: string;
  };
}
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
// const tableData: ListPatient[] = [
//   {
//     id: 1,
//     thoigianvao: "18/11/2025 08:33",
//     thoigiannhap: "18/11/2025 10:35",
//     mabenhnhan: "25336029451",
//     tenbenhnhan: "TRẦN KIM HÙNG",
//     diachi: "460/4 Nơ Trang Long, Phường Bình Lợi Trung, Thành phố Hồ Chí Minh",
//     ngaysinh: "02/09/1950",
//     mayte: "07976825006288",
//     phong: "P401",
//     giuong: "Giường kế hoạch khoa nội - nhi H006",
//     trangthai: "Active",
//   },
//   {
//     id: 2,
//     thoigianvao: "18/11/2025 09:36",
//     thoigiannhap: "18/11/2025 11:10",
//     mabenhnhan: "25336029536",
//     tenbenhnhan: "HUỲNH HỮU ÍCH",
//     diachi: "Số 49/19, Đường Lê Văn Duyệt, Phường Gia Định, Thành phố Hồ Chí Minh",
//     ngaysinh: "08/04/1941",
//     mayte: "07976825006291",
//     phong: "P405",
//     giuong: "Giường kế hoạch khoa nội - nhi H008",
//     trangthai: "Active",
//   },
//   {
//     id: 3,
//     thoigianvao: "19/11/2025 01:22",
//     thoigiannhap: "19/11/2025 02:50",
//     mabenhnhan: "23336005626",
//     tenbenhnhan: "NGUYỄN THÀNH NAM",
//     diachi: "127/7C Xô Viết Nghệ Tĩnh, Phường Thạnh Mỹ Tây, Thành phố Hồ Chí Minh",
//     ngaysinh: "07/06/1952",
//     mayte: "07976825006304",
//     phong: "P403",
//     giuong: "Giường kế hoạch khoa nội - nhi H009",
//     trangthai: "Active",
//   },
//   {
//     id: 4,
//     thoigianvao: "19/11/2025 09:58",
//     thoigiannhap: "19/11/2025 10:35",
//     mabenhnhan: "24336011716",
//     tenbenhnhan: "HỒ THỊ HƯỜNG",
//     diachi: "245/22 Bình Lợi, Phường Bình Lợi Trung, Thành phố Hồ Chí Minh",
//     ngaysinh: "01/01/1950",
//     mayte: "07976825006310",
//     phong: "P402",
//     giuong: " Giường kê thêm khoa nội - nhi T004",
//     trangthai: "Active",
//   },

// ];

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
        dieuduongthuchien: "Chế Thanh Vũ",
        thoigianthuchien: "05:55 20/11/2025",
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

export default function TableDSBN({ data }: TableDSBNProps) {
  if (data.length === 0) {
    return <div className="text-center py-10 text-gray-500">Không có dữ liệu</div>;
  }

  // State để lưu bệnh nhân đang được chọn xem chi tiết
  const [selectedPatient, setSelectedPatient] = useState<ListPatient | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [isYLenhModalOpen, setYLenhIsModalOpen] = useState(false);

  const [isNhapKetQuaOpen, setIsNhapKetQuaOpen] = useState(false);
  const [ketQuaDuongHuyet, setKetQuaDuongHuyet] = useState("");
  const [currentChiDinh, setCurrentChiDinh] = useState<ChiDinh | null>(null); // lưu chỉ định đang nhập

  const openModal = (patient: ListPatient) => {
    setSelectedPatient(patient);
    setIsModalOpen(true);
  };
  // Lưu bệnh nhân được chọn để lấy id
  const openModalYlenh = (data: ListPatient) => {
    setSelectedPatient(data);
    setYLenhIsModalOpen(true);
  };

  const openNhapKetQua = (cd: ChiDinh) => {
    setCurrentChiDinh(cd);
    setKetQuaDuongHuyet("");
    setIsNhapKetQuaOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setYLenhIsModalOpen(false);
    setSelectedPatient(null);
  };

  const handleLuuKetQua = () => {
    if (!ketQuaDuongHuyet) return alert("Vui lòng nhập kết quả!");
    //alert(`Đã lưu kết quả: ${ketQuaDuongHuyet} mmol/L`);

    // Trong handleLuuKetQua
    alert(`Đã lưu thành công!\nKết quả: ${ketQuaDuongHuyet} mmol/L\nThời gian thực hiện: ${new Date().toLocaleString('vi-VN')}\nNgười thực hiện: Chế Thanh Vũ`);
    setIsNhapKetQuaOpen(false);
  };

  const handleInKetQua = () => {
    window.print(); // hoặc gọi API in
  };

  // Lọc y lệnh theo id bệnh nhân
  const yLenhCuaBenhNhan = selectedPatient
    ? tableYlenh.filter(y => y.idbenhnhan === String(selectedPatient.id))
    : [];

  return (
    <>
      {/* <div className="rounded-xl border border-gray-200 bg-white dark:border-white/[0.05] dark:bg-white/[0.03] overflow-hidden">
        <div className="max-h-96 overflow-y-auto">
          <Table className="min-w-[600px]">
            <TableHeader className="bg-gray-50 dark:bg-gray-800 border-b border-gray-200 dark:border-white/[0.1]">
              <TableRow>
                <TableCell isHeader className="px-6 py-4 font-semibold text-gray-700 dark:text-gray-300 whitespace-nowrap">
                  Mã bệnh nhân
                </TableCell>
                <TableCell isHeader className="px-6 py-4 font-semibold text-gray-700 dark:text-gray-300 whitespace-nowrap">
                  Tên bệnh nhân
                </TableCell>
                <TableCell isHeader className="px-6 py-4 font-semibold text-gray-700 dark:text-gray-300 whitespace-nowrap">
                  Ngày sinh
                </TableCell>
                <TableCell isHeader className="px-6 py-4 font-semibold text-gray-700 dark:text-gray-300 whitespace-nowrap">
                  Mã y tế
                </TableCell>
                <TableCell isHeader className="px-6 py-4 font-semibold text-gray-700 dark:text-gray-300 whitespace-nowrap">
                  Phòng
                </TableCell>
                <TableCell isHeader className="px-6 py-4 font-semibold text-gray-700 dark:text-gray-300 whitespace-nowrap">
                  Giường
                </TableCell>
                <TableCell isHeader className="px-6 py-4 font-semibold text-gray-700 dark:text-gray-300 whitespace-nowrap">
                  Khoa
                </TableCell>
                <TableCell isHeader className="px-6 py-4 font-semibold text-gray-700 dark:text-gray-300 whitespace-nowrap text-center">
                  Hành động
                </TableCell>
              </TableRow>
            </TableHeader>

            <TableBody className="divide-y divide-gray-100 dark:divide-white/[0.05]">
              {data.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={8} className="text-center py-12 text-gray-500">
                    Không có bệnh nhân nào
                  </TableCell>
                </TableRow>
              ) : (
                data.map((p) => (
                  <TableRow
                    key={p.patient_id}
                    className="hover:bg-gray-50 dark:hover:bg-white/[0.03] transition-colors"
                  >
                    <TableCell className="px-6 py-4 font-medium text-gray-900 dark:text-white whitespace-nowrap">
                      {p.patient_id}
                    </TableCell>
                    <TableCell className="px-6 py-4 text-gray-700 dark:text-gray-300">
                      {p.HC_NGUOI_BENH_DG_HO_TEN}
                    </TableCell>
                    <TableCell className="px-6 py-4 text-gray-600 dark:text-gray-400 whitespace-nowrap">
                      {p.HC_NGUOI_BENH_DG_NGAY_SINH}
                    </TableCell>
                    <TableCell className="px-6 py-4 font-mono text-sm text-gray-600 dark:text-gray-400">
                      {p.reception_queue_id}
                    </TableCell>
                    <TableCell className="px-6 py-4 text-gray-600 dark:text-gray-400">
                      {p.in_patient_room_name || "-"}
                    </TableCell>
                    <TableCell className="px-6 py-4 font-medium text-brand-600 dark:text-brand-400">
                      {p.in_patient_bed_name || "Chưa có giường"}
                    </TableCell>
                    <TableCell className="px-6 py-4 text-gray-600 dark:text-gray-400">
                      {p.KHOA_DIEU_TRI?.MO_TA || "Chưa xác định"}
                    </TableCell>
                    <TableCell className="px-6 py-4 text-center">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => openModalYlenh(data)} // Truyền đúng bệnh nhân
                        className="min-w-20"
                      >
                        Y lệnh
                      </Button>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
        {data.length > 0 && (
          <div className="px-6 py-3 text-sm text-gray-600 dark:text-gray-400 border-t border-gray-200 dark:border-white/[0.1]">
            Đang hiển thị <strong>{data.length}</strong> bệnh nhân
          </div>
        )}
      </div> */}
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white dark:border-white/[0.05] dark:bg-white/[0.03]">
        <div className="max-h-96 overflow-y-auto">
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
              </TableRow>
            </TableHeader>

            <TableBody className="divide-y divide-gray-100 dark:divide-white/[0.05]">
              {data.map((p) => (
                <TableRow key={p.patient_id}>
                  <TableCell className="px-4 py-3 text-gray-500 text-start text-theme-xs dark:text-gray-400">{p.hospcode}</TableCell>
                  <TableCell className="px-4 py-3 text-gray-500 text-start text-theme-xs dark:text-gray-400">{p.fullname}</TableCell>
                  <TableCell className="px-4 py-3 text-gray-500 text-start text-theme-xs dark:text-gray-400">{p.daybr}/{p.monthbr}/{p.yearbr}</TableCell>
                  <TableCell className="px-4 py-3 text-gray-500 text-start text-theme-xs dark:text-gray-400">{p.recordcode}</TableCell>
                  <TableCell className="px-4 py-3 text-gray-500 text-start text-theme-xs dark:text-gray-400">{p.roomname}</TableCell>
                  <TableCell className="px-4 py-3 text-gray-500 text-start text-theme-xs dark:text-gray-400">{p.bebname}</TableCell>
                  {/* <TableCell className="px-1 py-3">
                    <Button
                      size="sm"
                      variant="primary"
                      onClick={() => openModal(listpatient)}
                    >
                      Xem
                    </Button>
                  </TableCell> */}
                  <TableCell className="px-1 py-3">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => openModalYlenh(data)}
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

      {/* Modal Y LỆNH */}
      {/* <Modal
        isOpen={isModalOpenYlenh}
        onClose={closeModal}
        className="max-w-7xl max-h-[95vh] p-6"
        closeOnOverlayClick={false} // QUAN TRỌNG: false = không tắt khi click ngoài
      >
        <div className="flex flex-col h-full">
          <div className="flex items-center justify-between mb-6 pb-4 border-b">
            <div>
              {selectedPatient && (
                <p className="text-gray-600 mt-1">
                  <span className="font-medium">{selectedPatient.tenbenhnhan}</span> -
                  Mã BN: <span className="font-semibold">{selectedPatient.mabenhnhan}</span>
                </p>
              )}
            </div>
          </div>
          <div className="flex-1 overflow-auto">
            {yLenhCuaBenhNhan.length === 0 ? (
              <div className="text-center py-12 text-gray-500">
                Chưa có y lệnh nào cho bệnh nhân này
              </div>
            ) : (
              <div className="space-y-8">
                {yLenhCuaBenhNhan.map((yl) => (
                  <div key={yl.id} className="bg-gray-50 dark:bg-white/[0.03] rounded-xl p-6 border">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <p className="font-semibold text-lg">Ngày giờ tạo</p>
                        <p className="text-sm text-gray-600">{yl.ngaygiotao}</p>
                        <p className="text-sm text-gray-600">Mạch: {yl.mach} - Huyết áp: {yl.huyetap} -
                          Nhịp thở: {yl.nhiptho} - Nhiệt độ: {yl.nhietdo} - Chiếu cao: {yl.chieucao} - 
                          Cân nặng: {yl.cannang} - BMI: {yl.bmi} - SPO2: {yl.spo2}
                        </p>
                      </div>
                      <div>
                        <p className="font-semibold text-lg">Diễn biến bệnh</p>
                        <p className="text-sm text-gray-600">{yl.dienbienbenh}</p>
                      </div>
                      <div>
                        <p className="font-semibold text-lg">Bác sỹ</p>
                        <p className="text-sm text-gray-600">{yl.bacsi}</p>
                      </div>
                    </div>

                    {yl.chidinh.length > 0 && (
                      <div className="mt-4">
                        <h4 className="font-medium mb-3 text-brand-600">Chỉ định:</h4>
                        <div className="space-y-3">
                          {yl.chidinh.map((cd, idx) => (
                            <div key={idx} className="bg-white dark:bg-gray-800 rounded-lg p-4 border">
                              <p className="font-medium">{cd.tenchidinh}</p>
                              <div className="grid grid-cols-2 gap-4 mt-2 text-sm text-gray-600">
                                <div>Mã: <span className="font-mono">{cd.machidinh}</span></div>
                                <div>BS chỉ định: {cd.bacsichidinh}</div>
                                <div>Thời gian: {cd.thoigianchidinh}</div>
                                <div>Ghi chú: {cd.ghichu || "-"}</div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </Modal> */}
      {/* MODAL Y LỆNH - SIÊU XỊN VỚI THANH CUỘN MƯỢT */}
      <Modal
        isOpen={isYLenhModalOpen}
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

          {/* Nội dung cuộn được */}
          <div className="flex-1 overflow-y-auto px-8 py-6 scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-gray-100 dark:scrollbar-thumb-gray-600 dark:scrollbar-track-gray-800">
            {yLenhCuaBenhNhan.length === 0 ? (
              <div className="text-center py-20 text-gray-500 dark:text-gray-400">
                <svg className="w-16 h-16 mx-auto mb-4 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                <p className="text-lg">Chưa có y lệnh hoặc diễn biến nào</p>
              </div>
            ) : (
              <div className="space-y-6">
                {yLenhCuaBenhNhan
                  .sort((a, b) => new Date(b.ngaygiotao).getTime() - new Date(a.ngaygiotao).getTime()) // mới nhất lên đầu
                  .map((yl) => (
                    <div
                      key={yl.id}
                      className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-white/[0.05] dark:to-brand-900/20 rounded-2xl p-6 border border-blue-200 dark:border-white/[0.1] shadow-sm"
                    >
                      {/* Tiêu đề y lệnh */}
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-3">
                            <div className="w-3 h-3 rounded-full bg-brand-500"></div>
                            <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                              {yl.dienbienbenh}
                            </h3>
                          </div>
                          <div className="flex items-center gap-6 mt-2 text-sm text-gray-600 dark:text-gray-400">
                            <span className="font-medium">{yl.ngaygiotao}</span>
                            <span className="flex items-center gap-1">
                              Bác sĩ: <span className="font-semibold text-brand-600 dark:text-brand-400">{yl.bacsi}</span>
                            </span>
                          </div>
                        </div>
                        {/* <Badge color="success" size="sm">Active</Badge> */}
                      </div>

                      {/* Dấu hiệu sinh tồn (nếu có) */}
                      {(yl.mach || yl.huyetap || yl.nhiptho || yl.nhietdo || yl.spo2) && (
                        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-5 p-4 bg-white dark:bg-gray-800 rounded-xl">
                          {yl.mach && <div><span className="text-gray-500">Mạch:</span> <strong>{yl.mach}</strong></div>}
                          {yl.huyetap && <div><span className="text-gray-500">HA:</span> <strong>{yl.huyetap}</strong></div>}
                          {yl.nhiptho && <div><span className="text-gray-500">Nhịp thở:</span> <strong>{yl.nhiptho}</strong></div>}
                          {yl.nhietdo && <div><span className="text-gray-500">Nhiệt độ:</span> <strong>{yl.nhietdo}°C</strong></div>}
                          {yl.spo2 && <div><span className="text-gray-500">SpO2:</span> <strong>{yl.spo2}%</strong></div>}
                        </div>
                      )}

                      {/* Danh sách chỉ định */}
                      {yl.chidinh.length > 0 && (
                        <div>
                          <h4 className="font-semibold text-brand-600 dark:text-brand-400 mb-3 flex items-center gap-2">
                            Chỉ định ({yl.chidinh.length})
                          </h4>
                          <div className="space-y-3">
                            {yl.chidinh
                              ?.filter(cd => cd.machidinh === "XN.SH.0146") //Lọc chỉ định đường máu mao mạch
                              .map((cd, idx) => (
                                <div
                                  key={idx}
                                  className="bg-white dark:bg-gray-800 rounded-lg p-4 border border-gray-200 dark:border-white/[0.1] hover:shadow-md transition-shadow"
                                >
                                  <div className="flex items-start justify-between">
                                    <div className="flex-1">
                                      <p className="font-medium text-gray-900 dark:text-white">{cd.tenchidinh}</p>
                                      {/* {cd.ghichu && <div><span className="font-medium">Ghi chú:</span> <span className="text-brand-600">{cd.ghichu}</span></div>} */}
                                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-2 text-sm text-gray-600 dark:text-gray-400">
                                        {/* <div><span className="font-medium">Mã:</span> <code className="bg-gray-100 dark:bg-gray-700 px-2 py-0.5 rounded">{cd.machidinh}</code></div> */}
                                        <div><span className="font-medium">BS chỉ định:</span> {cd.bacsichidinh}</div>
                                        <div><span className="font-medium">Thời gian chỉ định:</span> {cd.thoigianchidinh}</div>
                                        <div><span className="font-medium">ĐD thực hiện:</span> {cd.dieuduongthuchien}</div>
                                        <div><span className="font-medium">Thời gian thực hiện:</span> {cd.thoigianthuchien}</div>
                                        {cd.ghichu && <div><span className="font-medium">Ghi chú:</span> <span className="text-brand-600">{cd.ghichu}</span></div>}
                                      </div>
                                    </div>
                                    <TableCell className="px-4 py-3">
                                      <Button size="sm" variant="outline" onClick={() => openNhapKetQua(cd)}>
                                        Nhập KQ
                                      </Button>
                                    </TableCell>

                                    {/* <Badge size="sm" color="success" className="ml-4">Active</Badge> */}
                                  </div>
                                </div>
                              ))}
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
              </div>
            )}
          </div>
        </div>
      </Modal>
      {/* MODAL NHẬP KẾT QUẢ ĐƯỜNG MÁU */}
      <Modal
        isOpen={isNhapKetQuaOpen}
        onClose={() => setIsNhapKetQuaOpen(false)}
        className="max-w-2xl p-0 overflow-hidden"
        closeOnOverlayClick={false}
      >
        <div className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white p-6 text-center">
          <h2 className="text-l font-bold">
            KẾT QUẢ XÉT NGHIỆM ĐƯỜNG MÁU MAO MẠCH TẠI GIƯỜNG
          </h2>
        </div>

        <div className="p-8 bg-gray-50 dark:bg-gray-900">
          {/* Thông tin bệnh nhân & chỉ định */}
          <div className="mb-6 text-center">
            <p className="text-lg font-semibold text-gray-800 dark:text-white">
              {selectedPatient?.tenbenhnhan} • Mã BN: {selectedPatient?.mabenhnhan}
            </p>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Phòng: {selectedPatient?.phong} • Giường: {selectedPatient?.giuong}
            </p>
            <p className="mt-2 text-sm font-medium text-brand-600">
              Chỉ định: Xét nghiệm đường máu mao mạch tại giường • Mã: XN.SH.0146
            </p>
          </div>
          {/* PHẦN NHẬP KẾT QUẢ + NGƯỠNG – ĐẸP NGANG 1 DÒNG */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg border border-gray-200 dark:border-white/[0.1]">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-end">

              {/* 1. Ô nhập kết quả */}
              <div className="text-center lg:col-span-3">
                <div className="flex items-center justify-center lg:justify-start gap-4">
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                    Kết quả:
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    value={ketQuaDuongHuyet}
                    onChange={(e) => setKetQuaDuongHuyet(e.target.value)}
                    className={`w-32 px-4 py-2 text-1xl font-bold text-center rounded-xl border-4 focus:outline-none focus:ring-4 transition-all shadow-inner ${ketQuaDuongHuyet === ""
                      ? "border-gray-300"
                      : Number(ketQuaDuongHuyet) < 3.89
                        ? "border-blue-500 bg-blue-50 text-blue-700 ring-blue-200"
                        : Number(ketQuaDuongHuyet) > 5.5
                          ? "border-red-500 bg-red-50 text-red-700 ring-red-200"
                          : "border-green-500 bg-green-50 text-green-700 ring-green-200"
                      }`}
                    placeholder="0.0"
                    autoFocus
                  />
                  <span className="text-2xl font-bold text-gray-700 dark:text-gray-300">
                    mmol/L
                  </span>
                </div>
              </div>

              {/* 2. Cận dưới + Cận trên + Giới hạn – CẢ 3 NẰM NGANG 1 DÒNG */}
              <div className="lg:col-span-3">
                <div className="grid grid-cols-3 gap-6 text-center">
                  {/* Cận bất thường dưới */}
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Cận bất thường dưới:</p>
                    <p className="text-3xl font-bold text-blue-600">3.89</p>
                  </div>

                  {/* Cận bất thường trên */}
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Cận bất thường trên:</p>
                    <p className="text-3xl font-bold text-red-600">5.5</p>
                  </div>

                  {/* Giới hạn tham chiếu */}
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Giới hạn tham chiếu:</p>
                    <p className="text-2xl font-bold text-green-600">3.89 - 5.5</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-end">
            <div className="md:col-span-1">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Kết quả:
              </label>
              <div className="flex items-center gap-3">
                <input
                  type="number"
                  step="0.1"
                  value={ketQuaDuongHuyet}
                  onChange={(e) => setKetQuaDuongHuyet(e.target.value)}
                  className={`w-full px-4 py-3 text-lg font-bold text-center rounded-lg border-2 focus:outline-none focus:ring-4 transition-all ${ketQuaDuongHuyet === ""
                    ? "border-gray-300"
                    : Number(ketQuaDuongHuyet) < 3.9
                      ? "border-blue-500 bg-blue-50 ring-blue-200"
                      : Number(ketQuaDuongHuyet) > 5.5
                        ? "border-red-500 bg-red-50 ring-red-200"
                        : "border-green-500 bg-green-50 ring-green-200"
                    }`}
                  placeholder="0.0"
                  autoFocus
                />
                <span className="text-lg font-medium text-gray-700">mmol/L</span>
              </div>
            </div>

            <div className="text-center text-sm">
              <p className="text-gray-600 dark:text-gray-400">Cận bất thường dưới:</p>
              <p className="text-2xl font-bold text-blue-600">3.89</p>
            </div>
            <div className="text-center text-sm">
              <p className="text-gray-600 dark:text-gray-400">Cận bất thường trên:</p>
              <p className="text-2xl font-bold text-red-600">5.5</p>
              <p className="text-xs text-gray-500 mt-1">Giới hạn tham chiếu: 3.89 - 5.5</p>
            </div>
          </div> */}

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
              onClick={() => setIsNhapKetQuaOpen(false)}
            >
              Đóng
            </Button>

            <Button
              size="sm"
              variant="outline"
              className="border-blue-600 text-blue-600 hover:bg-blue-50 font-bold"
              onClick={handleInKetQua}
            >
              In Kết quả
            </Button>
          </div>
        </div>
      </Modal>
    </>
  );
}
