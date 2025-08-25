export default function LocationPrompt({ onAllow, onDismiss }) {
  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/30">
      <div className="bg-white w-[92%] max-w-md rounded-2xl shadow-xl p-6">
        <h3 className="text-lg font-semibold">Use your location?</h3>
        <p className="text-sm text-gray-600 mt-2">
          Allow access to your location to show accurate local weather, hourly and daily forecasts.
        </p>
        <div className="mt-5 flex items-center justify-end gap-3">
          <button
            onClick={onDismiss}
            className="px-4 py-2 rounded-lg bg-gray-100 hover:bg-gray-200"
          >
            Not now
          </button>
          <button
            onClick={onAllow}
            className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700"
          >
            Use my location
          </button>
        </div>
      </div>
    </div>
  );
}
