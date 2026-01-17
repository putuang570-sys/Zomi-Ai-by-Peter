export function AnimatedGridBackground() {
  return (
    <div className="fixed inset-0 -z-10 h-full w-full bg-background bg-[linear-gradient(to_right,hsl(var(--accent)/0.1)_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--accent)/0.1)_1px,transparent_1px)] bg-[size:4rem_4rem] animate-grid-pan"></div>
  );
}
