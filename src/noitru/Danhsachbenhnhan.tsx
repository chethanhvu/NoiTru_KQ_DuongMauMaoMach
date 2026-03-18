import PageBreadcrumb from "../components/common/PageBreadCrumb";
import ComponentCard from "../components/common/ComponentCard";
import PageMeta from "../components/common/PageMeta";
import { useState } from "react";
import { fetchPatientsFromApi } from "../services/patientApiNew";
import TableDSBN from "../components/tables/BasicTables/TableDSBN";
import PatientFilterNew from "./PatientFilterNew";

export default function Danhsachbenhnhan() {
  const [patients, setPatients] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  // Hàm này sẽ được gọi từ PatientFilter
  const handleFilter = async (
    medexalreceiveid?: string | number,
    dateFrom?: string,
    dateTo?: string
  ) => {
    setLoading(true);

    try {
      const data = await fetchPatientsFromApi(medexalreceiveid, dateFrom, dateTo);
      //console.log("data", data)
      setPatients(data);
    } catch (err) {
      console.error("Lỗi khi gọi API:", err);
      setPatients([]);
      alert("Không thể tải dữ liệu bệnh nhân");
    } finally {
      setLoading(false);
    }
  };
  // Load lần đầu (ví dụ: tháng hiện tại hoặc để trống)
  // useEffect(() => {
  //   handleFilter(undefined, undefined, undefined); // hoặc giá trị mặc định
  // }, []);

  return (
    <>
      <PageMeta
        title="Vux Dashboard | TailAdmin - Vux Admin Dashboard Template"
        description="This is Vux Ecommerce Dashboard page for TailAdmin - Vux Tailwind CSS Admin Dashboard Template"
      />
      <PageBreadcrumb pageTitle="Nội trú" />
      <div className="space-y-4">
        {/* BỘ LỌC */}
        <PatientFilterNew onFilter={handleFilter} />
        {/* <ComponentCard title={`Danh sách bệnh nhân nội trú (${patients.length})`}>
          <TableDSBN data={patients} />
        </ComponentCard> */}
        <ComponentCard className="mt-1" title={`Danh sách bệnh nhân nội trú (${patients.length})`}>
          {loading ? (
            <div className="text-center py-8">Đang tải dữ liệu...</div>
          ) : (
            <TableDSBN data={patients} />
          )}
        </ComponentCard>
      </div>
    </>
  );
}
