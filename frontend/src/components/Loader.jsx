function Loader() {
  return (
    <div className="mt-10 flex flex-col items-center">
      <div className="w-8 h-8 border-4 border-teal-400 border-t-transparent rounded-full animate-spin"></div>
      <p className="mt-3 text-sm text-gray-400">Loading documents...</p>
    </div>
  )
}

export default Loader;
