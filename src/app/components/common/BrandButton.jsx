import Link from "next/link";

const BrandButton = ({ href, text = "", className = "" }) => {
  return (
    <Link
      href={href}
      className={`
        inline-flex
        items-center
        justify-center
        px-4 py-2
        rounded-md
        font-semibold
        bg-brand
        text-2xl
        text-white
        transition
        duration-200
        hover:bg-brand/70
        ${className}
      `}
    >
      {text}
    </Link>
  );
};

export default BrandButton;
