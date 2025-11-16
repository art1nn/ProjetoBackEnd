import React, { useEffect, useState } from 'react';
import { getBairros } from '../services/bairro';
import { listFreelances } from '../services/freelance';

export default function Bairros() {
  const [bairros, setBairros] = useState([]);
  const [expanded, setExpanded] = useState({});
  const [freelancesByBairro, setFreelancesByBairro] = useState({});
  const [filteredFreelances, setFilteredFreelances] = useState({});
  
  // Filtros
  const [searchTitle, setSearchTitle] = useState('');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [bairrosLoaded, setBairrosLoaded] = useState(new Set());

  useEffect(() => {
    async function load() {
      const b = await getBairros();
      setBairros(b);
    }
    load();
  }, []);

  // Carrega freelances apenas quando usuário expande um bairro
  useEffect(() => {
    const loadExpandedBairros = async () => {
      for (const bairroId of Object.keys(expanded)) {
        if (expanded[bairroId] && !bairrosLoaded.has(parseInt(bairroId))) {
          const list = await listFreelances({ bairro_id: parseInt(bairroId) });
          setFreelancesByBairro(prev => ({ ...prev, [bairroId]: list }));
          setBairrosLoaded(prev => new Set([...prev, parseInt(bairroId)]));
        }
      }
    };
    loadExpandedBairros();
  }, [expanded, bairrosLoaded]);

  const applyFilters = (bairroId) => {
    const freelances = freelancesByBairro[bairroId] || [];
    let result = freelances;

    if (searchTitle.trim()) {
      result = result.filter(f => f.title.toLowerCase().includes(searchTitle.toLowerCase()));
    }

    if (minPrice !== '') {
      result = result.filter(f => f.price >= parseFloat(minPrice));
    }

    if (maxPrice !== '') {
      result = result.filter(f => f.price <= parseFloat(maxPrice));
    }

    setFilteredFreelances(prev => ({ ...prev, [bairroId]: result }));
  };


  useEffect(() => {
    Object.keys(freelancesByBairro).forEach(id => {
      applyFilters(parseInt(id));
    });
  }, [searchTitle, minPrice, maxPrice, freelancesByBairro]);

  const toggle = (id) => {
    setExpanded(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const handleFilterChange = () => {

  };

  const handleSearch = async () => {

    for (const b of bairros) {
      if (!bairrosLoaded.has(b.id)) {
        const list = await listFreelances({ bairro_id: b.id });
        setFreelancesByBairro(prev => ({ ...prev, [b.id]: list }));
        setBairrosLoaded(prev => new Set([...prev, b.id]));
      }
    }
   
    Object.keys(freelancesByBairro).forEach(id => {
      applyFilters(parseInt(id));
    });
  };

  const hasMatchingFreelances = (bairroId) => {
    const filtered = filteredFreelances[bairroId] || [];
    return filtered.length > 0;
  };

  const filterStyle = {
    background: '#f5f5f5',
    padding: 16,
    borderRadius: 6,
    marginBottom: 20,
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: 12
  };

  const inputStyle = {
    padding: '8px 10px',
    border: '1px solid #ddd',
    borderRadius: 4,
    width: '100%',
    boxSizing: 'border-box'
  };

  const labelStyle = {
    fontSize: 12,
    fontWeight: 600,
    color: '#333',
    marginBottom: 4,
    display: 'block'
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>Bairros</h1>
      <p>Filtrar serviços por bairro, nome e preço.</p>
      
      {}
      <div style={filterStyle}>
        <div>
          <label style={labelStyle}>Pesquisar Serviço</label>
          <input 
            type="text" 
            placeholder="Nome do serviço" 
            value={searchTitle} 
            onChange={(e) => setSearchTitle(e.target.value)}
            style={inputStyle}
          />
        </div>
        <div>
          <label style={labelStyle}>Preço Mínimo (R$)</label>
          <input 
            type="number" 
            placeholder="0" 
            value={minPrice} 
            onChange={(e) => setMinPrice(e.target.value)}
            style={inputStyle}
          />
        </div>
        <div>
          <label style={labelStyle}>Preço Máximo (R$)</label>
          <input 
            type="number" 
            placeholder="Sem limite" 
            value={maxPrice} 
            onChange={(e) => setMaxPrice(e.target.value)}
            style={inputStyle}
          />
        </div>
        <div style={{ display: 'flex', alignItems: 'flex-end' }}>
          <button 
            onClick={handleSearch}
            style={{
              padding: '8px 16px',
              background: '#007bff',
              color: '#fff',
              border: 'none',
              borderRadius: 4,
              cursor: 'pointer',
              fontSize: 16,
              fontWeight: 600,
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              width: '100%',
              justifyContent: 'center'
            }}
          >
            🔍 Buscar
          </button>
        </div>
      </div>

      {}
      <div style={{ display: 'grid', gap: 10 }}>
        {bairros.map(b => {
          const hasActiveFilters = searchTitle.trim() || minPrice !== '' || maxPrice !== '';
          const hasMatches = hasMatchingFreelances(b.id);
          
          // Se há filtros ativos e este bairro não tem correspondências, esconde
          if (hasActiveFilters && !hasMatches) {
            return null;
          }

          return (
            <div key={b.id} style={{ background: '#fff', padding: 12, borderRadius: 6, boxShadow: '0 4px 12px rgba(0,0,0,0.06)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer' }} onClick={() => toggle(b.id)}>
                <strong>{b.nome}</strong>
                <span style={{ fontSize: 20, transform: expanded[b.id] ? 'rotate(90deg)' : 'rotate(0deg)', transition: 'transform 0.3s' }}>▶</span>
              </div>
              {expanded[b.id] && (
                <div style={{ marginTop: 10 }}>
                  {filteredFreelances[b.id] && filteredFreelances[b.id].length > 0 ? (
                    filteredFreelances[b.id].map(f => (
                      <div key={f.id} style={{ padding: 8, borderBottom: '1px solid #eee' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                          <div>
                            <div style={{ fontWeight: 600 }}>{f.title}</div>
                            <div style={{ fontSize: 13, color: '#666' }}>{f.description}</div>
                          </div>
                          <div style={{ textAlign: 'right' }}>
                            <div style={{ fontWeight: 700 }}>{f.price != null ? `R$ ${f.price}` : '-'}</div>
                            <div style={{ fontSize: 12, color: '#888' }}>{f.user_name || f.worker_name || ''}</div>
                          </div>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div style={{ color: '#666' }}>Nenhum freelance encontrado com os filtros aplicados.</div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
