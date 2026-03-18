import {
    Table,
    TableBody,
    TableCell,
    TableHeader,
    TableRow,
} from "../ui/table";

import Badge from "../ui/badge/Badge";
import { useEffect, useState, useRef, useMemo } from "react";
import { fetchAddUsersVux, fetchEditUsersVux, fetchFindUsersVuxItemById, fetchRolesVux, fetchUsersVux, FindUsersVuxItem } from "../../services/patientApiNew";
import Alert from "../ui/alert/Alert";
import { Modal } from "../ui/modal";
import Button from "../ui/button/Button";
import Input from "../form/input/InputField";
import Label from "../form/Label";
import ComponentCard from "../common/ComponentCard";
import Select from "../form/Select";
import { EyeCloseIcon, EyeIcon } from "../../icons";

interface TableAccountConfigProps {
    searchTerm?: string;  // optional để tương thích nếu không truyền
}

export default function TableAccountConfig({ searchTerm = '' }: TableAccountConfigProps) {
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

    interface Role {
        id: number;
        role_code: string;
        role_name: string;
    }
    const [roles, setRoles] = useState<Role[]>([]);
    // Tạo options role
    const roleOptions = roles?.map(role => ({
        value: String(role.id),          // dùng CODE để gửi API (hoặc role.id nếu API dùng id)
        label: role.role_name,          // hiển thị tên đẹp cho người dùng
    }));

    // Tạo options status
    const statusOptions = [
        { value: "0", label: "Ngưng hoạt động" },
        { value: "1", label: "Đang hoạt động" },
    ];

    const [currentUserLocal, setCurrentUserLocal] = useState<FindUsersVuxItem | null>(null);
    useEffect(() => {
        var userItem = localStorage.getItem('currentUserLocal');
        //console.log("userItem", userItem);
        if (userItem) {
            setCurrentUserLocal(JSON.parse(userItem) as FindUsersVuxItem);
        }
    }, []);
    const [accounts, setAccounts] = useState<any[]>([]);
    useEffect(() => {
        const handleViewAccount = async () => {
            const results = await fetchUsersVux();

            if (!results) {
                showToast("warning", "Thông báo", "Không có dữ liệu!");
                return;
            }
            if (!results[0]) {
                showToast("warning", "Thông báo", "Không có dữ liệu tài khoản!");
                return;
            }
            //console.log("results", results);
            setAccounts(results);
        };

        handleViewAccount();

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
        setEditingUser(null); // reset dữ liệu
        setIsAddMode(true);   // chế độ thêm mới
        handleShow();         // mở modal
    };

    // Trong component TableAccountConfig
    const [selectedIds, setSelectedIds] = useState<number[]>([]);
    const isAllSelected = accounts.length > 0 && selectedIds.length === accounts.length;
    const isSomeSelected = selectedIds.length > 0 && selectedIds.length < accounts.length;
    const handleSelectAll = () => {
        if (isAllSelected) {
            setSelectedIds([]);
        } else {
            setSelectedIds(accounts.map(acc => acc.id));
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
        setEditingUser(null);      // clear dữ liệu form
        setIsAddMode(false);       // reset chế độ thêm/sửa
    };
    const handleShow = () => { setIsModalOpen(true); }
    const [showPassword, setShowPassword] = useState(false);

    // Thêm vào đầu component TableAccountConfig
    const [editingUser, setEditingUser] = useState<Partial<FindUsersVuxItem> | null>(null);

    // Thêm phần lọc dữ liệu dựa trên searchTerm
    const filteredAccounts = useMemo(() => {
        if (!searchTerm.trim()) {
            return accounts; // không search → trả toàn bộ
        }

        const lowerSearch = searchTerm.toLowerCase().trim();

        return accounts.filter((acc: any) => {
            // Tìm theo các trường chính (có thể thêm/bớt tùy ý)
            return (
                (acc.fullname || "").toLowerCase().includes(lowerSearch) ||
                (acc.username || "").toLowerCase().includes(lowerSearch) ||
                (acc.mail || "").toLowerCase().includes(lowerSearch) ||
                String(acc.role || "").toLowerCase().includes(lowerSearch) ||
                String(acc.status || "").includes(lowerSearch)  // nếu muốn tìm status
            );
        });
    }, [accounts, searchTerm]);  // dependencies quan trọng
    // Hàm xử lý thay đổi TEXT INPUT tài khoản
    const handleTextChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;

        setEditingUser(prev => {
            // Nếu đang thêm mới (prev null) → tạo object mới
            if (!prev) {
                return { [name]: value }
            }
            // Nếu đang chỉnh sửa → update field
            return { ...prev, [name]: value };
        });
    };
    // Hàm xử lý thay đổi status
    const handleStatusChange = (value: string) => {
        setEditingUser(prev => {
            if (!prev) {
                return { status: Number(value) } as FindUsersVuxItem;
            }
            return { ...prev, status: Number(value) };
        });
        console.log("Selected status:", value);
    };
    // Hàm xử lý thay đổi role
    const handleRoleChange = (value: string) => {
        setEditingUser(prev => {
            if (!prev) {
                return { role: Number(value) } as FindUsersVuxItem;
            }
            return { ...prev, role: Number(value) };
        });
    };
    // Hàm xử lý CHECKBOX tài khoản
    const handleViewEditUser = async (selectedIds: number[]) => {
        if (selectedIds.length === 0) {
            showToast("warning", "Thông báo", "Vui lòng chọn ít nhất 1 tài khoản!");
            return;
        }

        if (selectedIds.length > 1) {
            showToast("warning", "Thông báo", "Hiện chỉ hỗ trợ chỉnh sửa từng tài khoản một!");
            return;
        }

        const userId = selectedIds[0]; // chỉ lấy id đầu tiên

        try {
            const result = await fetchFindUsersVuxItemById(userId); // giả sử API nhận number hoặc string id

            // Fix ở đây: kiểm tra và lấy phần tử đầu nếu là mảng
            const userData = Array.isArray(result) ? result[0] : result;

            if (!result) {
                showToast("error", "Lỗi", "Không tìm thấy thông tin tài khoản!");
                return;
            }
            setEditingUser(userData); // lưu dữ liệu vào state
            handleShow();   // mở modal
        } catch (err) {
            console.error(err);
            showToast("error", "Lỗi", "Không thể tải thông tin tài khoản!");
        }
    };
    // Hàm xử lý THÊM MỚI tài khoản
    const handleAddNewUser = async () => {
        console.log("Bắt đầu thêm mới - dữ liệu hiện tại:", editingUser);
        // Dữ liệu từ form (lấy từ editingUser)
        const dataToSend = {
            id: 0,
            fullname: editingUser?.fullname?.trim() || "",
            username: editingUser?.username?.trim() || "",
            password: editingUser?.password?.trim() || "",
            role: editingUser?.role || "",
            mail: editingUser?.mail?.trim() || "",
            status: editingUser?.status ?? 1, // mặc định Active
        };

        // Validation cơ bản
        if (!dataToSend.fullname || !dataToSend.username || !dataToSend.password || !dataToSend.role) {
            alert("Vui lòng điền đầy đủ thông tin bắt buộc (họ tên, tên tài khoản, mật khẩu, quyền)!")
            //showToast("warning", "Thông báo", "Vui lòng điền đầy đủ thông tin bắt buộc (họ tên, tên tài khoản, mật khẩu, quyền)!");
            return;
        }

        try {
            console.log("Bắt đầu thêm mới - dataToSend:", dataToSend);
            const success = await fetchAddUsersVux(dataToSend);
            console.log("success", success)
            showToast("success", "Thành công", "Đã thêm tài khoản mới!");

            // Refresh danh sách
            const freshData = await fetchUsersVux();
            setAccounts(freshData || []);

            // Reset và đóng modal
            setIsModalOpen(false);
            setEditingUser(null);
            setIsAddMode(false);
        } catch (err) {
            console.error("Lỗi thêm mới:", err);
            showToast("error", "Lỗi", "Thêm tài khoản thất bại!");
        }
    };
    // Hàm xử lý CẬP NHẬT (Lưu thay đổi)
    const handleUpdateUser = async () => {
        if (!editingUser?.id) {
            alert("Không tìm thấy ID tài khoản để cập nhật!");
            //showToast("error", "Lỗi", "Không tìm thấy ID tài khoản để cập nhật!");
            return;
        }

        const dataToSend = {
            id: editingUser?.id,
            fullname: editingUser.fullname?.trim() || "",
            username: editingUser.username?.trim() || "",
            password: editingUser.password?.trim() || "", // để trống nếu không đổi
            role: editingUser.role || "",
            mail: editingUser.mail?.trim() || "",
            timeup: editingUser?.timeup || "0001-01-01T00:00",
            status: editingUser.status ?? 1,
        };

        try {
            await fetchEditUsersVux(dataToSend);
            //console.log("success", success)
            showToast("success", "Thành công", "Đã cập nhật tài khoản!");

            // Refresh danh sách
            const freshData = await fetchUsersVux();
            setAccounts(freshData || []);

            // Đóng modal + reset (đảm bảo luôn chạy khi success)
            setIsModalOpen(false);
            setEditingUser(null);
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
                        Đã chọn {selectedIds.length} tài khoản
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
                                        FULLNAME
                                    </TableCell>
                                    <TableCell
                                        isHeader
                                        className="px-5 py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400"
                                    >
                                        USERNAME
                                    </TableCell>
                                    <TableCell
                                        isHeader
                                        className="px-5 py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400"
                                    >
                                        ROLE
                                    </TableCell>
                                    <TableCell
                                        isHeader
                                        className="px-5 py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400"
                                    >
                                        STATUS
                                    </TableCell>
                                </TableRow>
                            </TableHeader>

                            {/* Table Body */}
                            <TableBody className="divide-y divide-gray-100 dark:divide-white/[0.05]">
                                {
                                    filteredAccounts.length === 0 ? (
                                        <TableRow>
                                            <td colSpan={6} className="text-center py-8 text-gray-500 dark:text-gray-400">
                                                {searchTerm.trim()
                                                    ? "Không tìm thấy tài khoản phù hợp với từ khóa"
                                                    : ""}
                                            </td>
                                        </TableRow>
                                    ) : (
                                        filteredAccounts.map((acc, index) => {
                                            const isSelected = selectedIds.includes(acc.id);
                                            // Key an toàn: dùng acc.id nếu có, fallback index + một giá trị unique khác
                                            const safeKey = acc.id
                                                ? String(acc.id)
                                                : `acc-${index}-${acc.username || acc.fullname || 'unknown'}`; // tránh trùng index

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

                                                    <TableCell className="px-4 py-3 ... whitespace-normal break-words">{acc.fullname}</TableCell>
                                                    <TableCell className="px-4 py-3 ...">{acc.username}</TableCell>
                                                    <TableCell className="px-4 py-3 ...">{acc.role}</TableCell>

                                                    <TableCell className="px-4 py-3 ...">
                                                        <Badge
                                                            size="sm"
                                                            color={acc.status === 1 ? "success" : "error"}
                                                        >
                                                            {acc.status === 1 ? "Đang hoạt động" : "Ngưng hoạt động"}
                                                        </Badge>
                                                    </TableCell>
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
                {/* <div className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white p-6 text-center">
                    <h2 className="text-l font-bold">
                        CHỈNH SỬA CHI TIẾT
                    </h2>
                </div> */}
                <div className="p-8 bg-gray-50 dark:bg-gray-900">
                    <ComponentCard title={isAddMode ? "THÊM TÀI KHOẢN MỚI" : "CHỈNH SỬA CHI TIẾT"}>
                        <div className="space-y-3">
                            <div>
                                <Label htmlFor="fullname">HỌ TÊN</Label>
                                <Input type="text" id="fullname"
                                    name="fullname"
                                    value={editingUser?.fullname}
                                    onChange={handleTextChange}
                                    placeholder={isAddMode ? "Nhập họ tên" : undefined}
                                />
                            </div>
                            <div>
                                <Label htmlFor="username">TÊN TÀI KHOẢN</Label>
                                <Input type="text" id="username"
                                    name="username"
                                    value={editingUser?.username}
                                    onChange={handleTextChange}
                                    placeholder={isAddMode ? "Nhập tên đăng nhập" : undefined}
                                />
                            </div>
                            <div>
                                <Label htmlFor="password">MẬT KHẨU</Label>
                                <div className="relative">
                                    <Input
                                        type={showPassword ? "text" : "password"}
                                        placeholder={isAddMode ? "Nhập mật khẩu" : "Nhập mật khẩu mới (để trống nếu không đổi)"}
                                        id="password"
                                        name="password"
                                        value={editingUser?.password}
                                        onChange={handleTextChange}

                                    />
                                    <button
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute z-30 -translate-y-1/2 cursor-pointer right-4 top-1/2"
                                    >
                                        {showPassword ? (
                                            <EyeIcon className="fill-gray-500 dark:fill-gray-400 size-5" />
                                        ) : (
                                            <EyeCloseIcon className="fill-gray-500 dark:fill-gray-400 size-5" />
                                        )}
                                    </button>
                                </div>
                            </div>
                            <div>
                                <Label htmlFor="role">QUYỀN</Label>
                                {/* <Input type="text" id="role"
                                    name="role"
                                    value={editingUser?.role}
                                    onChange={handleTextChange}
                                    placeholder={isAddMode ? "Nhập quyền (ví dụ: admin, user)" : undefined}
                                /> */}
                                <Select
                                    options={roleOptions}
                                    // Truyền giá trị hiện tại (string)
                                    defaultValue={String(editingUser?.role ?? (isAddMode ? "" : editingUser?.role))} // mặc định Active khi thêm mới
                                    //defaultValue={String(editingUser?.status ?? 1)} //component sẽ set state nội bộ ban đầu đúng giá trị.
                                    // onChange của component bạn truyền value string
                                    //onChange={(selectedValue: string) => handleChange(selectedValue, 'status')} //để convert về number và update editingUser.
                                    onChange={handleRoleChange}
                                    className="dark:bg-dark-900"
                                    placeholder={isAddMode ? "Chọn quyền" : undefined}
                                >
                                </Select>
                            </div>
                            <div>
                                <Label htmlFor="mail">EMAIL</Label>
                                <Input type="text" id="mail"
                                    name="mail"
                                    value={editingUser?.mail}
                                    onChange={handleTextChange}
                                    placeholder={isAddMode ? "Nhập email" : "info@gmail.com"}
                                />
                            </div>
                            <div>
                                <Label htmlFor="status">TRẠNG THÁI</Label>
                                <Select
                                    options={statusOptions}
                                    // Truyền giá trị hiện tại (string)
                                    //defaultValue={String(editingUser?.status ?? (isAddMode ? "1" : editingUser?.status ?? "1"))} // mặc định Active khi thêm mới
                                    //defaultValue={String(editingUser?.status ?? (isAddMode ? "" : editingUser?.status))}
                                    defaultValue={String(editingUser?.status ?? 1)} //component sẽ set state nội bộ ban đầu đúng giá trị.
                                    //onChange={(selectedValue: string) => handleChange(selectedValue, 'status')} //để convert về number và update editingUser.
                                    onChange={handleStatusChange}
                                    className="dark:bg-dark-900"
                                    placeholder={isAddMode ? "Chọn trạng thái" : undefined}
                                >
                                </Select>
                            </div>
                        </div>
                    </ComponentCard>
                    <div className="mt-5 flex justify-center gap-2">
                        {isAddMode ? (
                            <Button
                                size="sm"
                                variant="primary"
                                className="bg-cyan-600 hover:bg-cyan-700 text-white font-bold px-5"
                                onClick={handleAddNewUser}  // gọi hàm riêng cho thêm mới
                                disabled={false} // sau này có thể disable khi loading
                            >
                                Thêm mới
                            </Button>
                        ) : (
                            <Button
                                size="sm"
                                variant="primary"
                                className="bg-cyan-600 hover:bg-cyan-700 text-white font-bold px-5"
                                onClick={handleUpdateUser}  // gọi hàm riêng cho cập nhật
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
// Header riêng cho dễ đọc
// function HeaderTableAccount() {
//     return (
//         <TableHeader className="border-b border-gray-100 dark:border-white/[0.05]">
//             <TableRow>
//                 <TableCell
//                     isHeader
//                     className="px-5 py-3 text-center w-12"
//                 >
//                     <input
//                         type="checkbox"
//                         checked={isAllSelected}
//                         indeterminate={isSomeSelected}  // hiển thị dấu gạch ngang khi chọn 1 phần
//                         onChange={handleSelectAll}
//                         className="
//                             h-4 w-4 rounded border-gray-300
//                             text-indigo-600 focus:ring-indigo-500
//                             dark:border-gray-600 dark:bg-gray-700
//                         "
//                     />
//                 </TableCell>
//                 <TableCell
//                     isHeader
//                     className="px-5 py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400"
//                 >
//                     FULLNAME
//                 </TableCell>
//                 <TableCell
//                     isHeader
//                     className="px-5 py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400"
//                 >
//                     USERNAME
//                 </TableCell>
//                 <TableCell
//                     isHeader
//                     className="px-5 py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400"
//                 >
//                     ROLE
//                 </TableCell>
//                 <TableCell
//                     isHeader
//                     className="px-5 py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400"
//                 >
//                     STATUS
//                 </TableCell>
//             </TableRow>
//         </TableHeader>
//     )
// }
{/* <Table>
    <TableHeader className="border-b border-gray-100 dark:border-white/[0.05]">
        <TableRow>
            <TableCell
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
            </TableCell>
        </TableRow>
    </TableHeader>

    <TableBody className="divide-y divide-gray-100 dark:divide-white/[0.05]">
        {tableData.map((order) => (
            <TableRow key={order.id}>
                <TableCell className="px-5 py-4 sm:px-6 text-start">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 overflow-hidden rounded-full">
                            <img
                                width={40}
                                height={40}
                                src={order.user.image}
                                alt={order.user.name}
                            />
                        </div>
                        <div>
                            <span className="block font-medium text-gray-800 text-theme-sm dark:text-white/90">
                                {order.user.name}
                            </span>
                            <span className="block text-gray-500 text-theme-xs dark:text-gray-400">
                                {order.user.role}
                            </span>
                        </div>
                    </div>
                </TableCell>
                <TableCell className="px-4 py-3 text-gray-500 text-start text-theme-sm dark:text-gray-400">
                    {order.projectName}
                </TableCell>
                <TableCell className="px-4 py-3 text-gray-500 text-start text-theme-sm dark:text-gray-400">
                    <div className="flex -space-x-2">
                        {order.team.images.map((teamImage, index) => (
                            <div
                                key={index}
                                className="w-6 h-6 overflow-hidden border-2 border-white rounded-full dark:border-gray-900"
                            >
                                <img
                                    width={24}
                                    height={24}
                                    src={teamImage}
                                    alt={`Team member ${index + 1}`}
                                    className="w-full size-6"
                                />
                            </div>
                        ))}
                    </div>
                </TableCell>
                <TableCell className="px-4 py-3 text-gray-500 text-start text-theme-sm dark:text-gray-400">
                    <Badge
                        size="sm"
                        color={
                            order.status === "Active"
                                ? "success"
                                : order.status === "Pending"
                                    ? "warning"
                                    : "error"
                        }
                    >
                        {order.status}
                    </Badge>
                </TableCell>
                <TableCell className="px-4 py-3 text-gray-500 text-theme-sm dark:text-gray-400">
                    {order.budget}
                </TableCell>
            </TableRow>
        ))}
    </TableBody>
</Table> */}
