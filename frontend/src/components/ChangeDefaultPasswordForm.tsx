import { useEffect, useState, type SubmitEvent } from "react";
import { useNavigate } from "react-router-dom";
import { http } from "../api/http";
import { InputText } from "./InputText";
import { IconLock, IconLoader3, IconAlertTriangle } from "@tabler/icons-react";
import { Link } from "react-router-dom";  

type UserPasswordChanged = {
  profile: UserType;
  custom_password: string;
  must_change_password: boolean;
  token: string
};

type UserType = "admin" | "super-operator" | "operator" | "auditor";

export function ChangeDefaultPasswordForm() {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [isFading, setIsFading] = useState(false)

  const navigate = useNavigate();

  useEffect(() => {
    if (!error) {
      setIsFading(false);
      return;
    }


    const fadeTimer = setTimeout(() => {
      setIsFading(true);
    }, 2700);

    const clearTimer = setTimeout(() => {
      setIsFading(false);
      setError("")
    }, 3000);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(clearTimer);
    }
  }, [error])

  async function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const data = await http<UserPasswordChanged>("change-default-password", {
        method: "PATCH",
        body: JSON.stringify({ custom_password: password }),
      });

      if (data.token) {
        localStorage.setItem("token", data.token);
      }

      const route: Record<UserType, string> = {
        admin: "admin",
        "super-operator": "super-operator",
        operator: "operator",
        auditor: "auditor",
      };

      if (!data.must_change_password) {
        navigate(route[data.profile] ?? "/login");
        return;
      }
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Ocorreu um erro. Tente mais tarde!",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center">
        <div className="w-full max-w-sm  justify-center items-center bg-white rounded-2xl shadow-2xl p-8">
          <h1 className="text-2xl font-bold mt-4">Redefinir senha</h1>
          <p className="text-sm text-gray-500 mb-6">
            Mude a senha padrão por uma a sua escolha
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <InputText
              type="password"
              placeholder="Redefinir senha"
              icon={<IconLock size={20} />}
              label="nova senha"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              classname={
                error ? "border-red-600 text-red-600" : "border-gray-500"
              }
            />
            {error && (
              <p className="flex mt-1 text-xs text-red-600 gap-1.5 font-semibold">
                <IconAlertTriangle size={15} className="shrink-0" />
                {error}
              </p>
            )}
            <button
              type="submit"
              disabled={loading}
              className={`w-full py-2.5 mb-4 rounded-lg text-white font-semibold transition-colors duration-300 disabled:cursor-not-allowed hover:bg-emerald-700 ${
                loading ? "bg-emerald-900 opacity-90" : "bg-emerald-600"
              }`}
            >
              {loading ? (
                <IconLoader3 className="mx-auto h-5 w-5 animate-spin text-white" />
              ) : (
                "REDEFINIR SENHA"
              )}
            </button>
          </form>
        </div>
    </main>
  );
}
