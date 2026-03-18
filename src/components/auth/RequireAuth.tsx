// Cách 2
import { Navigate, useLocation } from 'react-router-dom';
import { isLogin } from './Helper'; 
import { ReactNode } from 'react';

const RequireAuth = ({ children }: { children: ReactNode}) => {
    const location = useLocation();

    if (!isLogin()) {
        // Clear storage nếu cần
        localStorage.clear();
        sessionStorage.clear();
        return <Navigate to="/signin" state={{ from: location }} replace />;
    }

    return children;
};

export default RequireAuth;

// Cách 1 
// import { Navigate, useLocation } from 'react-router-dom';
// import { isLogin } from './Helper'; 
// import { ReactNode } from 'react';

// // Cách 1: Khai báo interface riêng (rõ ràng, dễ mở rộng sau này)
// interface RequireAuthProps {
//   children: ReactNode;
// }

// const RequireAuth: React.FC<RequireAuthProps> = ({ children }) => {
//     const location = useLocation();

//     if (!isLogin()) {
//         // Clear storage nếu cần
//         localStorage.clear();
//         sessionStorage.clear();
//         return <Navigate to="/login" state={{ from: location }} replace />;
//     }

//     return children;
// };

// export default RequireAuth;

