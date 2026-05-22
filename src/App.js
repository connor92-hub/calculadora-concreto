import { useState } from "react";

function App() {
  const [menu, setMenu] = useState("inicio");

  // ================= ESTADOS =================
  const [tipoLosa, setTipoLosa] = useState("maciza");
  const [largo, setLargo] = useState("");
  const [ancho, setAncho] = useState("");
  const [espesor, setEspesor] = useState("");
  const [desperdicio, setDesperdicio] = useState(7);

  const [vigas, setVigas] = useState([{ largo: "", ancho: "", alto: "" }]);
  const [coronas, setCoronas] = useState([{ largo: "", ancho: "", alto: "" }]);
  const [nervaduras, setNervaduras] = useState([{ largo: "", ancho: "", alto: "" }]);
  const [columnas, setColumnas] = useState([{ ancho: "", largo: "", altura: "" }]);
  const [zapatas, setZapatas] = useState([{ largo: "", ancho: "", alto: "" }]);

  const [resultado, setResultado] = useState(null);

  // ================= NUEVO CÁLCULO =================
  const nuevoCalculo = () => {
    setLargo("");
    setAncho("");
    setEspesor("");
    setVigas([{ largo: "", ancho: "", alto: "" }]);
    setCoronas([{ largo: "", ancho: "", alto: "" }]);
    setNervaduras([{ largo: "", ancho: "", alto: "" }]);
    setColumnas([{ ancho: "", largo: "", altura: "" }]);
    setZapatas([{ largo: "", ancho: "", alto: "" }]);
    setResultado(null);
  };

  // ================= AGREGAR =================
  const agregarViga = () => setVigas([...vigas, { largo: "", ancho: "", alto: "" }]);
  const agregarCorona = () => setCoronas([...coronas, { largo: "", ancho: "", alto: "" }]);
  const agregarNervadura = () => setNervaduras([...nervaduras, { largo: "", ancho: "", alto: "" }]);
  const agregarColumna = () => setColumnas([...columnas, { ancho: "", largo: "", altura: "" }]);
  const agregarZapata = () => setZapatas([...zapatas, { largo: "", ancho: "", alto: "" }]);

  // ================= ACTUALIZAR (Función única) =================
  const actualizar = (setter, index, campo, valor) => {
    setter(prev => {
      const nuevas = [...prev];
      nuevas[index][campo] = valor;
      return nuevas;
    });
  };

  // ================= CALCULAR =================
  const calcular = () => {
    // Losa
    let volumenLosa = 0;
    if (tipoLosa === "maciza") {
      volumenLosa = parseFloat(largo || 0) * parseFloat(ancho || 0) * (parseFloat(espesor || 0) / 100);
    } else {
      volumenLosa = parseFloat(largo || 0) * parseFloat(ancho || 0) * 0.05;
    }

    // Vigas, Coronas, Nervaduras
    const volumenVigas = vigas.reduce((acc, v) => acc + parseFloat(v.largo || 0) * (parseFloat(v.ancho || 0) / 100) * (parseFloat(v.alto || 0) / 100), 0);
    const volumenCoronas = coronas.reduce((acc, c) => acc + parseFloat(c.largo || 0) * (parseFloat(c.ancho || 0) / 100) * (parseFloat(c.alto || 0) / 100), 0);
    const volumenNervaduras = nervaduras.reduce((acc, n) => acc + parseFloat(n.largo || 0) * (parseFloat(n.ancho || 0) / 100) * (parseFloat(n.alto || 0) / 100), 0);

    // Columnas
    const volumenColumnas = columnas.reduce((acc, c) => acc + (parseFloat(c.ancho || 0) / 100) * (parseFloat(c.largo || 0) / 100) * parseFloat(c.altura || 0), 0);

    // Zapatas
    const volumenZapatas = zapatas.reduce((acc, z) => acc + (parseFloat(z.largo || 0) / 100) * (parseFloat(z.ancho || 0) / 100) * (parseFloat(z.alto || 0) / 100), 0);

    const volumenTotal = volumenLosa + volumenVigas + volumenCoronas + volumenNervaduras + volumenColumnas + volumenZapatas;
    const volumenFinal = volumenTotal * (1 + desperdicio / 100);

    setResultado({
      volumenFinal: volumenFinal.toFixed(2),
      bolsasCemento: (volumenFinal * 7).toFixed(0),
      arena: (volumenFinal * 0.56).toFixed(2),
      piedrin: (volumenFinal * 0.84).toFixed(2),
      agua: (volumenFinal * 180).toFixed(0),
    });
  };

  const inputClass = "w-full p-4 rounded-2xl bg-gray-800/80 border border-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-300";
  const botonClass = "bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 active:scale-95 transition-all duration-300 text-white font-bold px-6 py-4 rounded-2xl shadow-lg";

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-black text-white p-4 md:p-8">
      <h1 className="text-4xl md:text-5xl font-extrabold text-center mb-10 tracking-wide">
        🧱 Calculadora de Concreto
      </h1>

      <div className="max-w-7xl mx-auto bg-gray-900/70 backdrop-blur-lg border border-gray-700 shadow-2xl p-6 md:p-10 rounded-3xl">

        {/* ================= MENÚ PRINCIPAL ================= */}
        {menu === "inicio" && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <button 
              onClick={() => setMenu("losa")} 
              className={`${botonClass} h-52 text-2xl md:text-3xl flex flex-col items-center justify-center gap-3 hover:scale-105`}
            >
              🏗️ LOSA + ESTRUCTURA
            </button>
            <button 
              onClick={() => setMenu("columnas")} 
              className={`${botonClass} h-52 text-2xl md:text-3xl flex flex-col items-center justify-center gap-3 hover:scale-105`}
            >
              🏛️ COLUMNAS
            </button>
            <button 
              onClick={() => setMenu("zapatas")} 
              className={`${botonClass} h-52 text-2xl md:text-3xl flex flex-col items-center justify-center gap-3 hover:scale-105`}
            >
              🧱 ZAPATAS
            </button>
          </div>
        )}

        {/* ================= LOSA ================= */}
        {menu === "losa" && (
          <div className="space-y-10">
            <h2 className="text-3xl font-bold text-center">Losa + Estructura</h2>

            <div>
              <h3 className="text-xl font-semibold mb-3">Tipo de Losa</h3>
              <select className={inputClass} value={tipoLosa} onChange={(e) => setTipoLosa(e.target.value)}>
                <option value="maciza">Losa Maciza</option>
                <option value="prefabricada">Losa Prefabricada</option>
              </select>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-3">Dimensiones de la Losa</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <input className={inputClass} placeholder="Largo (m)" value={largo} onChange={(e) => setLargo(e.target.value)} />
                <input className={inputClass} placeholder="Ancho (m)" value={ancho} onChange={(e) => setAncho(e.target.value)} />
                <input className={inputClass} placeholder="Espesor (cm)" value={espesor} onChange={(e) => setEspesor(e.target.value)} />
              </div>
            </div>

            {/* Vigas */}
            <div>
              <h3 className="text-xl font-semibold mb-4">Vigas</h3>
              {vigas.map((v, i) => (
                <div key={i} className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                  <input className={inputClass} placeholder="Largo (m)" value={v.largo} onChange={(e) => actualizar(setVigas, i, "largo", e.target.value)} />
                  <input className={inputClass} placeholder="Ancho (cm)" value={v.ancho} onChange={(e) => actualizar(setVigas, i, "ancho", e.target.value)} />
                  <input className={inputClass} placeholder="Alto (cm)" value={v.alto} onChange={(e) => actualizar(setVigas, i, "alto", e.target.value)} />
                </div>
              ))}
              <button onClick={agregarViga} className={botonClass}>+ Agregar Viga</button>
            </div>

            {/* Coronas */}
            <div>
              <h3 className="text-xl font-semibold mb-4">Coronas</h3>
              {coronas.map((c, i) => (
                <div key={i} className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                  <input className={inputClass} placeholder="Largo (m)" value={c.largo} onChange={(e) => actualizar(setCoronas, i, "largo", e.target.value)} />
                  <input className={inputClass} placeholder="Ancho (cm)" value={c.ancho} onChange={(e) => actualizar(setCoronas, i, "ancho", e.target.value)} />
                  <input className={inputClass} placeholder="Alto (cm)" value={c.alto} onChange={(e) => actualizar(setCoronas, i, "alto", e.target.value)} />
                </div>
              ))}
              <button onClick={agregarCorona} className={botonClass}>+ Agregar Corona</button>
            </div>

            {/* Nervaduras */}
            <div>
              <h3 className="text-xl font-semibold mb-4">Nervaduras</h3>
              {nervaduras.map((n, i) => (
                <div key={i} className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                  <input className={inputClass} placeholder="Largo (m)" value={n.largo} onChange={(e) => actualizar(setNervaduras, i, "largo", e.target.value)} />
                  <input className={inputClass} placeholder="Ancho (cm)" value={n.ancho} onChange={(e) => actualizar(setNervaduras, i, "ancho", e.target.value)} />
                  <input className={inputClass} placeholder="Alto (cm)" value={n.alto} onChange={(e) => actualizar(setNervaduras, i, "alto", e.target.value)} />
                </div>
              ))}
              <button onClick={agregarNervadura} className={botonClass}>+ Agregar Nervadura</button>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-3">Desperdicio</h3>
              <select className={inputClass} value={desperdicio} onChange={(e) => setDesperdicio(parseInt(e.target.value))}>
                {[...Array(16)].map((_, i) => (
                  <option key={i} value={i}>{i}%</option>
                ))}
              </select>
            </div>

            <button onClick={calcular} className={`${botonClass} w-full text-xl py-5`}>Calcular Todo</button>
          </div>
        )}

        {/* ================= COLUMNAS ================= */}
        {menu === "columnas" && (
          <div className="space-y-8">
            <h2 className="text-3xl font-bold text-center">Columnas</h2>
            {columnas.map((col, i) => (
              <div key={i} className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <input className={inputClass} placeholder="Ancho (cm)" value={col.ancho} onChange={(e) => actualizar(setColumnas, i, "ancho", e.target.value)} />
                <input className={inputClass} placeholder="Largo (cm)" value={col.largo} onChange={(e) => actualizar(setColumnas, i, "largo", e.target.value)} />
                <input className={inputClass} placeholder="Altura (m)" value={col.altura} onChange={(e) => actualizar(setColumnas, i, "altura", e.target.value)} />
              </div>
            ))}
            <button onClick={agregarColumna} className={botonClass}>+ Agregar Columna</button>
            <button onClick={calcular} className={`${botonClass} w-full mt-6`}>Calcular</button>
          </div>
        )}

        {/* ================= ZAPATAS ================= */}
        {menu === "zapatas" && (
          <div className="space-y-8">
            <h2 className="text-3xl font-bold text-center">Zapatas</h2>
            {zapatas.map((zap, i) => (
              <div key={i} className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <input className={inputClass} placeholder="Largo (cm)" value={zap.largo} onChange={(e) => actualizar(setZapatas, i, "largo", e.target.value)} />
                <input className={inputClass} placeholder="Ancho (cm)" value={zap.ancho} onChange={(e) => actualizar(setZapatas, i, "ancho", e.target.value)} />
                <input className={inputClass} placeholder="Alto (cm)" value={zap.alto} onChange={(e) => actualizar(setZapatas, i, "alto", e.target.value)} />
              </div>
            ))}
            <button onClick={agregarZapata} className={botonClass}>+ Agregar Zapata</button>
            <button onClick={calcular} className={`${botonClass} w-full mt-6`}>Calcular</button>
          </div>
        )}

        {/* Botón Volver */}
        {menu !== "inicio" && (
          <button 
            onClick={() => setMenu("inicio")}
            className="mt-8 text-blue-400 hover:text-blue-500 text-lg font-medium"
          >
            ← Volver al Menú Principal
          </button>
        )}
      </div>

      {/* ================= RESULTADOS ================= */}
      {resultado && (
        <div className="max-w-7xl mx-auto mt-12 bg-emerald-900/90 backdrop-blur-lg border border-emerald-700 p-8 md:p-12 rounded-3xl shadow-2xl">
          <h2 className="text-4xl font-bold text-center mb-10">📊 Resultados del Cálculo</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            <div className="bg-black/30 p-6 rounded-2xl text-center">
              <p className="text-emerald-400 text-4xl font-bold">{resultado.volumenFinal}</p>
              <p className="text-gray-400 mt-2">Volumen Final (m³)</p>
            </div>
            <div className="bg-black/30 p-6 rounded-2xl text-center">
              <p className="text-4xl font-bold">{resultado.bolsasCemento}</p>
              <p className="text-gray-400 mt-2">Bolsas de Cemento</p>
            </div>
            <div className="bg-black/30 p-6 rounded-2xl text-center">
              <p className="text-4xl font-bold">{resultado.arena}</p>
              <p className="text-gray-400 mt-2">Arena (m³)</p>
            </div>
            <div className="bg-black/30 p-6 rounded-2xl text-center">
              <p className="text-4xl font-bold">{resultado.piedrin}</p>
              <p className="text-gray-400 mt-2">Piedrín (m³)</p>
            </div>
            <div className="bg-black/30 p-6 rounded-2xl text-center">
              <p className="text-4xl font-bold">{resultado.agua}</p>
              <p className="text-gray-400 mt-2">Agua (Litros)</p>
            </div>
          </div>

          <button 
            onClick={nuevoCalculo}
            className="mt-10 w-full bg-white text-black font-bold py-5 rounded-2xl text-xl hover:bg-gray-200 transition"
          >
            Nueva Cálculo
          </button>
        </div>
      )}
    </div>
  );
}

export default App;