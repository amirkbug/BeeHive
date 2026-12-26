import toast from "react-hot-toast";

import { useMutation } from "@tanstack/react-query";
import { signUp as signupApi } from "../../../services/apiAuth";
import { setAccessToken } from "../../../services/tokenStore";
import { useNavigate } from "react-router-dom";

export function useSignup() {
  const navigate = useNavigate();

  const { mutate: signup, isPending } = useMutation({
    mutationFn: signupApi,
    onSuccess: (data) => {
      setAccessToken(data.access);
      toast.success("Your account has been created successfully.");
      navigate("/app/dashboard", { replace: true });
    },
    onError: (error) => {
      console.error("Signup error:", error.response?.data || error);
      toast.error(
        error.response?.data?.detail ||
          error.response?.data?.email ||
          "Something went wrong.",
      );
    },
  });

  return { signup, isPending };
}
