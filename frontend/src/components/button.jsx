export function Button({ label, onClick, className = "" }) {
  return (
    <div>
      <button
        type="submit"
        onClick={onClick}
        className={`flex justify-center items-center w-full h-9 text-white font-medium rounded-md text-sm px-6 py-3 text-center mt-2 focus:ring-4 focus:outline-none focus:ring-gray-300 ${className}`}
      >
        {label}
      </button>
    </div>
  );
}
