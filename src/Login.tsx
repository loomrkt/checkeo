import { useState } from "react";
import toast from "react-hot-toast";
import { loginUser } from "./services/auth";
import checkeoLogo from "./assets/logo.svg";
import "./login.css"; // assure-toi que ça importe bien les styles

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: any) {
    e.preventDefault();

    if (!email || !password) {
      toast.error("Veuillez remplir tous les champs.");
      return;
    }

    setLoading(true);

    try {
      const res = await loginUser({ email, password });

      localStorage.setItem("token", res.data.token);

      toast.success("Connexion réussie !");
      window.location.reload();
    } catch (err: any) {
      toast.error(err.message || "Erreur lors de la connexion");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="login-container">
      {/* HEADER */}
      <div className="login-header">
        <img src={checkeoLogo} alt="Checkeo" />
        <h1 className="login-title">Se connecter à Checkeo</h1>
        <p className="login-subtitle">
          Entrez vos identifiants pour accéder à l’analyse.
        </p>
      </div>

      {/* FORM */}
      <form onSubmit={handleSubmit} className="login-form">

        {/* Email */}
        <div className="login-field">
          <label className="login-label">Email</label>
          <input
            type="email"
            placeholder="m@example.com"
            className="login-input"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        {/* Password */}
        <div className="login-field">
          <label className="login-label">Mot de passe</label>
          <input
            type="password"
            placeholder="Votre mot de passe"
            className="login-input"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        {/* Submit Button */}
        <button type="submit" disabled={loading} className="login-button">
          {loading ? "Connexion..." : "Se connecter"}
        </button>
      </form>

      {/* FOOTER */}
      <p className="login-footer">
        Pour s'inscrire veuillez vous rendre sur le site
      </p>
    </div>
  );
}
