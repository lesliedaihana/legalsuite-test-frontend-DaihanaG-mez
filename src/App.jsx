import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [demandas, setDemandas] = useState([]);
  const [demandasFiltradas, setDemandasFiltradas] = useState([]);
  const [busqueda, setBusqueda] = useState('');
  const [filtros, setFiltros] = useState({ demandType: '', client: '', status: '' });
  const [modalFiltros, setModalFiltros] = useState(false);
  const [modalDetalle, setModalDetalle] = useState(null);
  const [menuAbierto, setMenuAbierto] = useState(false); // Nuevo estado para el menú hamburguesa

  useEffect(() => {
    fetch('http://localhost:3001/demands')
      .then(response => response.json())
      .then(data => {
        setDemandas(data);
        setDemandasFiltradas(data);
      })
      .catch(error => console.error('Error al cargar demandas:', error));
  }, []);

  useEffect(() => {
    let filtradas = demandas;
    if (busqueda) {
      filtradas = filtradas.filter(demanda =>
        demanda.name.toLowerCase().includes(busqueda.toLowerCase()) ||
        demanda.demandType.toLowerCase().includes(busqueda.toLowerCase()) ||
        demanda.client.toLowerCase().includes(busqueda.toLowerCase()) ||
        demanda.description.toLowerCase().includes(busqueda.toLowerCase())
      );
    }
    if (filtros.demandType) filtradas = filtradas.filter(d => d.demandType === filtros.demandType);
    if (filtros.client) filtradas = filtradas.filter(d => d.client === filtros.client);
    if (filtros.status) filtradas = filtradas.filter(d => d.status === filtros.status);
    setDemandasFiltradas(filtradas);
  }, [busqueda, demandas, filtros]);

  const mostrarDocumentos = (docs) => {
    return Array.isArray(docs) ? docs.map(doc => typeof doc === 'object' ? doc.name || 'Documento' : doc).join(', ') : 'Sin documentos';
  };

  const abrirModalFiltros = () => setModalFiltros(true);
  const cerrarModalFiltros = () => setModalFiltros(false);
  const aplicarFiltros = () => cerrarModalFiltros();
  const resetearFiltros = () => {
    setFiltros({ demandType: '', client: '', status: '' });
    cerrarModalFiltros();
  };

  const abrirDetalle = (demanda) => setModalDetalle(demanda);
  const cerrarDetalle = () => setModalDetalle(null);
  const toggleMenu = () => setMenuAbierto(!menuAbierto); // Función para abrir/cerrar el menú

  return (
    <div className="flex h-screen bg-gray-100 font-sans">
      {/* Botón hamburguesa para móvil/tablet */}
      <div className="lg:hidden p-4 bg-gray-900 text-white flex items-center justify-between fixed w-full z-50">
        <button onClick={toggleMenu} className="text-2xl focus:outline-none">
          ☰ {/* Ícono hamburguesa */}
        </button>
        <h1 className="text-xl font-bold">Demandas activas</h1>
      </div>

      {/* Menú lateral colapsable para móvil/tablet */}
      <div className={`fixed top-0 left-0 h-full bg-gray-900 text-white p-4 transform ${menuAbierto ? 'translate-x-0' : '-translate-x-full'} transition-transform duration-300 ease-in-out lg:hidden z-40 w-64`}>
        <button onClick={toggleMenu} className="text-2xl mb-4 focus:outline-none">
          ✕ {/* Ícono para cerrar */}
        </button>
        <div className="flex flex-col gap-4">
          <span>📋</span> {/* Placeholder para icono de demandas */}
          <span>⚙️</span> {/* Placeholder para icono de filtros */}
          <span>👤</span> {/* Placeholder para icono de perfil */}
        </div>
      </div>

      {/* Sidebar fijo para desktop */}
      <div className="w-16 bg-gray-900 text-white p-2 shadow-lg hidden lg:block fixed h-full overflow-y-auto">
        <div className="mb-4 text-center">
          ⭐ {/* Placeholder para logo */}
        </div>
        <div className="flex flex-col gap-4">
          <span>📋</span> {/* Placeholder para icono de demandas */}
          <span>⚙️</span> {/* Placeholder para icono de filtros */}
          <span>👤</span> {/* Placeholder para icono de perfil */}
        </div>
      </div>

      {/* Contenido principal - Ajuste para sidebar y menú */}
      <div className="flex-1 p-4 overflow-auto lg:ml-16 mt-16 lg:mt-0">
        {/* Barra superior para móvil/tablet (ajustada para no solaparse con el menú) */}
        <div className="lg:hidden mb-4">
          <div className="flex gap-2">
            <div className="relative w-1/2">
              <span className="absolute left-2 top-2 text-gray-500">🔍</span>
              <input
                type="text"
                placeholder="Buscar..."
                value={busqueda}
                onChange={(e) => setBusqueda(e.target.value)}
                className="w-full p-2 pl-8 border border-gray-300 rounded shadow-md focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>
            <button onClick={abrirModalFiltros} className="w-1/2 bg-green-500 text-white p-2 rounded hover:bg-green-600 flex items-center justify-center">
              ⚙️ Filtrar por
            </button>
          </div>
        </div>

        {/* Título y búsqueda para desktop */}
        <div className="hidden lg:block mb-4">
          <h1 className="text-2xl font-bold mb-2 text-gray-800">Demandas activas</h1>
          <div className="flex gap-2">
            <div className="relative w-1/2">
              <span className="absolute left-2 top-2 text-gray-500">🔍</span>
              <input
                type="text"
                placeholder="Buscar por nombre, tipo, cliente o descripción..."
                value={busqueda}
                onChange={(e) => setBusqueda(e.target.value)}
                className="w-full p-2 pl-8 border border-gray-300 rounded shadow-md focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>
            <button onClick={abrirModalFiltros} className="w-1/2 bg-green-500 text-white p-2 rounded hover:bg-green-600 flex items-center justify-center">
              ⚙️ Filtrar por
            </button>
          </div>
        </div>

        {demandas.length === 0 && <p className="text-center text-gray-500 mt-4">Cargando demandas...</p>}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {demandasFiltradas.map(demanda => (
            <div key={demanda.id} onClick={() => abrirDetalle(demanda)} className="bg-white border border-gray-200 rounded-lg p-4 shadow-md hover:shadow-lg transition-shadow cursor-pointer">
              <h2 className="text-lg font-semibold mb-2 text-gray-800">Demanda #{demanda.id}</h2>
              <span className="inline-block bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full mb-2">{demanda.demandType}</span>
              <p className="text-sm text-gray-600 mb-1"><strong>Cliente:</strong> {demanda.client}</p>
              <p className="text-sm text-gray-600 mb-2">{demanda.description.substring(0, 80)}...</p>
              <p className="text-sm">
                <strong>Estado:</strong>
                <span className={`px-2 py-1 rounded ${demanda.status === 'abierta' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                  {demanda.status}
                </span>
              </p>
              <p className="text-xs text-gray-500 mt-2"><strong>Documentos:</strong> {mostrarDocumentos(demanda.documents)}</p>
            </div>
          ))}
        </div>
        {demandasFiltradas.length === 0 && demandas.length > 0 && (
          <p className="text-center text-gray-500 mt-4">No hay demandas que coincidan con la búsqueda.</p>
        )}
      </div>

      {/* Modal de Filtros */}
      {modalFiltros && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md">
            <h2 className="text-lg font-semibold mb-4 text-gray-800">Filtros</h2>
            <select
              className="w-full p-2 mb-2 border border-gray-300 rounded"
              value={filtros.demandType}
              onChange={(e) => setFiltros({ ...filtros, demandType: e.target.value })}
            >
              <option value="">Tipo de Demanda</option>
              <option value="laboral">Laboral</option>
              <option value="civil">Civil</option>
              <option value="familia">Familia</option>
            </select>
            <select
              className="w-full p-2 mb-2 border border-gray-300 rounded"
              value={filtros.client}
              onChange={(e) => setFiltros({ ...filtros, client: e.target.value })}
            >
              <option value="">Cliente</option>
              <option value="Pedro Martínez García">Pedro Martínez García</option>
              <option value="Transportes del Norte S.A.S">Transportes del Norte S.A.S</option>
              <option value="Carlos Jiménez Ruiz">Carlos Jiménez Ruiz</option>
            </select>
            <select
              className="w-full p-2 mb-2 border border-gray-300 rounded"
              value={filtros.status}
              onChange={(e) => setFiltros({ ...filtros, status: e.target.value })}
            >
              <option value="">Estado</option>
              <option value="abierta">Abierta</option>
              <option value="cerrada">Cerrada</option>
            </select>
            <div className="flex justify-end gap-2 mt-4">
              <button onClick={resetearFiltros} className="bg-gray-500 text-white p-2 rounded hover:bg-gray-600">Resetear</button>
              <button onClick={aplicarFiltros} className="bg-green-500 text-white p-2 rounded hover:bg-green-600">Aplicar Filtros</button>
            </div>
          </div>
        </div>
      )}

      {/* Modal de Detalle */}
      {modalDetalle && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md">
            <h2 className="text-lg font-semibold mb-4 text-gray-800">Detalles - Demanda #{modalDetalle.id}</h2>
            <p><strong>Tipo:</strong> {modalDetalle.demandType}</p>
            <p><strong>Cliente:</strong> {modalDetalle.client}</p>
            <p><strong>Descripción:</strong> {modalDetalle.description}</p>
            <p><strong>Estado:</strong> {modalDetalle.status}</p>
            <p className="mt-2"><strong>Documentos:</strong> {mostrarDocumentos(modalDetalle.documents)}</p>
            <button onClick={cerrarDetalle} className="mt-4 bg-red-500 text-white p-2 rounded hover:bg-red-600">Cerrar</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;