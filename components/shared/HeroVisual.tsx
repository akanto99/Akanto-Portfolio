"use client";

import { motion } from "framer-motion";

const kw = "text-pink-400";
const type = "text-accent";
const fn = "text-sky-300";
const text = "text-white/75";

const CodePreviewCard = () => (
  <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0c0d0f]/90 shadow-2xl shadow-black/40 backdrop-blur">
    <div className="flex items-center gap-2 border-b border-white/10 px-4 py-2.5">
      <span className="h-2 w-2 rounded-full bg-red-400/70" />
      <span className="h-2 w-2 rounded-full bg-yellow-400/70" />
      <span className="h-2 w-2 rounded-full bg-green-400/70" />
      <span className="ml-2 font-mono text-[11px] text-white/40">auth_bloc.dart</span>
    </div>
    <pre className="overflow-x-auto px-4 py-3 font-mono text-[12px] leading-relaxed">
      <code>
        <span className={kw}>class</span> <span className={type}>AuthBloc</span>{" "}
        <span className={kw}>extends</span> <span className={type}>Bloc</span>
        {"<"}
        <span className={type}>AuthEvent</span>, <span className={type}>AuthState</span>
        {"> {"}
        {"\n"}
        {"  "}
        <span className={type}>AuthBloc</span>(<span className={text}>this._repo</span>) :{" "}
        <span className={kw}>super</span>(<span className={type}>AuthInitial</span>()) {"{"}
        {"\n"}
        {"    "}
        <span className={text}>on</span>
        {"<"}
        <span className={type}>SignInRequested</span>
        {">"}(<span className={fn}>_onSignIn</span>);{"\n"}
        {"  "}
        {"}"}
        {"\n\n"}
        {"  "}
        <span className={kw}>Future</span>
        {"<"}
        <span className={kw}>void</span>
        {">"} <span className={fn}>_onSignIn</span>(event, emit) <span className={kw}>async</span>{" "}
        {"{"}
        {"\n"}
        {"    "}
        <span className={text}>emit</span>(<span className={type}>AuthLoading</span>());{"\n"}
        {"    "}
        <span className={kw}>final</span> <span className={text}>user</span> ={" "}
        <span className={kw}>await</span> <span className={text}>_repo</span>.
        <span className={fn}>signIn</span>(event.email, event.password);{"\n"}
        {"    "}
        <span className={text}>emit</span>(<span className={type}>AuthAuthenticated</span>(
        <span className={text}>user</span>));{"\n"}
        {"  "}
        {"}"}
        {"\n"}
        {"}"}
        <motion.span
          aria-hidden="true"
          animate={{ opacity: [1, 1, 0, 0] }}
          transition={{ duration: 1, repeat: Infinity, times: [0, 0.5, 0.5, 1] }}
          className="ml-0.5 inline-block h-3 w-[6px] translate-y-[2px] bg-accent"
        />
      </code>
    </pre>
  </div>
);

const statuses = [
  { label: "Firebase", value: "Connected" },
  { label: "REST API", value: "Online" },
  { label: "Firestore", value: "Synced" },
  { label: "OneSignal", value: "Active" },
  { label: "Play Store", value: "Live" },
  { label: "CI Build", value: "Passing" },
];

const StatusPanel = () => (
  <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0c0d0f]/90 shadow-2xl shadow-black/40 backdrop-blur">
    <div className="border-b border-white/10 px-4 py-2.5 font-mono text-[11px] text-white/40">
      live integrations
    </div>
    <ul className="grid grid-cols-2 gap-x-5 gap-y-2.5 px-4 py-3">
      {statuses.map((item) => (
        <li key={item.label} className="flex items-center justify-between gap-2 text-xs">
          <span className="text-white/60">{item.label}</span>
          <span className="flex items-center gap-1.5 font-mono text-[11px] text-accent">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent/60" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
            </span>
            {item.value}
          </span>
        </li>
      ))}
    </ul>
  </div>
);

const HeroVisual = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className="flex w-full max-w-[300px] flex-col gap-3"
    >
      <CodePreviewCard />
      <StatusPanel />
    </motion.div>
  );
};

export default HeroVisual;
