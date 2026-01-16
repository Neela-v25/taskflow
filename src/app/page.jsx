import LoginForm from "@/features/Login/LoginForm";
function Home() {
  return (
    <div className="grid place-items-center h-full bg-linear-to-b from-[#0C1D68] to-[#C7408E]">
      <div className="h-1/2 w-1/3">
        <header className="text-white text-xl ml-15 mb-4">Login to view your account!</header>
        <LoginForm />
      </div>
    </div>
  );
}

export default Home;
