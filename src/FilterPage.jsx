import { useSearchParams, useLoaderData } from 'react-router-dom';

export default function FilterPage() {
  const data = useLoaderData();
  const [searchParams, setSearchParams] = useSearchParams();
  
  // Get current values from URL searchParams
  const selectedProvinceId = searchParams.get('province') || '';
  const selectedRegencyId = searchParams.get('regency') || '';
  const selectedDistrictId = searchParams.get('district') || '';

  // Get names from data for breadcrumb
  const selectedProvince = data.provinces.find(p => p.id === parseInt(selectedProvinceId));
  const selectedRegency = data.regencies.find(r => r.id === parseInt(selectedRegencyId));
  const selectedDistrict = data.districts.find(d => d.id === parseInt(selectedDistrictId));

  // Filter regencies based on selected province
  const filteredRegencies = selectedProvinceId
    ? data.regencies.filter(r => r.province_id === parseInt(selectedProvinceId))
    : [];

  // Filter districts based on selected regency
  const filteredDistricts = selectedRegencyId
    ? data.districts.filter(d => d.regency_id === parseInt(selectedRegencyId))
    : [];

  // Handler for province change
  const handleProvinceChange = (e) => {
    const value = e.target.value;
    const newParams = new URLSearchParams();
    if (value) {
      newParams.set('province', value);
    }
    setSearchParams(newParams);
  };

  // Handler for regency change
  const handleRegencyChange = (e) => {
    const value = e.target.value;
    const newParams = new URLSearchParams(searchParams);
    if (value) {
      newParams.set('regency', value);
      newParams.delete('district');
    } else {
      newParams.delete('regency');
      newParams.delete('district');
    }
    setSearchParams(newParams);
  };

  // Handler for district change
  const handleDistrictChange = (e) => {
    const value = e.target.value;
    const newParams = new URLSearchParams(searchParams);
    if (value) {
      newParams.set('district', value);
    } else {
      newParams.delete('district');
    }
    setSearchParams(newParams);
  };

  // Handler for reset
  const handleReset = () => {
    setSearchParams({});
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation/Breadcrumb Section */}
      <nav className="bg-gray-50 border-b border-gray-200 px-6 py-4">
        <div className="breadcrumb text-sm text-gray-600">
          <span>Indonesia</span>
          {selectedProvince && (
            <>
              <span className="mx-2">&gt;</span>
              <span>{selectedProvince.name}</span>
            </>
          )}
          {selectedRegency && (
            <>
              <span className="mx-2">&gt;</span>
              <span>{selectedRegency.name}</span>
            </>
          )}
          {selectedDistrict && (
            <>
              <span className="mx-2">&gt;</span>
              <span>{selectedDistrict.name}</span>
            </>
          )}
        </div>
      </nav>

      <main className="px-6 py-8">
        {/* Filter Section */}
        <div className="mb-8">
          <h2 className="text-lg font-semibold mb-4 text-gray-900">Filter by Region</h2>
          
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {/* Province Select */}
            <div>
              <label htmlFor="province" className="block text-sm font-medium text-gray-700 mb-2">
                Province
              </label>
              <select
                id="province"
                name="province"
                value={selectedProvinceId}
                onChange={handleProvinceChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md bg-white text-gray-900 focus:outline-none focus:ring-1 focus:ring-blue-500"
              >
                <option value="">Select Province</option>
                {data.provinces.map(province => (
                  <option key={province.id} value={province.id}>
                    {province.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Regency Select */}
            <div>
              <label htmlFor="regency" className="block text-sm font-medium text-gray-700 mb-2">
                Regency / City
              </label>
              <select
                id="regency"
                name="regency"
                value={selectedRegencyId}
                onChange={handleRegencyChange}
                disabled={!selectedProvinceId}
                className={`w-full px-3 py-2 border border-gray-300 rounded-md bg-white focus:outline-none focus:ring-1 focus:ring-blue-500 ${
                  !selectedProvinceId 
                    ? 'bg-gray-100 text-gray-400 cursor-not-allowed' 
                    : 'text-gray-900'
                }`}
              >
                <option value="">Select Regency / City</option>
                {filteredRegencies.map(regency => (
                  <option key={regency.id} value={regency.id}>
                    {regency.name}
                  </option>
                ))}
              </select>
            </div>

            {/* District Select */}
            <div>
              <label htmlFor="district" className="block text-sm font-medium text-gray-700 mb-2">
                District
              </label>
              <select
                id="district"
                name="district"
                value={selectedDistrictId}
                onChange={handleDistrictChange}
                disabled={!selectedRegencyId}
                className={`w-full px-3 py-2 border border-gray-300 rounded-md bg-white focus:outline-none focus:ring-1 focus:ring-blue-500 ${
                  !selectedRegencyId 
                    ? 'bg-gray-100 text-gray-400 cursor-not-allowed' 
                    : 'text-gray-900'
                }`}
              >
                <option value="">Select District</option>
                {filteredDistricts.map(district => (
                  <option key={district.id} value={district.id}>
                    {district.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Reset Button */}
          <button
            onClick={handleReset}
            className="mt-4 px-4 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-gray-500 transition-colors"
          >
            Reset Filters
          </button>
        </div>

        {/* Display Selected Region */}
        {selectedDistrict && (
          <div className="mt-12">
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-8">
              <h1 className="text-4xl font-bold text-gray-900 mb-2">
                {selectedDistrict.name}
              </h1>
              <p className="text-lg text-gray-600">
                {selectedRegency?.name}, {selectedProvince?.name}
              </p>
            </div>
          </div>
        )}

        {selectedRegency && !selectedDistrict && (
          <div className="mt-12">
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-8">
              <h1 className="text-4xl font-bold text-gray-900 mb-2">
                {selectedRegency.name}
              </h1>
              <p className="text-lg text-gray-600">
                {selectedProvince?.name}
              </p>
            </div>
          </div>
        )}

        {selectedProvince && !selectedRegency && (
          <div className="mt-12">
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-8">
              <h1 className="text-4xl font-bold text-gray-900 mb-2">
                {selectedProvince.name}
              </h1>
              <p className="text-lg text-gray-600">
                Province
              </p>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
