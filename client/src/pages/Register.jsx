import AuthCard from "../components/common/AuthCard.jsx";
import { usePageTitle } from "../hooks/usePageTitle.js";

function Register() {
  usePageTitle("Register");

  return <AuthCard mode="register" />;
}

export default Register;
