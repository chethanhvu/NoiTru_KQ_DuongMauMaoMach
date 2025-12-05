import PageBreadcrumb from "../components/common/PageBreadCrumb";
import ComponentCard from "../components/common/ComponentCard";
import PageMeta from "../components/common/PageMeta";
import TableQuocGia from "../components/tables/BasicTables/TableQuocGia";
//import BasicTableOne from "../components/tables/BasicTables/BasicTableOne";

export default function Quocgia() {
  return (
    <>
      <PageMeta
        // title="React.js Basic Tables Dashboard | TailAdmin - Next.js Admin Dashboard Template"
        // description="This is React.js Basic Tables Dashboard page for TailAdmin - React.js Tailwind CSS Admin Dashboard Template"
        title="Vux Dashboard | TailAdmin - Vux Admin Dashboard Template"
        description="This is Vux Ecommerce Dashboard page for TailAdmin - Vux Tailwind CSS Admin Dashboard Template"
      />
      <PageBreadcrumb pageTitle="Hành chính" />
      <div className="space-y-6">
        <ComponentCard title="Danh sách quốc gia">
            <TableQuocGia/>
          {/* <BasicTableOne /> */}
        </ComponentCard>
      </div>
    </>
  );
}
