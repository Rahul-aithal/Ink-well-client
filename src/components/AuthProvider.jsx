import PropTypes from "prop-types";
import { useEffect } from "react";
import { useSelector } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";

// authentication=true: page needs sign-in. false: page is for signed-out visitors.
const AuthProvider = ({ children, authentication = true }) => {
  const authStatus = useSelector((state) => state.auth.status);
  const navigate = useNavigate();
  const location = useLocation();
  const allowed = authentication === authStatus;

  useEffect(() => {
    if (allowed) return;
    if (authentication) {
      // Come back here after signing in.
      navigate("/sign-in", { replace: true, state: { from: location.pathname + location.search } });
    } else {
      navigate(location.state?.from || "/dashboard", { replace: true });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [allowed, authentication, navigate]);

  return allowed ? <>{children}</> : null;
};

AuthProvider.propTypes = {
  children: PropTypes.node.isRequired,
  authentication: PropTypes.bool,
};

export default AuthProvider;
