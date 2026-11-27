import { useEffect, useState, type SubmitEvent } from "react";
import { useNavigate } from "react-router-dom";
import { http } from "../api/http";
import { InputText } from "../components/InputText";
import { IconUser, IconLock, IconLoader3, IconAlertTriangle } from "@tabler/icons-react"
import { Link } from "react-router-dom";

type UserData = {
  profile: UserType;
  must_change_password: boolean;
  token: string;
};

type UserType = "admin" | "super-operator" | "operator" | "auditor";

export default function LoginForm() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [isFading, setIsFading] = useState(false)

  useEffect(() => {
    if (!error) {
      setIsFading(false);
      return
    };

    const fadeTimer = setTimeout(() => {
      setIsFading(true);
    }, 2700);

    const clearTimer = setTimeout(() => {
      setIsFading(false);
      setError("");
    }, 3000);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(clearTimer);
    };
  }, [error]);

  const navigate = useNavigate();

  async function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const data = await http<UserData>("login", {
        method: "POST",
        body: JSON.stringify({ username, password }),
      });

      localStorage.setItem("token", data.token);

      if (data.must_change_password) {
        navigate("/must-change-password");
        return;
      }

      const routes: Record<UserType, string> = {
        admin: "/admin",
        "super-operator": "/super-operator",
        operator: "/operator",
        auditor: "/auditor",
      };

      navigate(routes[data.profile] ?? "/login");
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Ocorreu um erro inesperado. Tente novamente!",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen grid grid-cols-1 md:grid-cols-2">
      <aside className="hidden md:flex flex-col justify-between p-10 bg-gradient-to-b from-emerald-800 to-emerald-950">
        <h2 className="text-2xl font-bold text-white">
          <span className="text-emerald-200">Pro</span>pos
        </h2>

        <div>
          <h2 className="text-4xl font-bold leading-tight text-white">
            Inicie sessão,
            <br />
            <span className="text-emerald-200">para continuar</span>
          </h2>
          <p className="mt-3 text-sm text-emerald-100/80 max-w-sm">
            Registes suas vendas e imprima recibos com um só clique!
          </p>
        </div>
      </aside>

      <main className="flex items-center justify-center bg-gray-50 px-6">
        <div className="w-full max-w-sm bg-white rounded-2xl shadow-2xl p-8">
          <h1 className="text-2xl font-bold">Entrar</h1>
          <p className="text-sm text-gray-500 mb-6">
            Usa as tuas credenciais para continuar
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <InputText
              type="text"
              placeholder="Nome do usuário"
              icon={<IconUser size={20} />}
              label="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              classname={error ? "border-red-600 text-red-600"  : "border-gray-500"}
            />

            <InputText
              type="password"
              placeholder="•••••••••••••••"
              icon={<IconLock size={20} />}
              label="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              classname={error ? "border-red-600 text-red-600" : "border-gray-500"}
            />
            {error && (
              <p className="flex mt-1 text-xs text-red-600 gap-1.5 font-semibold">
                <IconAlertTriangle 
                  size={15}
                  className="shrink-0"
                />
                {error}
              </p>)
            }
            <Link to="/" className="flex text-sm text-emerald-600 justify-end">
              Esqueceu senha?
            </Link>
            <button
              type="submit"
              disabled={loading}
              className={`w-full py-2.5 rounded-lg text-white font-semibold transition-colors duration-300 disabled:cursor-not-allowed hover:bg-emerald-700 ${
                loading
                    ? "bg-emerald-900 opacity-90"
                    : "bg-emerald-600"
              }`}
            >
              {loading ?(
                <IconLoader3 className="mx-auto h-5 w-5 animate-spin text-white"/>
              ) : "ENTRAR"}
            </button>
          </form>
        </div>
      </main>
    </div>
  );
}
