import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router";
import SignIn from "./pages/AuthPages/SignIn";
import SignUp from "./pages/AuthPages/SignUp";
import NotFound from "./pages/OtherPage/NotFound";
import UserProfiles from "./pages/UserProfiles";
import Videos from "./pages/UiElements/Videos";
import Images from "./pages/UiElements/Images";
import Alerts from "./pages/UiElements/Alerts";
import Badges from "./pages/UiElements/Badges";
import Avatars from "./pages/UiElements/Avatars";
import Buttons from "./pages/UiElements/Buttons";
import LineChart from "./pages/Charts/LineChart";
import BarChart from "./pages/Charts/BarChart";
import Calendar from "./pages/Calendar";
import BasicTables from "./pages/Tables/BasicTables";
import FormElements from "./pages/Forms/FormElements";
import Blank from "./pages/Blank";
import AppLayout from "./layout/AppLayout";                    // Layout cho các trang private (có Header, Sidebar, Footer)
import { ScrollToTop } from "./components/common/ScrollToTop";
import Home from "./pages/Dashboard/Home";
import Quocgia from "./hanhchinh/Quocgia";
import Tinhthanh from "./hanhchinh/Tinhthanh";
import Quoctich from "./hanhchinh/Quoctich";
import Nghenghiep from "./hanhchinh/Nghenghiep";
import Dantoc from "./hanhchinh/Dantoc";
import Phuongxa from "./hanhchinh/Phuongxa";
import Danhsachbenhnhan from "./noitru/Danhsachbenhnhan";

import { useEffect } from "react";
import RequireAuth from "./components/auth/RequireAuth";
import AccountConfig from "./pages/Accounts/AccountConfig";
import HomeDieuDuong from "./pages/Dashboard/HomeDieuDuong";
import RoleConfig from "./pages/Roles/RoleConfig";
//import AuthLayout from './layout/AuthLayout';      // Layout cho login/signup (có thể chỉ có background)

export default function App() {

  useEffect(() => {
    let isTabClosing = false;

    const handleVisibilityChange = () => {
      if (document.visibilityState === "hidden") {
        isTabClosing = true;
      }
    };

    const handleUnload = () => {
      // Backup: clear luôn nếu unload (đóng tab đột ngột)
      //localStorage.clear();
      //sessionStorage.clear();
    };

    const handleBeforeUnload = () => {
      if (isTabClosing) {
        //localStorage.clear();
        //sessionStorage.clear();
        // Force browser navigate (không dùng React Router)
        //window.location.href = '/signin'; // hoặc window.location.replace('/signin')
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    window.addEventListener("beforeunload", handleBeforeUnload);
    window.addEventListener("unload", handleUnload); // ← backup chắc chắn

    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      window.removeEventListener("beforeunload", handleBeforeUnload);
      window.removeEventListener("unload", handleUnload);
    };
  }, []);

  // const token = localStorage.getItem('token'); // hoặc bất kỳ key nào bạn dùng để check login
  // const navigate = useNavigate();

  // useEffect(() => {
  //   if (!token) {
  //     navigate('/signin');
  //   }
  // }, [token, navigate]);
  return (
    <>
      <Router>
        <ScrollToTop />
        <Routes>
          {/* Dashboard Layout */}
          {/* Redirect root về /home nếu đã login, hoặc /signin nếu chưa */}
          <Route path="*" element={<Navigate to="/signin" replace />} />
          <Route element={<RequireAuth><AppLayout /></RequireAuth>}>
            <Route index path="/home" element={<Home />} />
            <Route index path="/home-dieu-duong" element={<HomeDieuDuong />} />

            {/* Hành chính */}
            <Route path="/quoc-gia" element={<Quocgia />} />
            <Route path="/tinh-thanh" element={<Tinhthanh />} />
            <Route path="/phuong-xa" element={<Phuongxa />} />
            <Route path="/quoc-tich" element={<Quoctich />} />
            <Route path="/nghe-nghiep" element={<Nghenghiep />} />
            <Route path="/dan-toc" element={<Dantoc />} />

            {/* Nội trú */}
            <Route path="/danh-sach-benh-nhan-noi-tru" element={<Danhsachbenhnhan />} />

            {/* Hệ thống */}
            <Route path="/tai-khoan" element={<AccountConfig />} />
            <Route path="/quyen" element={<RoleConfig />} />

            {/* Account */}

            {/* Others Page */}
            <Route path="/profile" element={<UserProfiles />} />
            <Route path="/calendar" element={<Calendar />} />
            <Route path="/blank" element={<Blank />} />

            {/* Forms */}
            <Route path="/form-elements" element={<FormElements />} />

            {/* Tables */}
            <Route path="/basic-tables" element={<BasicTables />} />

            {/* Ui Elements */}
            <Route path="/alerts" element={<Alerts />} />
            <Route path="/avatars" element={<Avatars />} />
            <Route path="/badge" element={<Badges />} />
            <Route path="/buttons" element={<Buttons />} />
            <Route path="/images" element={<Images />} />
            <Route path="/videos" element={<Videos />} />

            {/* Charts */}
            <Route path="/line-chart" element={<LineChart />} />
            <Route path="/bar-chart" element={<BarChart />} />
          </Route>

          {/* Auth Layout */}
          {/* <Route element={<AuthLayout />}>
            <Route path="/login" element={<LoginForm />} />
            <Route path="/error" element={<Error />} />
          </Route> */}
          <Route path="/signin" element={<SignIn />} />
          <Route path="/signup" element={<SignUp />} />

          {/* Fallback Route */}
          <Route path="/notfound" element={<NotFound />} />
          {/* <Route path="*" element={<SignIn />} /> */}
        </Routes>
      </Router>
    </>
  );
}
