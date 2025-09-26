export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gray-100">
      {/* Moving Name (Single Text) */}
      <div className="overflow-hidden w-full bg-blue-600 py-3">
        <p className="text-white text-2xl font-bold animate-marquee-single">
          Ali Ahmad
        </p>
      </div>

      {/* Introduction Section */}
      <section className="mt-12 px-6 text-center">
        <h2 className="text-3xl font-semibold text-gray-800">Welcome!</h2>
        <p className="text-gray-600 mt-4 max-w-2xl mx-auto leading-relaxed">
          Mera naam <span className="font-semibold">Ali Ahmad</span> hai. Main Artificial Intelligence ka 
          student hoon. Mujhe coding aur technology seekhna pasand hai aur 
          future me AI ke zariye naye solutions lana chahta hoon.
        </p>
      </section>
    </main>
  )
}
