import Image from 'next/image';

const HomePage = () => {
  return (
    <>
       {/* hero section */}
      <section className="container mx-auto px-10 md:px-10 py-6 flex flex-col md:flex-row items-center justify-center">
        {/* Bagian teks */}
        <div className="flex-1 flex flex-col items-center text-center">
          <h1 className="text-3xl md:text-4xl font-bold">
            Halo, saya M.Lutfilah Zaki - <br />
            <span className="text-yellow-300">frontend developer</span>
          </h1>
          <p className="text-lg text-gray-600">
            Saya adalah frontend developer pemula yang masih belajar <br />
            (kinda skill isu)
          </p>
          <div className="space-x-4">
            <button className="bg-yellow-300 text-white hover:text-black hover:underline px-4 py-2 rounded-3xl cursor-pointer">
              Contact me
            </button>
            <button className="bg-black text-white hover:underline px-4 py-2 rounded-3xl cursor-pointer">
              More info
            </button>
          </div>
        </div>

        {/* Bagian foto */}
        <div className="mt-8 md:mt-0 flex justify-center md:justify-end">
          <Image
            src="/foto_SMK_2.jpg"
            alt="Fotoku jir"
            width={200}
            height={200}
            className="rounded-2xl shadow-lg w-48 md:w-64 border-black border-4"
          />
        </div>
      </section>
      {/* end hero section */}
    </>
  );
};

export default HomePage;