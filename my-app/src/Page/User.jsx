import { useParams, useNavigate } from "react-router-dom";

function User() {
  const { id } = useParams();
  const navigate = useNavigate();

  return (
    <div>
      <h1>User page</h1>
      <p>User ID: {id}</p>

      <button onClick={() => navigate(-1)}>
        Назад
      </button>
    </div>
  );
}

export default User;
