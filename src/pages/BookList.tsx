import { useNavigate } from "react-router-dom";

function BookList() {
  const navigate = useNavigate();

  return (
    <div>
      <h1>Danh sách Book</h1>

      <button onClick={() => navigate("/newbook")}>
        Thêm Book
      </button>
    </div>
  );
}

export default BookList;