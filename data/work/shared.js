const DEFAULT_TOC = [
  { id: 'overview', label: 'Overview' },
  { id: 'challenge', label: 'Challenge' },
  { id: 'impact', label: 'Impact' },
  { id: 'users', label: 'Users' },
  { id: 'feature-map', label: 'Feature Map' },
  { id: 'experiences', label: 'Experiences' },
  { id: 'before-after', label: 'Before / After' },
  { id: 'ai-workflow', label: 'AI Workflow' },
  { id: 'deep-read', label: 'Deep read' },
];

const KAHANA_AI_NODES = [
  { id: 'brief', label: 'Business case', sublabel: 'Zero-to-one brief', icon: 'brief' },
  { id: 'claude', label: 'Claude', sublabel: 'Design prototypes', icon: 'claude' },
  { id: 'cursor', label: 'Grok Build', sublabel: 'kahana-web + functions', icon: 'grok' },
  { id: 'github', label: 'GitHub', sublabel: 'Code review', icon: 'github' },
  { id: 'firebase', label: 'Firebase', sublabel: 'API + data', icon: 'firebase' },
  { id: 'heroku', label: 'Heroku', sublabel: 'Product frontend', icon: 'heroku' },
  { id: 'mixpanel', label: 'Mixpanel', sublabel: 'Honest events', icon: 'mixpanel' },
];

const KAHANA_AI_EDGES = [
  { from: 'brief', to: 'claude', label: 'handoff' },
  { from: 'claude', to: 'cursor', label: 'spec → code' },
  { from: 'cursor', to: 'github', label: 'push' },
  { from: 'github', to: 'firebase', label: 'deploy API' },
  { from: 'github', to: 'heroku', label: 'deploy web' },
  { from: 'heroku', to: 'mixpanel', label: 'instrument' },
  { from: 'firebase', to: 'heroku', label: 'serve data' },
];

function kahanaAiWorkflow(intro) {
  return {
    intro,
    nodes: KAHANA_AI_NODES,
    edges: KAHANA_AI_EDGES,
  };
}

module.exports = {
  DEFAULT_TOC,
  kahanaAiWorkflow,
};
