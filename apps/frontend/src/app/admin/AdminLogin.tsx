import { labelCls, inputCls } from "./styles";

export default function AdminLogin({
  user,
  pass,
  error,
  onUserChange,
  onPassChange,
  onSubmit,
}: {
  user: string;
  pass: string;
  error: string;
  onUserChange: (v: string) => void;
  onPassChange: (v: string) => void;
  onSubmit: (e: React.FormEvent) => void;
}) {
  return (
    <div className="flex min-h-[70vh] items-center justify-center bg-[#f4f4f4] px-5">
      <div className="w-full max-w-[400px] rounded-[10px] bg-white p-8 shadow">
        <h1
          className="mb-1 text-center text-[28px] uppercase text-brand"
          style={{ fontFamily: "Purista, sans-serif", fontWeight: 700, fontStyle: "italic" }}
        >
          DPM3 Admin
        </h1>
        <p className="mb-6 text-center text-[14px] text-[#777]">
          Ingresa tus credenciales de administrador
        </p>
        <form onSubmit={onSubmit} className="flex flex-col gap-4">
          <div>
            <label className={labelCls}>Usuario</label>
            <input
              value={user}
              onChange={(e) => onUserChange(e.target.value)}
              className={inputCls}
              autoComplete="username"
              placeholder="usuario"
            />
          </div>
          <div>
            <label className={labelCls}>Contraseña</label>
            <input
              type="password"
              value={pass}
              onChange={(e) => onPassChange(e.target.value)}
              className={inputCls}
              autoComplete="current-password"
              placeholder="••••••••"
            />
          </div>
          {error && <p className="text-[14px] text-red-600">{error}</p>}
          <button
            type="submit"
            className="-skew-x-[12deg] cursor-pointer border-none bg-brand px-6 py-3 uppercase text-white"
          >
            <span className="inline-block skew-x-[12deg] font-bold italic">
              Ingresar
            </span>
          </button>
        </form>
      </div>
    </div>
  );
}