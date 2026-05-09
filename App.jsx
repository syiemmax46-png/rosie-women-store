
export default function App() {
  const categories = [
    "Dresses",
    "Jewelry",
    "Shoes",
    "Lingerie"
  ];

  return (
    <div>
      <header className="bg-pink-600 text-white p-6 text-center">
        <h1 className="text-4xl font-bold">Rosie Women Store</h1>
        <p className="mt-2">Elegant Fashion & Amazon Affiliate Store</p>
      </header>

      <section className="p-10 text-center">
        <h2 className="text-3xl font-bold mb-6">Shop Categories</h2>

        <div className="grid md:grid-cols-4 gap-6">
          {categories.map((item) => (
            <div
              key={item}
              className="bg-pink-100 p-8 rounded-2xl shadow-lg hover:scale-105 transition"
            >
              <h3 className="text-2xl font-semibold">{item}</h3>

              <a
                href="https://amazon.com"
                target="_blank"
                className="inline-block mt-5 bg-black text-white px-5 py-3 rounded-xl"
              >
                View Products
              </a>
            </div>
          ))}
        </div>
      </section>

      <footer className="bg-black text-white text-center p-6">
        © 2026 Rosie Women Store
      </footer>
    </div>
  )
}
