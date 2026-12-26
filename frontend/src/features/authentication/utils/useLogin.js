import toast from "react-hot-toast";

import { useMutation } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { login as loginApi } from "../../../services/apiAuth";
import { setAccessToken } from "../../../services/tokenStore";

export function useLogin() {
  const navigate = useNavigate();

  const { mutate: login, isPending } = useMutation({
    mutationFn: loginApi,

    onSuccess: (data) => {
      setAccessToken(data.access);
      toast.success("Welcome back!");
      navigate("/app/dashboard", { replace: true });
    },

    onError: (error) => {
      console.error("Login error:", error);
      toast.error(error.response?.data?.detail || "Login failed");
    },
  });

  return { login, isPending };
}
