import RegisterForm from "@/features/Login/RegisterForm";

function Register() {
  return (
    <div className="flex h-full">
      <div className="w-5/12 bg-linear-to-b from-[#0C1D68] to-[#C7408E] p-10">
        <RegisterForm />
      </div>
    </div>
  );
}

export default Register;
