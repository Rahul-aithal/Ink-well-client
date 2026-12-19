import PropTypes from "prop-types";
import { useEffect } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

// authentication=true: page needs sign-in. false: page is for signed-out visitors.
const AuthProvider = ({ children, authentication = true }) => {
  const authStatus = useSelector((state) => state.auth.status);
  const navigate = useNavigate();
  const allowed = authentication === authStatus;

  useEffect(() => {
    if (!allowed) navigate(authentication ? "/sign-in" : "/dashboard", { replace: true });
  }, [allowed, authentication, navigate]);

  return allowed ? <>{children}</> : null;
};

AuthProvider.propTypes = {
  children: PropTypes.node.isRequired,
  authentication: PropTypes.bool,
};

export default AuthProvider;
