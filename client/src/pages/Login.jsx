import AuthCard from "../components/common/AuthCard.jsx";
import { usePageTitle } from "../hooks/usePageTitle.js";

function Login() {
  usePageTitle("Login");

  return <AuthCard mode="login" />;
}

export default Login;
