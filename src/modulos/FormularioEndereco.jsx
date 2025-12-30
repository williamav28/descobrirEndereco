import { useLocation } from "react-router-dom";
import { useNavigate } from "react-router-dom";

function FormularioEndereco() {
  const navigate = useNavigate();
  const location = useLocation();
  const dadosIniciais = location.state?.endereco;

  return (
    <div
      className="bg-slate-900 p-8 rounded-3xl border-2 border-indigo-500 
                    shadow-[0_0_20px_rgba(99,102,241,0.6),_inset_0_0_15px_rgba(99,102,241,0.3)] 
                    w-full max-w-md transition-all duration-500 hover:shadow-[0_0_35px_rgba(99,102,241,0.8)]"
    >
      <form className="flex flex-col gap-5">
        <label className="text-indigo-300 font-semibold text-sm uppercase tracking-widest ml-1">
          Cidade:
        </label>
        <input
          type="text"
          value={dadosIniciais?.localidade || ""}
          className="bg-slate-800 border-2 border-indigo-800 rounded-xl p-3 text-white text-2xl font-bold
                        focus:border-indigo-400 focus:ring-2 focus:ring-indigo-400/30 outline-none 
                        transition-all shadow-inner"
          readOnly
        />
        <label className="text-indigo-300 font-semibold text-sm uppercase tracking-widest ml-1">
          Estado:
        </label>
        <input
          type="text"
          value={dadosIniciais?.estado || ""}
          className="bg-slate-800 border-2 border-indigo-800 rounded-xl p-3 text-white text-2xl font-bold
                        focus:border-indigo-400 focus:ring-2 focus:ring-indigo-400/30 outline-none 
                        transition-all shadow-inner"
          readOnly
        />
        <label className="text-indigo-300 font-semibold text-sm uppercase tracking-widest ml-1">
          Bairro:
        </label>
        <input
          type="text"
          value={dadosIniciais?.bairro}
          className="bg-slate-800 border-2 border-indigo-800 rounded-xl p-3 text-white text-2xl font-bold
                        focus:border-indigo-400 focus:ring-2 focus:ring-indigo-400/30 outline-none 
                        transition-all shadow-inner"
          readOnly
        />
        <label className="text-indigo-300 font-semibold text-sm uppercase tracking-widest ml-1">
          Endereço:
        </label>
        <input
          type="text"
          value={dadosIniciais?.logradouro}
          className="bg-slate-800 border-2 border-indigo-800 rounded-xl p-3 text-white text-2xl font-bold
                        focus:border-indigo-400 focus:ring-2 focus:ring-indigo-400/30 outline-none 
                        transition-all shadow-inner"
          readOnly
        />
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="bg-indigo-600 hover:bg-indigo-500 text-white font-black py-3 rounded-xl 
                                shadow-[0_4px_15px_rgba(99,102,241,0.4)] active:scale-95 transition-all uppercase"
        >
          VOLTAR
        </button>
      </form>
    </div>
  );
}
export default FormularioEndereco;
