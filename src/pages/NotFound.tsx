import { useNavigate } from "react-router-dom";

function NotFound() {
  const navigate = useNavigate();

  return (
    <div>
      <h1>404 - Không tìm thấy trang</h1>
      <button onClick={() => navigate("/")}>
        Quay về Home
      </button>
    </div>
  );
}

export default NotFound;