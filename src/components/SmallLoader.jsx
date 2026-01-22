export default function SmallLoader() {
  return (
      <div className="animate-pulse flex gap-0.5 items-center justify-center h-full">
        <div className="card-loader-sm delay-0" />
        <div className="card-loader-sm delay-150" />
        <div className="card-loader-sm delay-300" />
      </div>
  );
}
