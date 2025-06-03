import Link from "next/link";

const Navlink = ({
  href,
  text,
  path,
}: {
  href: string;
  text: string;
  path: string;
}) => {
  return (
    <Link
      href={href}
      className={`relative text-gray-700 hover:text-primary font-medium transition-colors duration-300 group py-2
        ${path === href ? "text-primary font-bold" : ""}`}
    >
      {text}
      <span
        className={`absolute bottom-0 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full 
        ${path === href ? "w-full" : ""}
        `}
      ></span>
    </Link>
  );
};

export default Navlink;
