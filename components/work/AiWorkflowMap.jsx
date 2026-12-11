import { useEffect, useState } from 'react';
import Link from 'next/link';
import { UserGroupIcon } from '@heroicons/react/24/outline';
import TeamCyclePeek from './TeamCyclePeek';

const ICON = 56;
const TOP_X = {
  brief: 84,
  claude: 228,
  cursor: 372,
  github: 516,
  heroku: 760,
  mixpanel: 908,
};
const FIREBASE_X = 620;
const ICON_MID = 36;
const BOARD_W = TOP_X.mixpanel + 96;
const BOARD_H = 330;
// Heroku's tile (icon plus two lines of type) ends near y=112. Keep the arrow below that.
const HEROKU_ARROW_TIP = 140;

function edgeLabel(edges, from, to) {
  return edges.find((edge) => edge.from === from && edge.to === to)?.label || '';
}

function ClaudeLogo() {
  return (
    <svg width="28" height="28" viewBox="0 0 32 32" aria-hidden>
      <path
        fill="#D97757"
        d="M16 1.5l1.7 7.6 6.8-3.6-3.4 6.9 7.4 2.2-7.6 1.5 3.2 7.1-6.6-4.6L13 27l1.6-7.6L6.2 22l4.6-6.2L2.5 14l7.4-1.8L6.4 5.5l7.2 3.8L16 1.5z"
      />
    </svg>
  );
}

function GrokLogo() {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" aria-hidden>
      <path
        fill="#000"
        fillRule="evenodd"
        d="M9.27 15.29l7.978-5.897c.391-.29.95-.177 1.137.272.98 2.369.542 5.215-1.41 7.169-1.951 1.954-4.667 2.382-7.149 1.406l-2.711 1.257c3.889 2.661 8.611 2.003 11.562-.953 2.341-2.344 3.066-5.539 2.388-8.42l.006.007c-.983-4.232.242-5.924 2.75-9.383.06-.082.12-.164.179-.248l-3.301 3.305v-.01L9.267 15.292M7.623 16.723c-2.792-2.67-2.31-6.801.071-9.184 1.761-1.763 4.647-2.483 7.166-1.425l2.705-1.25a7.808 7.808 0 00-1.829-1A8.975 8.975 0 005.984 5.83c-2.533 2.536-3.33 6.436-1.962 9.764 1.022 2.487-.653 4.246-2.34 6.022-.599.63-1.199 1.259-1.682 1.925l7.62-6.815"
      />
    </svg>
  );
}

function GitHubLogo() {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" aria-hidden>
      <path
        fill="#181717"
        d="M12 2C6.48 2 2 6.58 2 12.22c0 4.5 2.87 8.32 6.84 9.67.5.1.68-.22.68-.48 0-.24-.01-.87-.01-1.7-2.78.62-3.37-1.22-3.37-1.22-.45-1.18-1.11-1.49-1.11-1.49-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.9 1.57 2.36 1.12 2.94.86.09-.67.35-1.12.63-1.38-2.22-.26-4.55-1.14-4.55-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.27 2.75 1.05a9.3 9.3 0 0 1 5 0c1.91-1.32 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.93-2.34 4.8-4.57 5.05.36.32.68.94.68 1.9 0 1.38-.01 2.49-.01 2.83 0 .26.18.59.69.48A10.05 10.05 0 0 0 22 12.22C22 6.58 17.52 2 12 2z"
      />
    </svg>
  );
}

function FirebaseLogo() {
  return (
    <svg width="20" height="26" viewBox="0 0 24 32" aria-hidden>
      <path fill="#FFC400" d="M13.2 1.2 19.4 14l-6.2 3.6V1.2z" />
      <path fill="#FF9100" d="M13.2 1.2 5.2 18.4l8 4.6V1.2z" />
      <path fill="#DD2C00" d="M5.2 18.4 12.4 30.6l8.2-9.2-7.4-3.8-8 1z" />
    </svg>
  );
}

