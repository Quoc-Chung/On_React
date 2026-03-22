import { useNavigate } from "react-router-dom";

function NewBook() {
  const navigate = useNavigate();

  const handleSave = () => {
    alert("Đã thêm book");
    navigate("/booklist");
  };

  return (
    <div>
      <h1>Thêm Book mới</h1>

      <button onClick={handleSave}>Lưu</button>
      <button onClick={() => navigate("/booklist")}>Hủy</button>
    </div>
  );
}

export default NewBook;