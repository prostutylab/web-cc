const LogoCard = ({ name, logo }: { name: string; logo: string }) => (
  <div className="flex-shrink-0 p-2 w-32 h-32 bg-white rounded-2xl shadow-lg flex items-center justify-center mx-3">
    <img
      src={logo || "/placeholder.svg"}
      alt={`${name} logo`}
      className="hover:scale-105 rounded-2xl transition-all"
    />
  </div>
);

export default LogoCard;
