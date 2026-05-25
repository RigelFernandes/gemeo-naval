import React, { useState, useCallback } from 'react';
import ReactFlow, { addEdge, Background, Controls, applyNodeChanges, applyEdgeChanges, MiniMap } from 'reactflow';
import 'reactflow/dist/style.css';
import EquipamentoNode from './EquipamentoNode';
import { DICIONARIO, validarConexao, obterCabo } from './regras';

const nodeTypes = { equipamento: EquipamentoNode };

export default function App() {
  const [nodes, setNodes] = useState([]);
  const [edges, setEdges] = useState([]);

  const onNodesChange = useCallback((changes) => setNodes((nds) => applyNodeChanges(changes, nds)), []);
  const onEdgesChange = useCallback((changes) => setEdges((eds) => applyEdgeChanges(changes, eds)), []);

  const onConnect = useCallback((connection) => {
    // Extrai o tipo de sinal da porta (ex: out-115VAC -> 115VAC)
    const tipoFonte = connection.sourceHandle.replace('out-', '');
    const tipoAlvo = connection.targetHandle.replace('in-', '');

    if (validarConexao(tipoFonte, tipoAlvo)) {
      const edge = { 
        ...connection, 
        id: `e-${connection.source}-${connection.target}`,
        type: 'smoothstep', // Linha ortogonal suave nativa (não quebra)
        label: obterCabo(tipoFonte), // Coloca a especificação do cabo
        labelBgPadding: [8, 4],
        labelBgBorderRadius: 4,
        labelBgStyle: { fill: '#FFCC00', color: '#000', fillOpacity: 0.9 },
        style: { stroke: '#333', strokeWidth: 2 }
      };
      setEdges((eds) => addEdge(edge, eds));
    } else {
      alert(`Erro: Sinal incompatível (${tipoFonte} não liga em ${tipoAlvo})`);
    }
  }, []);

  const adicionarEquipamento = (tipo) => {
    let novoNo = { id: `node-${Date.now()}`, type: 'equipamento', position: { x: 50, y: 50 }, data: {} };

    if (tipo === 'quadro') {
      novoNo.data = { label: 'Quadro de Distribuição', entradas: [], saidas: [{ nome: '115VAC Out', tipo: DICIONARIO.SINAIS.PWR_115 }] };
    } else if (tipo === 'ds8510') {
      novoNo.data = { 
        label: 'DS-8510 Distribuidor', 
        entradas: [{ nome: '115VAC In', tipo: DICIONARIO.SINAIS.PWR_115 }], 
        saidas: [
          { nome: '12VDC Out', tipo: DICIONARIO.SINAIS.PWR_12 },
          { nome: 'NMEA Tx', tipo: DICIONARIO.SINAIS.DATA_NMEA }
        ] 
      };
    } else if (tipo === 'radar') {
      novoNo.data = { 
        label: 'Radar Furuno', 
        entradas: [
          { nome: '115VAC In', tipo: DICIONARIO.SINAIS.PWR_115 },
          { nome: 'NMEA Rx', tipo: DICIONARIO.SINAIS.DATA_NMEA }
        ], 
        saidas: [] 
      };
    }
    setNodes((nds) => [...nds, novoNo]);
  };

  return (
    <div style={{ height: '100vh', display: 'flex', flexDirection: 'column', fontFamily: 'sans-serif' }}>
      <div style={{ padding: '15px', background: '#1a1a2e', color: 'white', display: 'flex', gap: '10px' }}>
        <b>Biblioteca:</b>
        <button onClick={() => adicionarEquipamento('quadro')}>+ Quadro 115VAC</button>
        <button onClick={() => adicionarEquipamento('ds8510')}>+ DS-8510</button>
        <button onClick={() => adicionarEquipamento('radar')}>+ Radar</button>
      </div>
      
      <div style={{ flex: 1 }}>
        <ReactFlow nodes={nodes} edges={edges} onNodesChange={onNodesChange} onEdgesChange={onEdgesChange} onConnect={onConnect} nodeTypes={nodeTypes} fitView>
          <Background color="#aaa" gap={16} />
          <Controls />
          <MiniMap />
        </ReactFlow>
      </div>
    </div>
  );
}