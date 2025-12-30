import { useState } from "react";
import { useNavigate } from "react-router-dom";

function BuscaCep() {
  const [cep, setCep] = useState("");
  const navigate = useNavigate();

  const buscar = async (e) => {
    e.preventDefault();
    console.log("Iniciando busca para o CEP:", cep);

    try {
      const response = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
      const data = await response.json();
      console.log("Dados recebidos da API:", data);

      if (data.erro) {
        alert("CEP não encontrado!");
      } else {
        console.log("Redirecionando para /cadastro...");
        navigate("/cadastro", { state: { endereco: data } });
      }
    } catch (error) {
      console.error("Erro na requisição:", error);
    }
  };

  return (
    <div
      className="bg-slate-900 p-8 rounded-3xl border-2 border-indigo-500 
                    shadow-[0_0_20px_rgba(99,102,241,0.6),_inset_0_0_15px_rgba(99,102,241,0.3)] 
                    w-full max-w-md transition-all duration-500 hover:shadow-[0_0_35px_rgba(99,102,241,0.8)]"
    >
      <form className="flex flex-col gap-5">
        <label
          htmlFor="cep"
          className="text-indigo-300 font-semibold text-sm uppercase tracking-widest ml-1"
        >
          CEP:
        </label>

        <input
          type="text"
          id="cep"
          name="cep"
          placeholder="00000-000"
          onChange={(e) => setCep(e.target.value)}
          className="bg-slate-800 border-2 border-indigo-800 rounded-xl p-3 text-white text-2xl font-bold
                        focus:border-indigo-400 focus:ring-2 focus:ring-indigo-400/30 outline-none 
                        transition-all shadow-inner"
        />

        <button
          type="submit"
          onClick={(e) => buscar(e)}
          className="bg-indigo-600 hover:bg-indigo-500 text-white font-black py-3 rounded-xl 
                                shadow-[0_4px_15px_rgba(99,102,241,0.4)] active:scale-95 transition-all uppercase"
        >
          Consultar
        </button>
      </form>
    </div>
  );
}
export default BuscaCep;