function HerokuLogo() {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" aria-hidden>
      <path
        fill="#430098"
        d="M3.5 16.2c2.4 1.8 5.6 2.8 8.5 2.8s6.1-1 8.5-2.8c-2.3 1.1-5.3 1.7-8.5 1.7s-6.2-.6-8.5-1.7z"
      />
      <path
        fill="#430098"
        d="M4.6 12.2c2.1 1.6 5 2.4 7.4 2.4s5.3-.8 7.4-2.4c-2 .9-4.6 1.4-7.4 1.4s-5.4-.5-7.4-1.4z"
      />
      <path
        fill="#430098"
        d="M6.4 8.6c1.6 1.2 3.6 1.8 5.6 1.8s4-.6 5.6-1.8c-1.5.6-3.5 1-5.6 1s-4.1-.4-5.6-1z"
      />
    </svg>
  );
}

function MixpanelLogo() {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" aria-hidden>
      <rect x="3" y="13" width="4.2" height="8" rx="1.2" fill="#7856FF" />
      <rect x="9.9" y="8" width="4.2" height="13" rx="1.2" fill="#E23CA8" />
      <rect x="16.8" y="3" width="4.2" height="18" rx="1.2" fill="#4B32C3" />
    </svg>
  );
}

function BriefLogo() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden>
      <path
        d="M7 3.5h7l4 4V20a1.5 1.5 0 0 1-1.5 1.5h-9.5A1.5 1.5 0 0 1 5.5 20V5A1.5 1.5 0 0 1 7 3.5z"
        fill="none"
        stroke="#1A1814"
        strokeWidth="1.6"
      />
      <path d="M13.5 3.8V8H18" fill="none" stroke="#1A1814" strokeWidth="1.6" />
      <path d="M8.5 12h7M8.5 15.5h5" stroke="#1A1814" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

const LOGOS = {
  brief: BriefLogo,
  claude: ClaudeLogo,
  grok: GrokLogo,
  cursor: GrokLogo,
  github: GitHubLogo,
  firebase: FirebaseLogo,
  heroku: HerokuLogo,
  mixpanel: MixpanelLogo,
};

function LogoTile({ node, x, y }) {
  if (!node) return null;
  const Logo = LOGOS[node.icon] || BriefLogo;
  return (
    <div
      className="absolute flex w-[9.5rem] -translate-x-1/2 flex-col items-center text-center"
      style={{ left: x, top: y }}
    >
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white shadow-[0_10px_24px_rgba(43,36,24,0.08)]">
        <Logo />
      </div>
      <p className="mt-2.5 text-sm font-semibold leading-tight text-[#1A1814]">{node.label}</p>
      {node.sublabel ? (
        <p className="mt-0.5 text-[11px] leading-snug text-[#6B5C45]">{node.sublabel}</p>
      ) : null}
    </div>
  );
}

function DashLabel({ x, y, children }) {
  if (!children) return null;
  return (
    <text
      x={x}
      y={y}
      textAnchor="middle"
      fill="#8A8178"
      fontSize="11"
      stroke="#EFEBE4"
      strokeWidth="5"
      paintOrder="stroke"
    >
      {children}
    </text>
  );
}

