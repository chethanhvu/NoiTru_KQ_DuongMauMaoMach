import { useEffect, useState } from "react";
import { ArrowUpIcon, GroupIcon } from "../../icons";
import Badge from "../ui/badge/Badge";
import { fetchUsersInStatusVux, fetchUsersInActiveVux } from "../../services/patientApiNew";

function EcommerceAccountsAdmin() {
    const [acc, setAcc] = useState<any[] | null>(null);
    const [accInActive, setAccInActive] = useState<any[] | null>(null);
    useEffect(() => {
        const resAccount = async () => {
            const res = await fetchUsersInStatusVux();
            //console.log("res: ", res);
            setAcc(res);
        }
        resAccount();
        const resAccInActive = async () => {
            const res = await fetchUsersInActiveVux();
            //console.log("res: ", res);
            setAccInActive(res);
        }
        resAccInActive();
    }, []);

    return (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-6">
            {/* <!-- Metric Item Start --> */}
            <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03] md:p-6">
                <div className="flex items-center justify-center w-12 h-12 bg-gray-100 rounded-xl dark:bg-gray-800">
                    <GroupIcon className="text-gray-800 size-6 dark:text-white/90" />
                </div>

                <div className="flex items-end justify-between mt-5">
                    <div>
                        <span className="text-sm text-gray-500 dark:text-gray-400">
                            Tài khoản đang hoạt động
                        </span>
                        <h4 className="mt-2 font-bold text-gray-800 text-title-sm dark:text-white/90">
                            {acc}
                            {/* 3,782 */}
                        </h4>
                    </div>
                    <Badge color="success">
                        <ArrowUpIcon />
                        {/* 11.01% */}
                    </Badge>
                </div>
            </div>
            {/* <!-- Metric Item End --> */}

            {/* <!-- Metric Item Start --> */}
            <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03] md:p-6">
                <div className="flex items-center justify-center w-12 h-12 bg-gray-100 rounded-xl dark:bg-gray-800">
                    <GroupIcon className="text-gray-800 size-6 dark:text-white/90" />
                </div>
                <div className="flex items-end justify-between mt-5">
                    <div>
                        <span className="text-sm text-gray-500 dark:text-gray-400">
                            Tất cả tài khoản
                        </span>
                        <h4 className="mt-2 font-bold text-gray-800 text-title-sm dark:text-white/90">
                            {accInActive}
                            {/* 5,359 */}
                        </h4>
                    </div>

                    <Badge color="error">
                        <ArrowUpIcon />
                        {/* <ArrowDownIcon /> */}
                        {/* 9.05% */}
                    </Badge>
                </div>
            </div>
            {/* <!-- Metric Item End --> */}
        </div>
    )
}

export default EcommerceAccountsAdmin