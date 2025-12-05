import PageBreadcrumb from "../components/common/PageBreadCrumb";
import ComponentCard from "../components/common/ComponentCard";
import PageMeta from "../components/common/PageMeta";
import TableDSBN from "../components/tables/BasicTables/TableDSBN";
//import BasicTableOne from "../components/tables/BasicTables/BasicTableOne";

import { useState } from "react";
//import { format } from "date-fns";
import PatientFilter from "../noitru/PatientFilter";

export default function Danhsachbenhnhan() {
  const [patients, setPatients] = useState<any[]>([]);
  return (
    <>
      <PageMeta
        title="Vux Dashboard | TailAdmin - Vux Admin Dashboard Template"
        description="This is Vux Ecommerce Dashboard page for TailAdmin - Vux Tailwind CSS Admin Dashboard Template"
      />
      <PageBreadcrumb pageTitle="Nội trú" />
      <div className="space-y-6">
        {/* BỘ LỌC SIÊU GỌN */}
        <PatientFilter onFilter={setPatients} />
        <ComponentCard title={`Danh sách bệnh nhân nội trú (${patients.length})`}>
          <TableDSBN data={patients} />
          {/* <BasicTableOne /> */}
        </ComponentCard>
      </div>
    </>
  );
}
