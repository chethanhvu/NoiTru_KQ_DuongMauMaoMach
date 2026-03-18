import {
    Table,
    TableBody,
    TableCell,
    TableHeader,
    TableRow,
} from "../ui/table";
import { useEffect, useState, useRef, useMemo } from "react";
import Alert from "../ui/alert/Alert";
import { Modal } from "../ui/modal";
import Button from "../ui/button/Button";
import Input from "../form/input/InputField";
import Label from "../form/Label";
import ComponentCard from "../common/ComponentCard";
import { fetchAddRolesVux, fetchEditRolesVux, fetchFindRolesVuxItemById, fetchRolesVux, RolesVuxItem } from "../../services/roleApi";
import { FindUsersVuxItem } from "../../services/patientApiNew";

interface TableRoleConfigProps {
    searchTerm?: string;  // optional để tương thích nếu không truyền
}

export default function TableRoleConfig({ searchTerm = '' }: TableRoleConfigProps) {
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

    const [currentUserLocal, setCurrentUserLocal] = useState<FindUsersVuxItem | null>(null);
    useEffect(() => {
        var userItem = localStorage.getItem('currentUserLocal');
        //console.log("userItem", userItem);
        if (userItem) {
            setCurrentUserLocal(JSON.parse(userItem) as FindUsersVuxItem);
        }
    }, []);
    const [roles, setRoles] = useState<any[]>([]);
    useEffect(() => {
        const handleViewRole = async () => {
            const resRole = await fetchRolesVux();
            if (!resRole) {
                showToast("warning", "Thông báo", "Không có dữ liệu!");
                return;
            }
            if (!resRole[0]) {
                showToast("warning", "Thông báo", "Không có dữ liệu quyền!");
                return;
            }
            //console.log("resRole", resRole);
            setRoles(resRole);
        };

        handleViewRole();
    }, []);

    // Thêm state mới để phân biệt chế độ:
    const [isAddMode, setIsAddMode] = useState(false); // true: thêm mới, false: chỉnh sửa
    // Thêm hàm mở modal cho "Thêm mới"
    const handleOpenAddModal = () => {
        setEditingRole(null); // reset dữ liệu
        setIsAddMode(true);   // chế độ thêm mới
        handleShow();         // mở modal
    };

    // Trong component TableAccountConfig
    const [selectedIds, setSelectedIds] = useState<number[]>([]);
    const isAllSelected = roles.length > 0 && selectedIds.length === roles.length;
    const isSomeSelected = selectedIds.length > 0 && selectedIds.length < roles.length;
    const handleSelectAll = () => {
        if (isAllSelected) {
            setSelectedIds([]);
        } else {
            setSelectedIds(roles.map(acc => acc.id));
        }
    };
    const headerCheckboxRef = useRef<HTMLInputElement>(null);
    useEffect(() => {
        if (headerCheckboxRef.current) {
            // Logic của bạn: isSomeSelected = true khi chọn 1 phần (không phải all, không phải none)
            headerCheckboxRef.current.indeterminate = isSomeSelected;
        }
    }, [isSomeSelected]);   // hoặc dependency là mảng accounts/selectedIds

    // Thêm hàm mở modal
    const [isModalOpen, setIsModalOpen] = useState(false);
    const handleClose = () => {
        setIsModalOpen(false);
        setEditingRole(null);      // clear dữ liệu form
        setIsAddMode(false);       // reset chế độ thêm/sửa
    };
    const handleShow = () => { setIsModalOpen(true); }

    // Thêm vào đầu component TableAccountConfig
    const [editingRole, setEditingRole] = useState<Partial<RolesVuxItem> | null>(null);

    // Thêm phần lọc dữ liệu dựa trên searchTerm
    const filteredRoles = useMemo(() => {
        if (!searchTerm.trim()) {
            return roles; // không search → trả toàn bộ
        }

        const lowerSearch = searchTerm.toLowerCase().trim();

        return roles.filter((acc: any) => {
            // Tìm theo các trường chính (có thể thêm/bớt tùy ý)
            return (
                (acc.role_code || "").toLowerCase().includes(lowerSearch) ||
                (acc.role_name || "").toLowerCase().includes(lowerSearch)
            );
        });
    }, [roles, searchTerm]);  // dependencies quan trọng
    // Hàm xử lý thay đổi TEXT INPUT tài khoản
    const handleTextChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;

        setEditingRole(prev => {
            // Nếu đang thêm mới (prev null) → tạo object mới
            if (!prev) {
                return { [name]: value }
            }
            // Nếu đang chỉnh sửa → update field
            return { ...prev, [name]: value };
        });
    };
    // Hàm xử lý CHECKBOX tài khoản
    const handleViewEditUser = async (selectedIds: number[]) => {
        if (selectedIds.length === 0) {
            showToast("warning", "Thông báo", "Vui lòng chọn ít nhất 1 quyền!");
            return;
        }

        if (selectedIds.length > 1) {
            showToast("warning", "Thông báo", "Hiện chỉ hỗ trợ chỉnh sửa từng quyền một!");
            return;
        }

        const userId = selectedIds[0]; // chỉ lấy id đầu tiên
        console.log("userId", userId);

        try {
            const result = await fetchFindRolesVuxItemById(userId); // giả sử API nhận number hoặc string id
            console.log("result", result);

            // Fix ở đây: kiểm tra và lấy phần tử đầu nếu là mảng
            const userData = Array.isArray(result) ? result[0] : result;
            console.log("userData", userData);

            if (!result) {
                showToast("error", "Lỗi", "Không tìm thấy thông tin quyền!");
                return;
            }
            setEditingRole(userData); // lưu dữ liệu vào state
            handleShow();   // mở modal
        } catch (err) {
            console.error(err);
            showToast("error", "Lỗi", "Không thể tải thông tin quyền!");
        }
    };
    // Hàm xử lý THÊM MỚI tài khoản
    const handleAddNewRole = async () => {
        console.log("Bắt đầu thêm mới - dữ liệu hiện tại:", editingRole);
        // Dữ liệu từ form (lấy từ editingUser)
        const dataToSend = {
            id: 0,
            role_code: editingRole?.role_code?.trim() || "",
            role_name: editingRole?.role_name?.trim() || "",
        };

        // Validation cơ bản
        if (!dataToSend.role_code || !dataToSend.role_name) {
            alert("Vui lòng điền đầy đủ thông tin bắt buộc (mã quyền, tên quyền) !")
            //showToast("warning", "Thông báo", "Vui lòng điền đầy đủ thông tin bắt buộc (họ tên, tên tài khoản, mật khẩu, quyền)!");
            return;
        }

        try {
            console.log("Bắt đầu thêm mới - dataToSend:", dataToSend);
            const success = await fetchAddRolesVux(dataToSend);
            console.log("success", success)
            showToast("success", "Thành công", "Đã thêm quyền mới!");

            // Refresh danh sách
            const freshData = await fetchRolesVux();
            setRoles(freshData || []);

            // Reset và đóng modal
            setIsModalOpen(false);
            setEditingRole(null);
            setIsAddMode(false);
        } catch (err) {
            console.error("Lỗi thêm mới:", err);
            showToast("error", "Lỗi", "Thêm thất bại!");
        }
    };
    // Hàm xử lý CẬP NHẬT (Lưu thay đổi)
    const handleUpdateRole = async () => {
        if (!editingRole?.id) {
            alert("Không tìm thấy ID tài khoản để cập nhật!");
            //showToast("error", "Lỗi", "Không tìm thấy ID tài khoản để cập nhật!");
            return;
        }

        const dataToSend = {
            id: editingRole?.id,
            role_code: editingRole.role_code?.trim() || "",
            role_name: editingRole.role_name?.trim() || "",
        };

        try {
            await fetchEditRolesVux(dataToSend);
            //console.log("success", success)
            showToast("success", "Thành công", "Đã cập nhật quyền!");

            // Refresh danh sách
            const freshData = await fetchRolesVux();
            setRoles(freshData || []);

            // Đóng modal + reset (đảm bảo luôn chạy khi success)
            setIsModalOpen(false);
            setEditingRole(null);
        } catch (err) {
            console.error("Lỗi cập nhật:", err);
            showToast("error", "Lỗi", "Cập nhật thất bại!");
        }
    };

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
            <div className="flex items-center justify-between mb-4 px-2">
                {selectedIds.length == 0 && (
                    <button
                        onClick={handleOpenAddModal}
                        className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 text-sm font-medium"
                    >
                        Thêm mới
                    </button>
                )}

                {selectedIds.length > 0 && (
                    <div className="flex gap-3">
                        <button
                            onClick={() => { handleViewEditUser(selectedIds) }}
                            className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 text-sm font-medium"
                            disabled={selectedIds.length === 0}
                        >
                            Chỉnh sửa
                        </button>

                        <button
                            onClick={() => setSelectedIds([])}
                            className="px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-md hover:bg-gray-300 text-sm font-medium"
                        >
                            Bỏ chọn
                        </button>
                        {currentUserLocal?.role === 1 && (
                            <button
                                className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 text-sm"
                            >
                                Xóa
                            </button>
                        )}

                    </div>
                )}

                {selectedIds.length > 0 && (
                    <span className="text-sm text-gray-600 dark:text-gray-400">
                        Đã chọn {selectedIds.length}
                    </span>
                )}
            </div>
            <div className="overflow-hidden rounded-xl border border-gray-200 bg-white dark:border-white/[0.05] dark:bg-white/[0.03]">
                <div className="max-w-full overflow-x-auto">
                    <div className="max-h-[60vh] overflow-y-auto">
                        <Table>
                            {/* Table Header */}
                            <TableHeader className="border-b border-gray-100 dark:border-white/[0.05]">
                                <TableRow>
                                    <TableCell
                                        isHeader
                                        className="px-5 py-3 text-center w-12"
                                    >
                                        <input
                                            type="checkbox"
                                            checked={isAllSelected}
                                            ref={headerCheckboxRef}  // hiển thị dấu gạch ngang khi chọn 1 phần
                                            onChange={handleSelectAll}
                                            className="
                                            h-4 w-4 rounded border-gray-300
                                            text-indigo-600 focus:ring-indigo-500
                                            dark:border-gray-600 dark:bg-gray-700
                                        "
                                        />
                                    </TableCell>
                                    <TableCell
                                        isHeader
                                        className="px-5 py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400"
                                    >
                                        STT
                                    </TableCell>
                                    <TableCell
                                        isHeader
                                        className="px-5 py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400"
                                    >
                                        ROLE_CODE
                                    </TableCell>
                                    <TableCell
                                        isHeader
                                        className="px-5 py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400"
                                    >
                                        ROLE_NAME
                                    </TableCell>
                                </TableRow>
                            </TableHeader>

                            {/* Table Body */}
                            <TableBody className="divide-y divide-gray-100 dark:divide-white/[0.05]">
                                {
                                    filteredRoles.length === 0 ? (
                                        <TableRow>
                                            <td colSpan={6} className="text-center py-8 text-gray-500 dark:text-gray-400">
                                                {searchTerm.trim()
                                                    ? "Không tìm thấy quyền phù hợp với từ khóa"
                                                    : ""}
                                            </td>
                                        </TableRow>
                                    ) : (
                                        filteredRoles.map((acc, index) => {
                                            const isSelected = selectedIds.includes(acc.id);
                                            // Key an toàn: dùng acc.id nếu có, fallback index + một giá trị unique khác
                                            const safeKey = acc.id
                                                ? String(acc.id)
                                                : `acc-${index}-${acc.role_name || 'unknown'}`; // tránh trùng index

                                            return (
                                                <TableRow
                                                    key={safeKey}
                                                    className={isSelected ? "bg-indigo-50/50 dark:bg-indigo-950/30" : ""} // highlight dòng được chọn
                                                >
                                                    <TableCell className="px-5 py-3 text-center w-12">
                                                        <input
                                                            type="checkbox"
                                                            checked={isSelected}
                                                            onChange={() => {
                                                                setSelectedIds(prev =>
                                                                    prev.includes(acc.id)
                                                                        ? prev.filter(id => id !== acc.id)
                                                                        : [...prev, acc.id]
                                                                );
                                                            }}
                                                            className="
                                                    h-4 w-4 rounded border-gray-300
                                                    text-indigo-600 focus:ring-indigo-500
                                                    dark:border-gray-600 dark:bg-gray-700
                                                "
                                                        />
                                                    </TableCell>

                                                    <TableCell className="px-4 py-3 ... whitespace-normal break-words">{index + 1}</TableCell>
                                                    <TableCell className="px-4 py-3 ... whitespace-normal break-words">{acc.role_code}</TableCell>
                                                    <TableCell className="px-4 py-3 ...">{acc.role_name}</TableCell>
                                                </TableRow>
                                            );
                                        })
                                    )
                                }
                            </TableBody>
                        </Table>
                    </div>
                </div>
            </div>
            <Modal
                isOpen={isModalOpen}
                onClose={handleClose}// Quay lại modal danh sách
                className="max-w-3xl w-full max-h-[95vh] p-0" // p-0 để tự do thiết kế bên trong
                //className="max-w-2xl p-0 overflow-hidden"
                closeOnOverlayClick={false}
                showCloseButton={true}
            >
                <div className="p-8 bg-gray-50 dark:bg-gray-900">
                    <ComponentCard title={isAddMode ? "THÊM QUYỀN MỚI" : "CHỈNH SỬA CHI TIẾT"}>
                        <div className="space-y-3">
                            <div>
                                <Label htmlFor="role_code">MÃ QUYỀN</Label>
                                <Input type="text" id="role_code"
                                    name="role_code"
                                    value={editingRole?.role_code}
                                    onChange={handleTextChange}
                                    placeholder={isAddMode ? "Nhập mã quyền" : undefined}
                                />
                            </div>
                            <div>
                                <Label htmlFor="role_name">TÊN QUYỀN</Label>
                                <Input type="text" id="role_name"
                                    name="role_name"
                                    value={editingRole?.role_name}
                                    onChange={handleTextChange}
                                    placeholder={isAddMode ? "Nhập tên quyền" : undefined}
                                />
                            </div>
                        </div>
                    </ComponentCard>
                    <div className="mt-5 flex justify-center gap-2">
                        {isAddMode ? (
                            <Button
                                size="sm"
                                variant="primary"
                                className="bg-cyan-600 hover:bg-cyan-700 text-white font-bold px-5"
                                onClick={handleAddNewRole}  // gọi hàm riêng cho thêm mới
                                disabled={false} // sau này có thể disable khi loading
                            >
                                Thêm mới
                            </Button>
                        ) : (
                            <Button
                                size="sm"
                                variant="primary"
                                className="bg-cyan-600 hover:bg-cyan-700 text-white font-bold px-5"
                                onClick={handleUpdateRole}  // gọi hàm riêng cho cập nhật
                            >
                                Lưu thay đổi
                            </Button>
                        )}

                        <Button
                            size="sm"
                            variant="outline"
                            className="border-red-600 text-red-600 hover:bg-red-50 font-bold"
                            onClick={handleClose}
                        >
                            Hủy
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
            </Modal >
        </>
    );
}