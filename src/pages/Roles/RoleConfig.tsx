import PageMeta from "../../components/common/PageMeta";
import PageBreadcrumb from "../../components/common/PageBreadCrumb";
import ComponentCard from "../../components/common/ComponentCard";
import Input from "../../components/form/input/InputField";
import { useState } from 'react';
import TableRoleConfig from "../../components/tables/TableRoleConfig";

export default function RoleConfig() {
    const [searchTerm, setSearchTerm] = useState("");
    return (
        <>
            <PageMeta
                title="Vux Dashboard | TailAdmin - Vux Admin Dashboard Template"
                description="This is Vux Ecommerce Dashboard page for TailAdmin - Vux Tailwind CSS Admin Dashboard Template"
            />
            <PageBreadcrumb pageTitle="Hệ thống" />
            <div className="space-y-4">
                <ComponentCard className="mt-1"
                    title={
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 w-full">
                            {/* Tiêu đề bên trái */}
                            <h3 className="text-lg font-semibold text-gray-800 dark:text-white">
                                Cấu hình quyền
                            </h3>

                            {/* Search + Nút Thêm mới bên phải */}
                            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 w-full sm:w-auto">
                                {/* Thanh tìm kiếm */}
                                <div className="relative flex-1 min-w-[260px] sm:min-w-[300px] lg:min-w-[380px]">
                                    <Input
                                        type="text"
                                        placeholder="Tìm kiếm"
                                        value={searchTerm}
                                        onChange={(e) => setSearchTerm(e.target.value)}
                                        className="pl-10 pr-10 py-2 w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 dark:focus:ring-indigo-800 transition-all"
                                    />

                                    {/* Icon search */}
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <svg
                                            className="h-5 w-5 text-gray-400 dark:text-gray-500"
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={2}
                                                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                                            />
                                        </svg>
                                    </div>

                                    {/* Nút clear */}
                                    {searchTerm && (
                                        <button
                                            onClick={() => setSearchTerm("")}
                                            className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                                            aria-label="Xóa tìm kiếm"
                                        >
                                            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                            </svg>
                                        </button>
                                    )}
                                </div>
                            </div>
                        </div>
                    }
                //title={`Cấu hình tài khoản ` + ``}
                >
                    {/* <TableAccountConfig searchTerm={searchTerm} /> */}
                    <TableRoleConfig searchTerm={searchTerm}/>
                </ComponentCard>
            </div>
        </>
    );
}
