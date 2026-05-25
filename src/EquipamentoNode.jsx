import React from 'react';
import { Handle, Position } from 'reactflow';

export default function EquipamentoNode({ data }) {
  return (
    <div style={{ background: 'white', border: '2px solid #333', borderRadius: '5px', padding: '10px', width: '200px', fontFamily: 'sans-serif' }}>
      <div style={{ fontWeight: 'bold', borderBottom: '1px solid #ccc', paddingBottom: '5px', marginBottom: '10px', textAlign: 'center' }}>
        {data.label}
      </div>
      
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px' }}>
        {/* Entradas (Esquerda) */}
        <div>
          {data.entradas.map((porta, i) => (
            <div key={i} style={{ position: 'relative', marginBottom: '8px' }}>
              <Handle type="target" position={Position.Left} id={`in-${porta.tipo}`} style={{ background: '#555' }} />
              <span style={{ marginLeft: '10px' }}>{porta.nome}</span>
            </div>
          ))}
        </div>
        
        {/* Saídas (Direita) */}
        <div style={{ textAlign: 'right' }}>
          {data.saidas.map((porta, i) => (
            <div key={i} style={{ position: 'relative', marginBottom: '8px' }}>
              <span style={{ marginRight: '10px' }}>{porta.nome}</span>
              <Handle type="source" position={Position.Right} id={`out-${porta.tipo}`} style={{ background: '#555' }} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}