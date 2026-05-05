import { signOut } from "firebase/auth";
import { useNavigate } from "react-router-dom";
import { auth } from "../firebase/config";
import { useAuth } from "../context/AuthContext";

const Profile = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await signOut(auth);
    navigate("/login");
  };

  return (
    <div>
      <h2>perfil</h2>
      <p>Email: {user?.email}</p>
      <p>UID: {user?.uid}</p>
      <button type="button" onClick={handleLogout}>
        cierra sesión aqui
      </button>
    </div>
  );
};

export default Profile;
