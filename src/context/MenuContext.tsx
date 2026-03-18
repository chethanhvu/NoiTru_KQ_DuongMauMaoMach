// MenuContext.tsx
import React, { createContext, useContext, useState, useEffect } from "react";
import { GridIcon, CalenderIcon, UserCircleIcon, ListIcon, TableIcon, PageIcon } from "../icons";

const API_GET_MENU = `${import.meta.env.VITE_BACKEND_URL}${import.meta.env.VITE_SRC_DATA_MENU_URL}`;

const iconMap: Record<string, React.ReactNode> = {
  GridIcon: <GridIcon />,
  CalenderIcon: <CalenderIcon />,
  UserCircleIcon: <UserCircleIcon />,
  ListIcon: <ListIcon />,
  TableIcon: <TableIcon />,
  PageIcon: <PageIcon />,
  // Thêm các icon khác nếu cần
};

type NavItem = {
  name?: string;
  icon: React.ReactNode;
  path?: string;
  subItems?: { name: string; path: string; pro?: string; new?: string }[];
};

type MenuContextType = {
  navItems: NavItem[];
  othersItems: NavItem[];
};

const MenuContext = createContext<MenuContextType | undefined>(undefined);

export const MenuProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [navItems, setNavItems] = useState<NavItem[]>([]);
  const [othersItems, setOthersItems] = useState<NavItem[]>([]);
  const [currentUser, setCurrentUser] = useState<{ username: string; fullname: string; code: string; role?: number }>
    ({ username: '', fullname: '', code: '' });
  useEffect(() => {
    // Lấy thông tin user từ sessionStorage (hoặc localStorage)
    const storedUser = localStorage.getItem("currentUserLocal");
    if (storedUser) {
      const userData = JSON.parse(storedUser);
      //console.log("userData", userData);
      setCurrentUser(userData); // Lưu toàn bộ object user, bao gồm role
    } else {
      console.log("Không tìm thấy currentUserLocal trong localStorage !");
    }
  }, []);

  useEffect(() => {
    // Chỉ fetch khi role đã có (tránh chạy sớm)
    if (currentUser.role == null) {
      //console.log("Chưa có role → ẩn menu");
      setNavItems([]);
      setOthersItems([]);
      return;
    }
    //console.log("Có role:", currentUser.role, "→ Bắt đầu fetch menu");

    // fetch dữ liệu từ API
    const fetchMenuData = async () => {
      try {
        const response = await fetch(API_GET_MENU, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
        });
        if (!response.ok) {
          throw new Error(`Lỗi ${response.status}: ${response.statusText}`);
        }

        const data = await response.json();
        //console.log("MENU:", data);

        const filterByRole = (items: any[]) => {
          const userRole = currentUser.role!;
          //console.log("userRole:", userRole);
          return items.filter((item) => {
            const itemRole = Number(item.role ?? 1); // ép kiểu number, fallback 1
            //console.log(`Item "${item.name}" - role: ${itemRole} | User role: ${userRole}`);
            // Role 1 và 2 thấy hết
            // if (userRole === 1 || userRole === 2) {
            //   return true;
            // }
            // Các role khác chỉ thấy menu có role tương ứng
            return itemRole === userRole;
          });
        };

        const transformNavData = (rawItems: any[]) => {
          const filtered = filterByRole(rawItems);

          return filtered.map((item) => {
            const transformed: NavItem = {
              name: item.name || undefined,
              path: item.path || undefined,
              icon: item.icon ? iconMap[item.icon] : undefined,
            };

            // Fix lỗi: subitems (chữ thường), không phải subItems
            if (item.subitems && Array.isArray(item.subitems) && item.subitems.length > 0) {
              const filterdSub = filterByRole(item.subitems); // lọc subitems nếu có role là 1 hoặc 2
              //console.log("lọc subitems nếu có role", filterdSub);
              transformed.subItems = filterdSub.map((sub: any) => ({
                name: sub.name,
                path: sub.path,
                pro: sub.pro || "",
                new: sub.new || "",
                //pro: sub.pro === "true" || sub.pro === true ? true : false,
              }));
            }
            // Log để kiểm tra id trùng
            //console.log(`Menu item: ${item.name} - id: ${item.id}`);
            return transformed;
          });
        };

        const dynamicNavItems = transformNavData(data);
        setNavItems(dynamicNavItems);

      } catch (err) {
        console.error("Lỗi khi gọi API:", err);
        setNavItems([]);
      }
      // const dynamicNavItems = [
      //   {
      //     icon: <GridIcon />,
      //     name: "Dashboard",
      //     subItems: [{ name: "Ecommerce", path: "/home", pro: false }],
      //   },
      //   {
      //     icon: <CalenderIcon />,
      //     name: "Calendar",
      //     path: "/calendar",
      //   },
      //   {
      //     icon: <UserCircleIcon />,
      //     name: "User Profile",
      //     path: "/profile",
      //   },
      //   {
      //     name: "Forms",
      //     icon: <ListIcon />,
      //     subItems: [{ name: "Form Elements", path: "/form-elements", pro: false }],
      //   },
      //   {
      //     name: "Tables",
      //     icon: <TableIcon />,
      //     subItems: [{ name: "Basic Tables", path: "/basic-tables", pro: false }],
      //   },
      //   {
      //     name: "Pages",
      //     icon: <PageIcon />,
      //     subItems: [
      //       { name: "Blank Page", path: "/blank", pro: false },
      //       { name: "404 Error", path: "/error-404", pro: false },
      //     ],
      //   },
      // {
      //   icon: <ListIcon />,
      //   name: "Nội trú",
      //   path: "/danh-sach-benh-nhan-noi-tru",
      // },
      // ];
      //setNavItems(dynamicNavItems);
      const dynamicOthersItems = [
        {
          icon: <CalenderIcon />,
          name: "Calendar",
          path: "/calendar",
        },
        {
          icon: <UserCircleIcon />,
          name: "User Profile",
          path: "/profile",
        },
        {
          name: "Forms",
          icon: <ListIcon />,
          subItems: [{ name: "Form Elements", path: "/form-elements", pro: "" }],
        },
        {
          name: "Tables",
          icon: <TableIcon />,
          subItems: [{ name: "Basic Tables", path: "/basic-tables", pro: "" }],
        },
        {
          name: "Pages",
          icon: <PageIcon />,
          subItems: [
            { name: "Blank Page", path: "/blank", pro: "" },
            { name: "404 Error", path: "/error-404", pro: "" },
          ],
        },
        {
          icon: <UserCircleIcon />,
          name: "Account",
          subItems: [
            { name: "Settings", path: "/settings", pro: "" },
            { name: "Billing", path: "/billing", pro: "" },
          ],
        },
      ];
      const filteredOthersItems = (currentUser.role === 1 || currentUser.role === 2)
        ? dynamicOthersItems
        : [];

      setOthersItems(filteredOthersItems);

    };

    fetchMenuData();
  }, [currentUser.role]); // Dependency chỉ role

  return (
    <MenuContext.Provider value={{ navItems, othersItems }}>
      {children}
    </MenuContext.Provider>
  );
};

export const useMenu = () => {
  const context = useContext(MenuContext);
  if (!context) {
    throw new Error("useMenu must be used within a MenuProvider");
  }
  return context;
};