import { useState } from "react";
import { supabase } from "../supabase";

export default function Login() {
  const [email,    setEmail]    = useState("");
  const [password, setPassword] = useState("");
  const [loading,  setLoading]  = useState(false);
  const [error,    setError]    = useState("");
  const [mode,     setMode]     = useState("login");
  const [showPw,   setShowPw]   = useState(false);
  const [success,  setSuccess]  = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");

    let result;
    if (mode === "login") {
      result = await supabase.auth.signInWithPassword({ email, password });
    } else {
      result = await supabase.auth.signUp({ email, password });
      if (!result.error) setSuccess("Compte créé ! Vérifiez votre email pour confirmer.");
    }

    if (result.error) setError(result.error.message);
    setLoading(false);
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="login-brand">
          <div className="login-brand-icon">
            <i className="ti ti-building-store" aria-hidden="true" />
          </div>
          <h1 className="login-brand-name">StockOS</h1>
          <p className="login-brand-sub">Gestion commerciale</p>
        </div>

        <h2 className="login-title">
          {mode === "login" ? "Connexion à votre espace" : "Créer un compte"}
        </h2>

        <form onSubmit={handleSubmit} className="login-form">
          <div className="form-group">
            <label htmlFor="email">Adresse email</label>
            <div className="input-icon-wrap">
              <i className="ti ti-mail" aria-hidden="true" />
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="vous@exemple.com"
                required
                autoComplete="email"
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="password">Mot de passe</label>
            <div className="input-icon-wrap">
              <i className="ti ti-lock" aria-hidden="true" />
              <input
                id="password"
                type={showPw ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
                minLength={6}
                autoComplete={mode === "login" ? "current-password" : "new-password"}
              />
              <button type="button" className="pw-toggle" onClick={() => setShowPw(!showPw)} aria-label={showPw ? "Masquer" : "Afficher"}>
                <i className={`ti ${showPw ? "ti-eye-off" : "ti-eye"}`} aria-hidden="true" />
              </button>
            </div>
          </div>

          {error && (
            <div className="login-error">
              <i className="ti ti-alert-circle" aria-hidden="true" /> {error}
            </div>
          )}

          {success && (
            <div className="login-success">
              <i className="ti ti-circle-check" aria-hidden="true" /> {success}
            </div>
          )}

          <button type="submit" className="btn-primary login-submit" disabled={loading}>
            {loading
              ? <><i className="ti ti-loader-2 spin" aria-hidden="true" /> Connexion…</>
              : <><i className={`ti ${mode === "login" ? "ti-login" : "ti-user-plus"}`} aria-hidden="true" />
                  {mode === "login" ? "Se connecter" : "Créer le compte"}</>
            }
          </button>
        </form>

        <div className="login-switch">
          {mode === "login" ? (
            <>Pas encore de compte ?{" "}
              <button type="button" onClick={() => { setMode("register"); setError(""); setSuccess(""); }}>Créer un compte</button>
            </>
          ) : (
            <>Déjà un compte ?{" "}
              <button type="button" onClick={() => { setMode("login"); setError(""); setSuccess(""); }}>Se connecter</button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
