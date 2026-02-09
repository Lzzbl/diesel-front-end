import LoginCard from "../components/LoginCard.component";

export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Imagen de fondo con las curvas azules */}
      <div className="absolute inset-0">
        <img 
          src="/LogoDXOpacity20.jpg" 
          alt="Background" 
          className="w-full h-full object-cover"
        />
      </div>

      {/* Card de Login */}
      <div className="relative z-10">
        <LoginCard />
      </div>
    </div>
  );
}