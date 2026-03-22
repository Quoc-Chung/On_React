import { useParams } from "react-router-dom";

function Book() {
  const { id } = useParams();

  return (
    <div>
      <h1>Chi tiết Book</h1>
      <p>ID Book: {id}</p>
    </div>
  );
}

export default Book;