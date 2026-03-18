import { useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableRow,
} from "../../ui/table";
//import Badge from "../../ui/badge/Badge";
import Button from "../../ui/button/Button"

import { Modal } from "../../ui/modal/index";

import { fetchYLenhByIdLink, YLenhItem } from "../../../services/patientApi"; // ← thêm import
import DataDMMM from "../../../data/Data_DMMM_NoiTru.json";
import DataUser from "../../../data/Data_DanhMucUser.json";
import { formatDate } from "@fullcalendar/core/index.js";

interface TableDSBNProps {
  data: any[]; // dùng PatientItem[] nếu bạn import interface
}

export default function TableDSBN_Ver1({ data }: TableDSBNProps) {
  const [loadingIdLink, setLoadingIdLink] = useState<string | null>(null);
  const [ylenhResult, setYlenhResult] = useState<any[]>([]);
  const handleViewYLenhReal = async (idlink: string, fullname: string) => {
    if (!idlink) {
      alert("Không có idlink");
      return;
    }

    setLoadingIdLink(idlink);
    try {
      const result = await fetchYLenhByIdLink(idlink);

      setYlenhResult(result);

      if (result.length === 0) {
        alert(`Bệnh nhân: ${fullname}\nChưa có kết quả xét nghiệm / đường máu`);
      } else {
        console.log("Kết quả y lệnh / xét nghiệm:", result);
        alert(
          `Bệnh nhân: ${fullname}\nTìm thấy ${result.length} kết quả xét nghiệm / đường máu mao mạch`
        );
        // Có thể mở modal, drawer, hoặc bảng con ở đây
      }
    } catch (err) {
      alert("Lỗi khi lấy dữ liệu y lệnh");
    } finally {
      setLoadingIdLink(null);
    }
  };

  // Modal DANH SÁCH TẤT CẢ ĐƯỜNG MÁU MAO MẠCH
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalTitle, setModalTitle] = useState("");
  const [modalContent, setModalContent] = useState<any[]>([]);
  const [selectedPatient, setSelectedPatient] = useState<any>({
    fullname: "",
    hospcode: "",
    currentRoadMauItem: null // Bản ghi đường máu đang nhập KQ
  });
  const handleViewYLenh = (idlink: string, fullname: string, hospcode: string) => {
    if (!idlink) {
      alert("Không tìm thấy idlink");
      return;
    }

    setLoadingIdLink(idlink);

    // Lấy dữ liệu đường máu từ file mẫu
    let results = DataDMMM.Data?.filter((item: any) => item.idlink === idlink) || [];

    // === SẮP XẾP THEO THỜI GIAN TỪ CŨ ĐẾN MỚI ===
    results = results.sort((a: any, b: any) => {
      const timeA = new Date(a.recdate || "01/01/1970");
      const timeB = new Date(b.recdate || "01/01/1970");
      return timeA.getTime() - timeB.getTime(); // Tăng dần: cũ trước, mới sau
    });
    console.log("results", results);

    //Map userreceived → fullname (lọc trực tiếp trong bảng User)
    results = results.map((item: any) => {
      const userchidinh = item.userreceived?.trim();// Loại bỏ khoảng trắng thừa
      const userthuchien = item.ecodeinlis?.trim();
      const ketqua = item.result?.trim();

      console.log("userchidinh", userchidinh);
      console.log("userthuchien", userthuchien);
      console.log("ketqua", ketqua);

      // TRƯỜNG HỢP ĐẶC BIỆT: userreceived rỗng hoặc null/undefined
      if (!userchidinh || userchidinh === "") {
        return { ...item, displayNurseNameChiDinh: "" };
      }
      if (!userthuchien || userthuchien === "") {
        return { ...item, displayNurseNameThucHien: "" };
      }

      const userMatch = DataUser.Data?.find((user: any) =>
        user.username === userchidinh || user.code === userchidinh
      );
      console.log("userMatch", userMatch);

      const userMatchThucHien = DataUser.Data?.find((user: any) =>
        user.username === userthuchien || user.code === userthuchien
      );
      console.log("userMatchThucHien", userMatchThucHien);

      const displayNameChiDinh = userMatch?.fullname || userchidinh; // Nếu có fullname thì dùng, không thì giữ userchidinh
      const displayNameThucHien = userMatchThucHien?.fullname || userthuchien; // Nếu có fullname thì dùng, không thì giữ userchidinh
      // *** QUAN TRỌNG: Nếu chưa có kết quả → không hiển thị giờ in (dateprint) ***
      const displayDatePrint = ketqua ? formatTime(item.dateprint) : "";

      return {
        ...item,
        displayNurseNameChiDinh: displayNameChiDinh, // Tên hiển thị trên giao diện
        displayNurseNameThucHien: displayNameThucHien, // Tên hiển thị trên giao diện
        displayDateTimeThucHien: displayDatePrint // Tên hiển thị trên giao diện
      };
    });

    console.log("results sau khi map fullname:", results);

    // Mở modal
    setModalTitle(`Y LỆNH - ĐƯỜNG MÁU: ${fullname} (${hospcode})`);
    setSelectedPatient({ fullname, hospcode });
    setModalContent(results);
    setIsModalOpen(true);

    // Reset loading
    setTimeout(() => setLoadingIdLink(null), 300);
  };
  // const closeModal = () => {
  //   setModalOpen(false);
  //   setSelectedPatient(null);
  //   setYlenhData([]);
  // };

  // Modal NHẬP KQ
  const [isModalOpenKQ, setIsModalOpenKQ] = useState(false);
  const handleCloseKQ = () => { setIsModalOpenKQ(false); setIsModalOpen(true); handleViewYLenh };
  const handleShowKQ = () => { setIsModalOpenKQ(true); }
  const handleViewKQ = (item: any) => {
    if (!item) {
      alert("Không tìm thấy thông tin chỉ định");
      return;
    }

    // Lưu toàn bộ item (bản ghi đường máu) vào state
    setSelectedPatient(prev => ({
      ...prev,
      currentRoadMauItem: item
    }));

    console.log("Bản ghi đang nhập KQ:", item);
    console.log("Result hiện tại:", item.result);
    console.log("ServiceOrderIdLine:", item.serviceorderidline);

    //console.log("selectedPatient.currentRoadMauItem.result", selectedPatient.currentRoadMauItem.result);

    //setIsModalOpen(false);      // Đóng modal danh sách
    //setIsModalOpenKQ(true);     // Mở modal nhập KQ

    // Mở modal
    //setSelectedPatient({ fullname, hospcode });
    //setModalContentKQ(results);
    handleShowKQ();
    // Reset loading
    setTimeout(() => setLoadingIdLink(null), 300);
  };

  // const handleSaveKQ = () => {

  // }

  // FORMAT THỜI GIAN
  const formatTime = (iso?: string) => {
    if (!iso) return "--:--";
    return new Date(iso).toLocaleTimeString("vi-VN", {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  //FORMAT THỜI GIAN VÀ LÀM TRÒN GIỜ
  // const formatTimeRounded = (iso?: string): string => {
  //   if (!iso) return "--:--";

  //   const date = new Date(iso);

  //   // Kiểm tra ngày hợp lệ
  //   if (isNaN(date.getTime())) return "--:--";

  //   // Lấy giây để quyết định làm tròn
  //   const seconds = date.getSeconds();

  //   // Nếu giây >= 30 → tăng 1 phút (làm tròn lên)
  //   if (seconds >= 30) {
  //     date.setMinutes(date.getMinutes() + 1);
  //   }

  //   // Format giờ:phút theo kiểu Việt Nam (24h)
  //   return date.toLocaleTimeString("vi-VN", {
  //     hour: "2-digit",
  //     minute: "2-digit",
  //   });
  // };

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

  if (data.length === 0) {
    return <div className="text-center py-10 text-gray-500">Không có dữ liệu</div>;
  }

  return (
    <>
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white dark:border-white/[0.05] dark:bg-white/[0.03]">
        <div className="max-h-96 overflow-y-auto">
          <Table>
            <HeaderTable />
            {/* <TableHeader className="border-b border-gray-100 dark:border-white/[0.05]">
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
            </TableHeader> */}
            {/* <TableCell className="px-4 py-3 text-gray-500 text-start text-theme-xs dark:text-gray-400">{formatDate(p.daybr, p.monthbr, p.yearbr)}</TableCell> */}
            <TableBody className="divide-y divide-gray-100 dark:divide-white/[0.05]">
              {data.map((p) => (
                <TableRow key={p.idlink || p.patid}>
                  <TableCell className="px-4 py-3 text-gray-500 text-start text-theme-xs dark:text-gray-400">{p.hospcode}</TableCell>
                  <TableCell className="px-4 py-3 text-gray-500 text-start text-theme-xs dark:text-gray-400">{p.fullname}</TableCell>
                  <TableCell className="px-4 py-3 text-gray-500 text-start text-theme-xs dark:text-gray-400">{p.daybr}/{p.monthbr}/{p.yearbr}</TableCell>

                  <TableCell className="px-4 py-3 text-gray-500 text-start text-theme-xs dark:text-gray-400">{p.recordcode}</TableCell>
                  <TableCell className="px-4 py-3 text-gray-500 text-start text-theme-xs dark:text-gray-400">{p.roomname || "-"}</TableCell>
                  <TableCell className="px-4 py-3 text-gray-500 text-start text-theme-xs dark:text-gray-400">{p.bebname || "-"}</TableCell>
                  <TableCell className="px-1 py-3">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleViewYLenh(p.idlink, p.fullname, p.hospcode)}
                    //isLoading={loadingIdLink === p.idlink}
                    //disabled={loadingIdLink === p.idlink}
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
        <div className="p-6 bg-white">
          {/* Thông tin bệnh nhân */}
          <div className="mb-6 text-center border-b-2 border-gray-300 pb-4">
            <h2 className="text-2xl font-bold text-blue-800">
              PHIẾU THEO DÕI ĐƯỜNG HUYẾT MAO MẠCH
            </h2>
            <p className="mt-2 text-lg">
              Họ và tên: <span className="font-bold text-blue-900">{selectedPatient?.fullname}</span> |
              Mã BN: <span className="font-mono font-bold">{selectedPatient?.hospcode}</span>
            </p>
          </div>
          {/* Bảng theo dõi */}
          <table className="w-full border-collapse border-2 border-black text-center">
            <thead>
              <tr className="bg-gray-100">
                <th className="border border-black px-2 py-3 font-bold" rowSpan={2}>STT</th>
                <th className="border border-black px-4 py-3 font-bold" rowSpan={2}>Giờ chỉ định</th>
                <th className="border border-black px-4 py-3 font-bold" rowSpan={2}>Ngày/tháng/năm chỉ định</th>
                <th className="border border-black px-6 py-3 font-bold" rowSpan={2}>Họ và tên BS chỉ định</th>
                <th className="border border-black px-6 py-3 font-bold" rowSpan={2}>Họ và tên ĐD thực hiện</th>
                <th className="border border-black px-4 py-3 font-bold" rowSpan={2}>Giờ thực hiện</th>
                <th className="border border-black px-6 py-3 font-bold text-red-600" colSpan={1}>KẾT QUẢ<br />(mmol/l)</th>
                <th className="border border-black px-8 py-3 font-bold" rowSpan={1}>Nhập kết quả đường huyết</th>
                {/* <th className="border border-black px-8 py-3 font-bold" colSpan={2}>Nhập kết quả đường huyết</th> */}
              </tr>
              {/* <tr className="bg-gray-100">
                <th className="border border-black py-2 font-bold text-red-600"></th>
                <th className="border border-black px-4 py-2 font-bold">Bác sĩ</th>
                <th className="border border-black px-4 py-2 font-bold">Đ. dưỡng</th>
              </tr> */}
            </thead>
            <tbody>
              {modalContent.length === 0 ? (
                <></>
                // <tr>
                //   <td colSpan={9} className="py-8 text-gray-500 text-lg">
                //     Chưa có kết quả đường máu mao mạch
                //   </td>
                // </tr>
              ) : (
                modalContent.map((item: any, index: number) => (
                  <tr key={index} className={item.isabnormal ? "bg-red-50" : "bg-white"}>
                    <td className="border border-black py-3 font-medium" > {index + 1}</td>
                    <td className="border border-black py-3">{formatTime(item.recdate)}</td>
                    <td className="border border-black py-3">{formatDateVN(item.recdate)}</td>
                    <td className="border border-black py-3"> {item.displayNurseNameChiDinh}</td>
                    <td className="border border-black py-3 font-medium">{item.displayNurseNameThucHien}</td>
                    <td className="border border-black py-3 font-medium">
                      {item.displayDateTimeThucHien || ""}
                    </td>
                    <td className={`border border-black py-3 text-2xl font-bold ${item.isabnormal ? "text-red-600" : "text-green-700"}`}>
                      {item.result || ""}
                    </td>
                    <td className="border border-black py-3">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleViewKQ(item)}
                      >
                        Nhập KQ
                      </Button>
                    </td>
                    {/* <td className="border border-black py-3"></td> */}
                  </tr>
                ))
              )}
              {/* Dòng trống để đẹp như phiếu */}
              {[...Array(10 - modalContent.length)].map((_, i) => (
                <tr key={`empty-${i}`}>
                  <td className="border border-black py-3">{modalContent.length + i + 1}</td>
                  <td className="border border-black py-3"></td>
                  <td className="border border-black py-3"></td>
                  <td className="border border-black py-3"></td>
                  <td className="border border-black py-3"></td>
                  <td className="border border-black py-3"></td>
                  <td className="border border-black py-3"></td>
                  <td className="border border-black py-3"></td>
                  <td className="border border-black py-3"></td>
                </tr>
              ))}
            </tbody>
          </table>
          {/* Chữ ký cuối phiếu */}
          {/* <div className="mt-8 flex justify-between text-center">
            <div>
              <p className="font-bold">NGƯỜI LẬP BẢNG</p>
              <p className="mt-10 text-sm italic">(Ký, ghi rõ họ tên)</p>
            </div>
            <div>
              <p className="font-bold">Ngày ... tháng ... năm ...</p>
              <p className="mt-2 font-bold">TRƯỞNG KHOA</p>
              <p className="mt-10 text-sm italic">(Ký, ghi rõ họ tên)</p>
            </div>
          </div> */}
        </div >
        {/* <div className="p-6 max-h-96 overflow-y-auto">
          {modalContent.length === 0 ? (
            <div className="text-center py-12 text-amber-600 text-lg font-medium">
              Chưa có kết quả đường máu mao mạch
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {modalContent.map((item: any, idx: number) => (
                <div
                  key={idx}
                  className={`p-6 rounded-xl text-center border-2 shadow-lg ${item.isabnormal
                    ? "bg-red-50 border-red-400"
                    : "bg-emerald-50 border-emerald-400"
                    }`}
                >
                  <div className="text-5xl font-bold text-gray-800 mb-3">
                    {item.result || "?"}
                    <span className="text-xl font-normal ml-2 text-gray-600">
                      {item.unitname || "mmol/L"}
                    </span>
                  </div>
                  <div className="text-sm text-gray-600 mb-2">
                    Giờ đo:{" "}
                    <span className="font-bold text-lg">
                      {formatTime(item.timegetsample || item.recdate)}
                    </span>
                  </div>
                  <div className="text-xs text-gray-500">
                    Ngưỡng: {item.refrange || "3.9 - 6.1 mmol/L"}
                  </div>
                  {item.isabnormal && (
                    <div className="mt-4 px-4 py-2 bg-red-600 text-white font-bold rounded-full inline-block">
                      BẤT THƯỜNG
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div> */}
      </Modal>
      {/* <Modal
        isOpen={isModalOpenKQ}
        onClose={handleCloseKQ}
        className="max-w-6xl w-full max-h-[95vh] p-0" // p-0 để tự do thiết kế bên trong
        closeOnOverlayClick={false}
        showCloseButton={true}
      >
        <div className="flex flex-col h-full bg-white dark:bg-gray-900 rounded-3xl overflow-hidden">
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
            </div>
          </div>
          <div className="mb-6 p-6 bg-gradient-to-r from-amber-50 to-orange-50 dark:from-amber-900/30 dark:to-orange-900/30 rounded-2xl border border-amber-200 dark:border-amber-800">
            <h3 className="text-lg font-bold text-amber-900 dark:text-amber-200 mb-4 flex items-center gap-2">
              Đường huyết gần nhất (XN.SH.0146)
            </h3>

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
      </Modal> */}
      {/* ================== MODAL NHẬP KẾT QUẢ ĐƯỜNG MÁU MAO MẠCH ================== */}
      <Modal
        isOpen={isModalOpenKQ}
        onClose={handleCloseKQ}// Quay lại modal danh sách
        className="max-w-3xl w-full max-h-[95vh] p-0" // p-0 để tự do thiết kế bên trong
        //className="max-w-2xl p-0 overflow-hidden"
        closeOnOverlayClick={false}
        showCloseButton={true}
      >
        <div className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white p-6 text-center">
          <h2 className="text-l font-bold">
            KẾT QUẢ XÉT NGHIỆM ĐƯỜNG MÁU MAO MẠCH TẠI GIƯỜNG
          </h2>
        </div>
        {/* Thông tin bản ghi đang nhập */}
        {/* {selectedPatient?.currentRoadMauItem && (
          <div className="mb-8 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl p-6 border border-blue-300">
            <h3 className="font-bold text-blue-900 mb-4 text-center">THÔNG TIN CHỈ ĐỊNH</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6 text-center">
              <div>
                <p className="text-sm text-gray-600">Ngày giờ chỉ định</p>
                <p className="font-bold text-lg">{formatTime(selectedPatient.currentRoadMauItem.recdate)} {formatDate(selectedPatient.currentRoadMauItem.recdate)}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Bác sỹ chỉ định</p>
                <p className="font-bold text-lg">{selectedPatient.currentRoadMauItem.displayNurseNameChiDinh}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Kết quả hiện tại</p>
                <p className={`font-bold text-4xl ${selectedPatient.currentRoadMauItem.result
                  ? "text-green-700"
                  : "text-gray-400"}`}>
                  {selectedPatient.currentRoadMauItem.result || ""}
                </p>
              </div>
            </div>
          </div>
        )} */}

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
                <div className="flex items-center justify-center lg:justify-start gap-4">
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-0">
                    Kết quả:
                  </label>
                  <div>{selectedPatient?.currentRoadMauItem?.result}</div>
                  <input
                    defaultValue={selectedPatient?.currentRoadMauItem?.result || ""}
                    type="text"
                    step="0.1"
                    className="w-32 px-4 py-2 text-1xl font-bold text-center rounded-xl border-4 focus:outline-none "
                  //value={selectedPatient.currentItem.result}
                  // onChange={(e) => setKetQuaDuongHuyet(e.target.value)}
                  // className={`w-32 px-4 py-2 text-1xl font-bold text-center rounded-xl border-4 focus:outline-none focus:ring-4 transition-all shadow-inner ${selectedPatient?.currentRoadMauItem?.result === ""
                  //   ? "border-gray-300"
                  //   : Number(selectedPatient?.currentRoadMauItem?.result) < 3.89
                  //     ? "border-blue-500 bg-blue-50 text-blue-700 ring-blue-200"
                  //     : Number(selectedPatient?.currentRoadMauItem?.result) > 5.5
                  //       ? "border-red-500 bg-red-50 text-red-700 ring-red-200"
                  //       : "border-green-500 bg-green-50 text-green-700 ring-green-200"
                  //   }`}
                  //placeholder="0,0"
                  //autoFocus
                  />
                  <span className="text-xl font-bold text-gray-700 dark:text-gray-300">
                    mmol/L
                  </span>
                </div>
              </div>
              {/* 2. Cận dưới + Cận trên + Giới hạn – CẢ 3 NẰM NGANG 1 DÒNG */}
              <div className="lg:col-span-3">
                <div className="grid grid-cols-3 gap-6 text-center">
                  {/* Cận bất thường dưới */}
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-0">Cận bất thường dưới:</p>
                    <p className="text-2xl font-bold text-blue-600">3.89</p>
                  </div>

                  {/* Cận bất thường trên */}
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-0">Cận bất thường trên:</p>
                    <p className="text-2xl font-bold text-red-600">5.5</p>
                  </div>

                  {/* Giới hạn tham chiếu */}
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-0">Giới hạn tham chiếu:</p>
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
            //onClick={handleLuuKetQua}
            >
              Lưu Kết quả
            </Button>

            <Button
              size="sm"
              variant="outline"
              className="border-red-600 text-red-600 hover:bg-red-50 font-bold"
            //onClick={() => setIsNhapKetQuaOpen(false)}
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
  )
}