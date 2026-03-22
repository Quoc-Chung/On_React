import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "../app/store";
import { logout } from "../auth/authSlice";

function Home() {
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();
  const email = useSelector((state: RootState) => state.auth.user.email);

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login", { replace: true });
  };

  return (
    <div>
      <h1>Trang Home</h1>
      {email ? (
        <p>Xin chào, <strong>{email}</strong></p>
      ) : null}
      <p>
        <button type="button" onClick={() => navigate("/book")}>
          Đi tới Book
        </button>
      </p>
      <p>
        <button type="button" onClick={handleLogout}>
          Đăng xuất
        </button>
      </p>
    </div>
  );
}

export default Home;