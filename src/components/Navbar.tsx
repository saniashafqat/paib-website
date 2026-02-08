import Image from "next/image";
import Link from "next/link";

const Navbar = () => {
  return (
    <nav className="bg-gradient-to-r from-blue-600 to-purple-600 px-8 py-4 flex justify-between items-center">
      
      {/* Left Logo */}
      <div className="flex items-center gap-3">
        <Image
          src="/paib.jpg"
          alt="PAIB Logo"
          width={45}
          height={45}
          className="rounded-full"
        />
        <span className="text-white font-bold text-xl">PAIB</span>
      </div>

      {/* Right Menu */}
      <div className="flex gap-6 text-white font-medium">
        <Link href="/">Home</Link>
        <Link href="/about">About</Link>
        <Link href="/services">Services</Link>
        <Link href="/contact">Contact</Link>
      </div>
    </nav>
  );
};

export default Navbar;
