import Link from 'next/link';
import Image from 'next/image';

const Header = () => {
  return (
    <>
      {/* navbar section */}
      <nav className="flex items-center justify-between px-4 py-2 shadow-sm sticky top-0 bg-white z-50">
        <div className="flex items-center">
          <a href="">
            <Image src="/globe.svg" alt="Globe Icon" width={20} height={25} />
          </a>
          <div className="font-bold text-xl ml-4">LUTFI</div>
        </div>
        <div className="font-semibold">
          <ul className="hidden md:flex gap-6 font-sans">
            <li className="hover:text-yellow-300 hover:underline cursor-pointer">
              {" "}
              About
            </li>
            <li className="hover:text-yellow-300 hover:underline cursor-pointer">
              {" "}
              Pages
            </li>
            <li className="hover:text-yellow-300 hover:underline cursor-pointer">
              {" "}
              Blog
            </li>
            <li className="hover:text-yellow-300 hover:underline cursor-pointer">
              {" "}
              Portofolio
            </li>
            <li className="hover:text-yellow-300 hover:underline cursor-pointer">
              {" "}
              kontak
            </li>
          </ul>
        </div>
        <button className="bg-black text-white hover:text-yellow-300 hover:underline px-4 py-2 rounded-2xl cursor-pointer text-sm">
          kontak saya
        </button>
      </nav>
    </>
  );
};

export default Header;