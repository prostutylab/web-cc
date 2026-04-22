const LogoCard = ({ name, logo }: { name: string; logo: string }) => (
  <div
    className="flex-shrink-0 p-4 w-32 h-32 bg-white rounded-xl flex items-center justify-center mx-4"
    style={{
      border: "1px solid var(--border)",
      boxShadow: "var(--shadow-sm)",
    }}
  >
    <img
      src={logo || "/placeholder.svg"}
      alt={`${name} logo`}
      className="hover:scale-105 transition-all max-w-full max-h-full object-contain"
    />
  </div>
);

export default LogoCard;
