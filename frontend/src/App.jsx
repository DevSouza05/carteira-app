import { useEffect, useState } from "react";
import { api } from "./api";

export default function App() {
  const [user, setUser] = useState(null);
  const [valor, setValor] = useState("");

  useEffect(() => {
    api.get("/user/1").then(res => setUser(res.data));
  }, []);

  async function deposit() {
    const res = await api.post("/deposit", { id: 1, valor: Number(valor) });
    setUser(res.data.user);
    setValor("");
  }

  async function withdraw() {
    try {
      const res = await api.post("/withdraw", { id: 1, valor: Number(valor) });
      setUser(res.data.user);
      setValor("");
    } catch (error) {
      alert(error.response.data.msg);
    }
  }

  if (!user) return <p>Carregando...</p>;

  return (
    <div style={{ textAlign: "center", marginTop: 40 }}>
      <h2>Carteira do Usuário</h2>
      <p><strong>Nome:</strong> {user.nome}</p>
      <p><strong>Saldo:</strong> R$ {user.saldo}</p>
      <input
        type="number"
        placeholder="Valor"
        value={valor}
        onChange={e => setValor(e.target.value)}
      />
      <br/><br/>
      <button onClick={deposit}>Depositar</button>
      <button onClick={withdraw} style={{ marginLeft: 10 }}>Sacar</button>
    </div>
  );
}