export default function AiWorkflowMap({ intro, nodes = [], edges = [] }) {
  const [flowing, setFlowing] = useState(false);
  const byId = Object.fromEntries(nodes.map((node) => [node.id, node]));
  const top = ['brief', 'claude', 'cursor', 'github', 'heroku', 'mixpanel'];

  useEffect(() => {
    setFlowing(true);
  }, []);

  return (
    <div>
      {intro ? (
        <p className="mb-6 max-w-3xl text-base leading-relaxed text-[#3B2F1A]">{intro}</p>
      ) : null}
      <div className="overflow-x-auto rounded-[28px] bg-[#EFEBE4] px-4 py-8 sm:px-6">
        <div className="relative mx-auto" style={{ width: BOARD_W, height: BOARD_H }}>
          <svg
            className="absolute inset-0 h-full w-full"
            viewBox={`0 0 ${BOARD_W} ${BOARD_H}`}
            aria-hidden
          >
            {top.slice(0, -1).map((id, index) => {
              const x1 = TOP_X[id] + ICON / 2 + 8;
              const x2 = TOP_X[top[index + 1]] - ICON / 2 - 8;
              const mid = (x1 + x2) / 2;
              const currentStep = index < 3 ? index : index === 4 ? 5 : null;
              return (
                <g key={`${id}-${top[index + 1]}`}>
                  <line
                    x1={x1}
                    y1={ICON_MID}
                    x2={x2}
                    y2={ICON_MID}
                    stroke="#C3B8AA"
                    strokeWidth="1.25"
                    strokeDasharray="3 4"
                  />
                  {flowing && currentStep != null ? (
                    <line
                      className="workflow-current"
                      data-step={currentStep}
                      pathLength="100"
                      x1={x1}
                      y1={ICON_MID}
                      x2={x2}
                      y2={ICON_MID}
                    />
                  ) : null}
                  <DashLabel x={mid} y={ICON_MID - 8}>
                    {edgeLabel(edges, id, top[index + 1])}
                  </DashLabel>
                </g>
              );
            })}
            <path
              d={`M${TOP_X.github} 122 V214 H${FIREBASE_X - 36}`}
              fill="none"
              stroke="#C3B8AA"
              strokeWidth="1.25"
              strokeDasharray="3 4"
            />
            {flowing ? (
              <path
                className="workflow-current"
                data-step="3"
                pathLength="100"
                d={`M${TOP_X.github} 122 V214 H${FIREBASE_X - 36}`}
              />
            ) : null}
            <path
              d={`M${FIREBASE_X - 40} 210 l4 4 -4 4`}
              fill="none"
              stroke="#C3B8AA"
              strokeWidth="1.25"
            />
            <DashLabel x={TOP_X.github + 52} y={168}>
              {edgeLabel(edges, 'github', 'firebase')}
            </DashLabel>
            <path
              d={`M${FIREBASE_X + 36} 214 H${TOP_X.heroku} V${HEROKU_ARROW_TIP}`}
              fill="none"
              stroke="#C3B8AA"
              strokeWidth="1.25"
              strokeDasharray="3 4"
            />
            {flowing ? (
              <path
                className="workflow-current"
                data-step="4"
                pathLength="100"
                d={`M${FIREBASE_X + 36} 214 H${TOP_X.heroku} V${HEROKU_ARROW_TIP}`}
              />
            ) : null}
            <path
              d={`M${TOP_X.heroku - 4} ${HEROKU_ARROW_TIP + 6} l4 -6 4 6`}
              fill="none"
              stroke="#C3B8AA"
              strokeWidth="1.25"
            />
            <DashLabel x={(FIREBASE_X + 70 + TOP_X.heroku) / 2} y={204}>
              {edgeLabel(edges, 'firebase', 'heroku')}
            </DashLabel>
          </svg>
          {top.map((id) => (
            <LogoTile key={id} node={byId[id]} x={TOP_X[id]} y={8} />
          ))}
          <LogoTile node={byId.firebase} x={FIREBASE_X} y={186} />
        </div>
      </div>
      <aside className="mt-5 rounded-2xl border border-[#E8DFC6] bg-white px-4 py-4 sm:px-5">
        <TeamCyclePeek full />
        <p className="mt-3 text-sm leading-relaxed text-[#3B2F1A]">
          This is how one study ships. The same cycle runs across the team, with the design system loaded once so each prototype looks like the product.
        </p>
        <Link href="/blog/design-process-cycle" className="portfolio-cta mt-3 inline-flex items-center gap-2 rounded-full bg-[#1A1814] px-4 py-2.5 text-sm font-semibold text-[#F7F3EA]">
          <UserGroupIcon className="h-4 w-4 shrink-0" aria-hidden="true" />
          Read how the team runs it
        </Link>
      </aside>
    </div>
  );
}
