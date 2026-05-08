function OwnerPage() {
  return (
    <main className="max-w-3xl mx-auto px-6 py-12">
      <h1 className="text-3xl font-bold tracking-tight text-slate-900 text-center mb-8">
        38 Thirawat (Toon) - JSD12
      </h1>

      <div className="flex justify-center mb-8">
        <img
          src="https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=400&h=400&fit=crop"
          alt="Owner profile"
          className="w-48 h-48 rounded-full object-cover shadow-md"
        />
      </div>

      <div className="bg-white rounded-lg shadow-sm p-8">
        <h2 className="text-lg font-semibold text-slate-800 mb-3 text-center">
          Short Biography:
        </h2>
        <p className="text-slate-700 text-sm leading-relaxed text-center">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
          tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim
          veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea
          commodo consequat. Duis aute irure dolor in reprehenderit in voluptate
          velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint
          occaecat cupidatat non proident, sunt in culpa qui officia deserunt
          mollit anim id est laborum.
        </p>
      </div>
    </main>
  )
}

export default OwnerPage
