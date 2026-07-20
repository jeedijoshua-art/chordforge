import { useCallback, useRef } from 'react';
import {
  ReactFlow,
  MiniMap,
  Background,
  Controls,
  BackgroundVariant,
  ReactFlowProvider,
  useReactFlow,
  SelectionMode,
  NodeTypes,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';

import HarmonyBlockNode from './HarmonyBlockNode';
import { useChordStore } from '../../store/useChordStore';

const nodeTypes: NodeTypes = {
  harmonyBlock: HarmonyBlockNode,
};

function Flow() {
  const {
    nodes,
    edges,
    onNodesChange,
    onEdgesChange,
    onConnect,
    addNode,
    setSelectedNodeId,
    playbackNodeId,
  } = useChordStore();

  const reactFlowWrapper = useRef<HTMLDivElement>(null);
  const { screenToFlowPosition } = useReactFlow();

  const onDragOver = useCallback((event: React.DragEvent) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  const onDrop = useCallback(
    (event: React.DragEvent) => {
      event.preventDefault();

      const type = event.dataTransfer.getData('application/reactflow');
      if (typeof type === 'undefined' || !type) {
        return;
      }

      const rawData = event.dataTransfer.getData('application/chordData');
      if (!rawData) return;
      const data = JSON.parse(rawData);

      // Get position
      const position = screenToFlowPosition({
        x: event.clientX,
        y: event.clientY,
      });

      const newNode = {
        id: `node-${Date.now()}`,
        type,
        position,
        data,
      };

      addNode(newNode);
    },
    [screenToFlowPosition, addNode]
  );

  const activeEdges = edges.map(edge => {
    if (edge.source === playbackNodeId) {
      return {
        ...edge,
        animated: true,
        style: { ...edge.style, stroke: 'url(#edge-gradient)', strokeWidth: 3, filter: 'drop-shadow(0 0 8px rgba(175, 210, 250, 0.8))' }
      };
    }
    return edge;
  });

  return (
    <div className="w-full h-full relative" ref={reactFlowWrapper}>
      <ReactFlow
        nodes={nodes}
        edges={activeEdges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        nodeTypes={nodeTypes}
        onDragOver={onDragOver}
        onDrop={onDrop}
        onSelectionChange={useCallback((params: { nodes: any[] }) => {
          if (params.nodes.length === 1) {
            setSelectedNodeId(params.nodes[0].id);
          } else {
            setSelectedNodeId(null);
          }
        }, [setSelectedNodeId])}
        panOnScroll
        selectionOnDrag
        panOnDrag={[1, 2]}
        selectionMode={SelectionMode.Partial}
        colorMode="dark"
        proOptions={{ hideAttribution: true }}
        fitView
      >
        <Background
          variant={BackgroundVariant.Lines}
          gap={40}
          size={1}
          color="rgba(255,255,255,0.02)"
        />
        <MiniMap
          nodeStrokeColor="rgba(255,255,255,0.1)"
          nodeColor="#111722"
          maskColor="rgba(6,7,10,0.8)"
          className="premium-surface rounded-xl border-0"
        />
        <Controls className="premium-surface rounded-xl border-0 overflow-hidden" />
        <svg>
          <defs>
            <linearGradient id="edge-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#AFD2FA">
                <animate attributeName="stop-color" values="#AFD2FA; #6E7BFF; #AFD2FA" dur="2s" repeatCount="indefinite" />
              </stop>
              <stop offset="50%" stopColor="#6E7BFF">
                <animate attributeName="stop-color" values="#6E7BFF; #AFD2FA; #6E7BFF" dur="2s" repeatCount="indefinite" />
              </stop>
              <stop offset="100%" stopColor="#AFD2FA">
                <animate attributeName="stop-color" values="#AFD2FA; #6E7BFF; #AFD2FA" dur="2s" repeatCount="indefinite" />
              </stop>
            </linearGradient>
          </defs>
        </svg>
      </ReactFlow>
    </div>
  );
}

export default function CompositionCanvas() {
  return (
    <ReactFlowProvider>
      <Flow />
    </ReactFlowProvider>
  );
}
