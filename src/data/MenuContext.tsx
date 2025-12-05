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
  name: string;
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

  useEffect(() => {
    // Giả lập fetch dữ liệu từ API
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

        const dynamicNavItem = JSON.stringify(data);
        //console.log("JSON MENU", dynamicNavItem);

        const transformNavData = (dynamicNavItem: any[]) => {
          return dynamicNavItem.map((item) => {
            const transformed: any = {
              name: item.name,
              path: item.path || undefined,
              icon: item.icon ? iconMap[item.icon] : undefined,
            };

            // Xử lý subItems nếu có
            if (item.subitems && item.subitems.length > 0) {
              transformed.subItems = item.subitems.map((sub: any) => ({
                name: sub.name,
                path: sub.path,
                pro: sub.pro,
                new: sub.new,
                //pro: sub.pro === "true" || sub.pro === true ? true : false,
              }));
            }

            return transformed;
          });
        };

        const dynamicNavItems = transformNavData(data);

        setNavItems(dynamicNavItems);

      } catch (err) {
        console.error("Lỗi khi gọi API:", err);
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
      // ];

      const dynamicOthersItems = [
        {
          icon: <ListIcon />,
          name: "Nội trú",
          path: "/danh-sach-benh-nhan-noi-tru",
        },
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

      //setNavItems(dynamicNavItems);
      setOthersItems(dynamicOthersItems);
    };

    fetchMenuData();
  }, []);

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