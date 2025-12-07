/// <reference types="chrome" />

import { useState } from "react";
import toast from "react-hot-toast";
import "./app.css";
import checkeoLogo from "./assets/logo.svg";

function App() {
  const [mode, setMode] = useState<"scam" | "fact-check">("scam");
  const [text, setText] = useState("");
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  async function analyze() {
    if (!text.trim()) {
      toast.error("Veuillez entrer un texte.");
      return;
    }

    setLoading(true);
    setResult(null);

    const url =
      mode === "scam"
        ? "http://localhost:5000/api/ai/analyze-text-gemini"
        : "http://localhost:5000/api/ai/fact-check";

    try {
      const token = localStorage.getItem("token");
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
         },
        body: JSON.stringify({ text }),
      });

      const data = await res.json();
      setResult(data.data);

      if (mode === "scam") {
        if (data.data.riskLevel === "high" || data.data.riskScore > 80) {
          toast.error("⚠️ Arnaque détectée !");
        } else {
          toast.success("Aucune arnaque détectée.");
        }
      } else {
        toast.success("Analyse factuelle terminée.");
      }
    } catch (error) {
      toast.error("Erreur de connexion à l'API.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="container">

      {/* HEADER */}
      <div className="header">
        <img src={checkeoLogo} alt="Checkeo" />
        <h1 className="header-title">Checkeo – Analyse Anti-Arnaque</h1>
      </div>

      {/* SELECT MODE */}
      <div className="select-mode-container">
        <select
          className="select-mode"
          value={mode}
          onChange={(e) => setMode(e.target.value as "scam" | "fact-check")}
        >
          <option value="scam">Arnaque</option>
          <option value="fact-check">Faux contenu</option>
        </select>
      </div>

      {/* INPUT */}
      <textarea
        placeholder={
          mode === "scam"
            ? "Collez un message suspect ici..."
            : "Collez une affirmation à vérifier..."
        }
        value={text}
        onChange={(e) => setText(e.target.value)}
        className="textarea"
      />

      {/* BUTTON */}
      <button onClick={analyze} disabled={loading} className="button">
        {loading ? "Analyse en cours..." : "Analyser le texte"}
      </button>

      {/* RESULT */}
      {result && (
        <div className="result-box">

          {/* MODE 1 : SCAM ANALYSIS — DESIGN 100% CONSERVÉ */}
          {mode === "scam" && (
            <>
              <p className="section-title">
                {result.riskLevel === "high" ? "🔥" : "🟢"} Risque :
                {" "}{result.riskLevel.toUpperCase()} ({result.riskScore}%)
              </p>

              {/* Alerts */}
              <div>
                <p className="section-title alert-title">⚠️ Alertes détectées :</p>
                <ul>
                  {result.alerts?.map((alert: string, i: number) => (
                    <li key={i}>{alert}</li>
                  ))}
                </ul>
              </div>

              {/* Actions */}
              <div>
                <p className="section-title action-title">🚫 À NE PAS FAIRE :</p>
                <ul>
                  {result.actions?.map((a: string, i: number) => (
                    <li key={i}>{a}</li>
                  ))}
                </ul>
              </div>

              {/* DETAILS */}
              <div>
                <p className="section-title deep-title">🕵️ Analyse approfondie :</p>

                {result.details.scamSchemes && (
                  <>
                    <p className="section-title">Schémas d’arnaque :</p>
                    <ul>
                      {result.details.scamSchemes.map((s: string, i: number) => (
                        <li key={i}>{s}</li>
                      ))}
                    </ul>
                  </>
                )}

                {result.details.manipulationTechniques && (
                  <>
                    <p className="section-title">Techniques de manipulation :</p>
                    <ul>
                      {result.details.manipulationTechniques.map((m: string, i: number) => (
                        <li key={i}>{m}</li>
                      ))}
                    </ul>
                  </>
                )}

                {result.details.suspiciousStructure && (
                  <>
                    <p className="section-title">Structure suspecte :</p>
                    <ul>
                      {result.details.suspiciousStructure.map((s: string, i: number) => (
                        <li key={i}>{s}</li>
                      ))}
                    </ul>
                  </>
                )}

                <p style={{ fontSize: "11px", opacity: 0.6 }}>
                  🧠 Analyse IA : {result.details.aiGenerated ? "Oui" : "Non"}
                </p>
              </div>
            </>
          )}

          {/* MODE 2 : FACT-CHECK — AJOUTÉ SANS MODIFIER TON DESIGN */}
          {mode === "fact-check" && (
            <>
              <p className="section-title deep-title">📘 Analyse factuelle</p>

              {result.claims?.map((claim: any, i: number) => (
                <div key={i} style={{ marginBottom: "12px" }}>
                  <p style={{ fontStyle: "italic", opacity: 0.8 }}>
                    “{claim.text}”
                  </p>

                  <p>
                    Statut :{" "}
                    <span
                      style={{
                        color:
                          claim.status === "Fausse" ? "#ff5555" : "#7cff7c",
                        fontWeight: "bold",
                      }}
                    >
                      {claim.status}
                    </span>
                  </p>

                  <p style={{ opacity: 0.85 }}>{claim.explanation}</p>

                  <p className="section-title" style={{ marginTop: "6px" }}>
                    Sources :
                  </p>
                  <ul>
                    {claim.sources.map((src: string, i: number) => (
                      <li key={i}>
                        <a
                          href={src}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{ color: "#4da7ff" }}
                        >
                          📎 {src.slice(0, 60)}...
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}

              {result.educationalContext && (
                <p style={{ fontSize: "13px", opacity: 0.75 }}>
                  📚 Contexte :<br /> {result.educationalContext}
                </p>
              )}
            </>
          )}
        </div>
      )}
    </div>
  );
}

export default App;
