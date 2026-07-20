import { Edge, Node } from '@xyflow/react';
import { HarmonyBlockData } from '../store/useChordStore';

export class ProgressionEngine {
  /**
   * Sorts the nodes topologically based on the edges to determine playback order.
   * Currently, this performs a simple traversal assuming a linear or mostly linear graph.
   * If there are multiple branches, it simply picks the first available target.
   */
  static buildSequence(nodes: Node<HarmonyBlockData>[], edges: Edge[]): Node<HarmonyBlockData>[] {
    if (nodes.length === 0) return [];

    const sequence: Node<HarmonyBlockData>[] = [];
    const visited = new Set<string>();

    // Find a starting node (a node with no incoming edges)
    // If none found (e.g. cyclic graph), just use the first node in the array
    const hasIncomingEdges = new Set(edges.map(e => e.target));
    let startNode = nodes.find(n => !hasIncomingEdges.has(n.id)) || nodes[0];

    let currentNode: Node<HarmonyBlockData> | undefined = startNode;

    while (currentNode && !visited.has(currentNode.id)) {
      sequence.push(currentNode);
      visited.add(currentNode.id);

      // Find the next node via edges
      // Pick the first outgoing edge
      const outgoingEdge = edges.find(e => e.source === currentNode!.id);
      if (outgoingEdge) {
        currentNode = nodes.find(n => n.id === outgoingEdge.target);
      } else {
        currentNode = undefined;
      }
    }

    return sequence;
  }
}
