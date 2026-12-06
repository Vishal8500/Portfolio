import { useId } from 'react';

type Node = [label: string, x: number, y: number];
type Edge = [start: number, end: number];
type Architecture = {
  accent: string;
  shape: 'step' | 'graph' | 'screen' | 'tile' | 'pill' | 'hardware' | 'swatch';
  nodes: Node[];
  edges: Edge[];
};

const architectures: Record<string, Architecture> = {
  'multi-agent-workflow': {
    accent: '#e7b761', shape: 'step',
    nodes: [['Intent', 56, 94], ['Retrieval', 181, 52], ['Reasoning', 304, 94], ['Execution', 425, 94]],
    edges: [[0, 1], [1, 2], [0, 2], [2, 3]],
  },
  'graph-resume-matcher': {
    accent: '#69d6bd', shape: 'graph',
    nodes: [['Resume', 63, 83], ['Skills', 164, 83], ['Neo4j', 272, 83], ['Matches', 412, 83], ['Job roles', 272, 31]],
    edges: [[0, 1], [1, 2], [4, 2], [2, 3]],
  },
  'dark-pattern-detection': {
    accent: '#eda184', shape: 'screen',
    nodes: [['Collect', 64, 79], ['Ingest', 180, 79], ['Classify', 300, 79], ['Review', 416, 79]],
    edges: [[0, 1], [1, 2], [2, 3]],
  },
  histoai: {
    accent: '#b2a9f5', shape: 'tile',
    nodes: [['Image', 60, 105], ['Flask', 179, 105], ['ResNet50', 299, 56], ['Result', 419, 56]],
    edges: [[0, 1], [1, 2], [2, 3]],
  },
  'multimodal-parkinsons-prediction': {
    accent: '#87cee9', shape: 'pill',
    nodes: [['Speech', 77, 30], ['Gait', 77, 80], ['Handwriting', 77, 130], ['Fusion', 253, 80], ['Prediction', 403, 80]],
    edges: [[0, 3], [1, 3], [2, 3], [3, 4]],
  },
  'somnolence-study-lamp': {
    accent: '#f6a673', shape: 'hardware',
    nodes: [['Webcam', 63, 79], ['Landmarks', 176, 79], ['EAR threshold', 302, 79], ['Arduino alert', 419, 79]],
    edges: [[0, 1], [1, 2], [2, 3]],
  },
  'emotion-aware-wallpaper-recommender': {
    accent: '#e1a1cf', shape: 'swatch',
    nodes: [['Webcam', 61, 55], ['Face', 180, 55], ['Expression', 303, 107], ['Wallpaper', 420, 107]],
    edges: [[0, 1], [1, 2], [2, 3]],
  },
};

function NodeFrame({ shape }: { shape: Architecture['shape'] }) {
  switch (shape) {
    case 'step': return <path d="M-43-17H33L43-7V17H-43Z"/>;
    case 'graph': return <ellipse rx="40" ry="16"/>;
    case 'screen': return <><rect x="-43" y="-21" width="86" height="42" rx="4"/><path d="M-43-12H43M-36-16h3m3 0h3m3 0h3"/></>;
    case 'tile': return <><rect x="-38" y="-13" width="84" height="35" rx="4"/><rect x="-43" y="-18" width="84" height="35" rx="4"/></>;
    case 'pill': return <rect x="-48" y="-16" width="96" height="32" rx="16"/>;
    case 'hardware': return <><rect x="-49" y="-17" width="98" height="34" rx="3"/><path d="M-26-17v-5m13 5v-5m13 5v-5m13 5v-5m13 5v-5M-26 17v5m13-5v5m13-5v5m13-5v5m13-5v5"/></>;
    case 'swatch': return <><rect x="-43" y="-20" width="86" height="40" rx="9"/><path d="M-34 12H34" strokeWidth="3"/></>;
  }
}

export function ProjectArchitecture({ slug }: { slug: string }) {
  const titleId = useId();
  const architecture = architectures[slug];
  if (!architecture) return null;
  const { accent, edges, nodes, shape } = architecture;
  const description = edges.map(([start, end]) => nodes[start][0] + ' feeds ' + nodes[end][0]).join('. ');

  return <figure className="diagram" style={{ color: accent }}>
    <svg viewBox="0 0 480 160" role="img" aria-labelledby={titleId}>
      <title id={titleId}>{description}</title>
      {edges.map(([start, end]) => {
        const [, x1, y1] = nodes[start];
        const [, x2, y2] = nodes[end];
        const midpoint = (x1 + x2) / 2;
        const path = shape === 'hardware' || shape === 'tile'
          ? `M${x1} ${y1}H${midpoint}V${y2}H${x2}`
          : `M${x1} ${y1}C${midpoint} ${y1} ${midpoint} ${y2} ${x2} ${y2}`;
        return <path key={start + '-' + end} className="diagram-connection" d={path}/>;
      })}
      {nodes.map(([label, x, y]) => <g key={label} transform={`translate(${x} ${y})`}>
        <g className="diagram-frame"><NodeFrame shape={shape}/></g>
        <text textAnchor="middle" y={shape === 'screen' ? 7 : 4}>{label}</text>
      </g>)}
    </svg>
  </figure>;
}
