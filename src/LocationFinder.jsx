import React, { useState } from 'react';

const LocationFinder = () => {
  const [coords, setCoords] = useState(null);
  const [errorMsg, setErrorMsg] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const fetchLocation = () => {
    setIsLoading(true);
    setErrorMsg(null);
    setCoords(null);

    // 1. Check browser support
    if (!navigator.geolocation) {
      setErrorMsg('Geolocation is not supported by your browser.');
      setIsLoading(false);
      return;
    }

    // 2. Configure for maximum precision
    const options = {
      enableHighAccuracy: true,
      timeout: 10000,
      maximumAge: 0
    };

    // 3. Handle success
    const onSuccess = (position) => {
      setCoords({
        latitude: position.coords.latitude,
        longitude: position.coords.longitude,
      });
      setIsLoading(false);
    };

    // 4. Handle errors (denied permission, timeout, etc.)
    const onError = (error) => {
      console.warn(`ERROR(${error.code}): ${error.message}`);
      setErrorMsg('Location access denied or unavailable.');
      setIsLoading(false);
    };

    // Trigger capture
    navigator.geolocation.getCurrentPosition(onSuccess, onError, options);
  };

  return (
    <div className="min-h-screen bg-zenith-gray font-sans">
      {/* Navigation Bar - Zenith Branding */}
      <nav className="bg-white shadow-md border-b-4 border-zenith-red">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center gap-3">
              {/* Replace this div with the actual <img src={logo} /> if available */}
              <div className="w-10 h-10 bg-zenith-red rounded-sm flex items-center justify-center text-white font-bold text-xl shadow-sm">
                Z
              </div>
              <div>
                <h1 className="text-xl font-bold text-zenith-dark leading-tight">
                  Zenith General Insurance
                </h1>
                <p className="text-xs text-gray-500 font-medium tracking-wide uppercase">
                  Staff Portal
                </p>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content Body */}
      <main className="max-w-4xl mx-auto px-4 py-12 flex flex-col items-center">

        {/* Action Button */}
        <button
          onClick={fetchLocation}
          disabled={isLoading}
          className="bg-zenith-red hover:bg-red-800 text-white font-bold py-4 px-10 rounded-lg shadow-lg transition-all duration-200 transform hover:scale-105 disabled:opacity-70 disabled:cursor-not-allowed mb-12 text-xl w-full md:w-auto"
        >
          {isLoading ? 'Fetching Location...' : 'Capture Coordinate'}
        </button>

        {/* Success State: Huge Coordinates View */}
        {coords && (
          <div className="text-center bg-white p-10 rounded-xl shadow-sm border border-gray-200 w-full animate-fade-in">
            <p className="text-gray-500 font-semibold mb-2 uppercase tracking-widest text-sm md:text-base">Latitude</p>
            <p className="text-6xl md:text-8xl font-black text-zenith-dark mb-8 break-words tracking-tighter">
              {coords.latitude}
            </p>

            <p className="text-gray-500 font-semibold mb-2 uppercase tracking-widest text-sm md:text-base">Longitude</p>
            <p className="text-6xl md:text-8xl font-black text-zenith-red break-words tracking-tighter">
              {coords.longitude}
            </p>
          </div>
        )}

        {/* Error State: OS-Specific Permission Guide */}
        {errorMsg && (
          <div className="w-full bg-red-50 border-l-4 border-zenith-red p-6 rounded-r-lg shadow-sm">
            <h2 className="text-2xl font-bold text-zenith-red mb-2 flex items-center gap-2">
              ⚠️ {errorMsg}
            </h2>
            <p className="text-red-900 mb-6">
              We need your location for clock-in verification. Please follow the instructions below to enable precise location permissions on your device.
            </p>

            <div className="grid md:grid-cols-2 gap-6">
              {/* Android Guide */}
              <div className="bg-white p-5 rounded-lg border border-red-100 shadow-sm">
                <h3 className="font-bold text-lg text-zenith-dark mb-3 border-b pb-2">
                  🤖 For Android Devices
                </h3>
                <ol className="list-decimal list-inside text-gray-700 space-y-2 text-sm">
                  <li>Open device <strong>Settings</strong>.</li>
                  <li>Tap on <strong>Location</strong> (ensure it is ON).</li>
                  <li>Tap <strong>App permissions</strong>.</li>
                  <li>Find your browser (e.g., Chrome).</li>
                  <li>Select <strong>Allow only while using the app</strong>.</li>
                  <li>Return here and refresh the page.</li>
                </ol>
              </div>

              {/* iOS Guide */}
              <div className="bg-white p-5 rounded-lg border border-red-100 shadow-sm">
                <h3 className="font-bold text-lg text-zenith-dark mb-3 border-b pb-2">
                  🍎 For iPhone/iOS
                </h3>
                <ol className="list-decimal list-inside text-gray-700 space-y-2 text-sm">
                  <li>Open device <strong>Settings</strong>.</li>
                  <li>Tap <strong>Privacy & Security</strong>.</li>
                  <li>Tap <strong>Location Services</strong> (ensure it is ON).</li>
                  <li>Find your browser (e.g., Safari/Chrome).</li>
                  <li>Select <strong>While Using the App</strong>.</li>
                  <li>Toggle ON <strong>Precise Location</strong>.</li>
                  <li>Return here and refresh the page.</li>
                </ol>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default LocationFinder;
