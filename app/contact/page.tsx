export default function RecipesPage() {
  return (
    <main className="px-6 py-16 max-w-5xl mx-auto">
      <h1 className="text-4xl font-bold mb-6">Kumpulan Resep</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        <div className="p-4 border rounded-xl shadow-sm">
          <h2 className="font-semibold text-xl mb-2">Nasi Goreng</h2>
          <p className="text-gray-600 text-sm">Resep sederhana untuk makan malam cepat.</p>
        </div>

        <div className="p-4 border rounded-xl shadow-sm">
          <h2 className="font-semibold text-xl mb-2">Ayam Bakar</h2>
          <p className="text-gray-600 text-sm">Ayam bumbu pedas manis yang nikmat.</p>
        </div>

        <div className="p-4 border rounded-xl shadow-sm">
          <h2 className="font-semibold text-xl mb-2">Spaghetti Carbonara</h2>
          <p className="text-gray-600 text-sm">Creamy pasta tanpa ribet.</p>
        </div>
      </div>
    </main>
  );
}