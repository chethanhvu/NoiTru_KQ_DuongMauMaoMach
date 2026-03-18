const TOKEN_KEY = 'authToken';
const USER_KEY = 'currentUser';

export const login = () => {
    sessionStorage.setItem(TOKEN_KEY, "")
    sessionStorage.setItem(USER_KEY, "")
}
export const logout = () => {
    sessionStorage.removeItem(TOKEN_KEY);
    sessionStorage.removeItem(USER_KEY);
}
export const isLogin = () => {
    if (sessionStorage.getItem(TOKEN_KEY) && sessionStorage.getItem(USER_KEY)) {
        return true;
    }
    return false;
}