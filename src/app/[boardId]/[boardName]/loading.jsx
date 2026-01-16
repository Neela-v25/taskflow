export default function Skeleton() {
  console.log("Insode loading.js")
  return (
    <div className="flex flex-col gap-6 w-screen h-screen">
      <div className="w-5/6 animate-pulse rounded-xl bg-gray-200"></div>
      <div className="w-9/12 h-10/12 bg-gray-300 rounded-xl flex flex-col gap-2 ml-55 p-4 shadow-2md animate-pulse"></div>
    </div>
  );
}
