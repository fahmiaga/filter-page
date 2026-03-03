import { useSearchParams, useLoaderData } from "react-router-dom";

// SelectInput Component
function SelectInput({
  label,
  id,
  name,
  value,
  onChange,
  options,
  disabled = false,
  placeholder = "Pilih...",
  icon,
}) {
  return (
    <div className="mb-6">
      <label
        htmlFor={id}
        className="block text-xs font-semibold text-gray-600 uppercase tracking-widest mb-3"
      >
        {icon && <span className="inline-block mr-2">{icon}</span>}
        {label}
      </label>
      <select
        id={id}
        name={name}
        value={value}
        onChange={onChange}
        disabled={disabled}
        className={`w-full px-4 py-3 border border-gray-300 rounded-lg text-sm appearance-none bg-white cursor-pointer transition-all focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
          disabled
            ? "bg-gray-100 text-gray-400 cursor-not-allowed opacity-60"
            : "text-gray-900 hover:border-gray-400"
        }`}
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%23666' d='M6 9L1 4h10z'/%3E%3C/svg%3E")`,
          backgroundRepeat: "no-repeat",
          backgroundPosition: "right 1rem center",
          paddingRight: "2.5rem",
        }}
      >
        <option value="">{placeholder}</option>
        {options.map((option) => (
          <option key={option.id} value={option.id}>
            {option.name}
          </option>
        ))}
      </select>
    </div>
  );
}

// Header Component
function Header({ selectedProvince, selectedRegency, selectedDistrict }) {
  return (
    <nav className="w-full border-b border-gray-200 px-8 py-4">
      <div className="breadcrumb text-xs text-gray-500 uppercase tracking-wide">
        <span>Indonesia</span>
        {selectedProvince && (
          <>
            <span className="mx-2">&rsaquo;</span>
            <span>{selectedProvince.name}</span>
          </>
        )}
        {selectedRegency && (
          <>
            <span className="mx-2">&rsaquo;</span>
            <span>{selectedRegency.name}</span>
          </>
        )}
        {selectedDistrict && (
          <>
            <span className="mx-2">&rsaquo;</span>
            <span>{selectedDistrict.name}</span>
          </>
        )}
      </div>
    </nav>
  );
}

// Sidebar Component
function Sidebar({
  data,
  selectedProvinceId,
  selectedRegencyId,
  selectedDistrictId,
  filteredRegencies,
  filteredDistricts,
  onProvinceChange,
  onRegencyChange,
  onDistrictChange,
  onReset,
}) {
  return (
    <div className="w-1/6 bg-gray-50 border-r border-gray-200 px-4 flex flex-col">
      <div className="flex items-center mb-8 mt-8">
        <span>🌍</span>
        <h4>Frontend Assessment</h4>
      </div>
      <h2 className="text-xs font-semibold text-gray-500 uppercase tracking-widest mb-6 pl-8">
        Filter Wilayah
      </h2>

      {/* Province Select */}
      <SelectInput
        label="Provinsi"
        id="province"
        name="province"
        value={selectedProvinceId}
        onChange={onProvinceChange}
        options={data.provinces}
        placeholder="Pilih Provinsi"
        icon="📍"
      />

      {/* Regency Select */}
      <SelectInput
        label="Kota/Kabupaten"
        id="regency"
        name="regency"
        value={selectedRegencyId}
        onChange={onRegencyChange}
        options={filteredRegencies}
        placeholder="Pilih Kota/Kabupaten"
        icon="🏙️"
        disabled={!selectedProvinceId}
      />

      {/* District Select */}
      <SelectInput
        label="Kecamatan"
        id="district"
        name="district"
        value={selectedDistrictId}
        onChange={onDistrictChange}
        options={filteredDistricts}
        placeholder="Pilih Kecamatan"
        icon="📌"
        disabled={!selectedRegencyId}
      />

      {/* Reset Button */}
      <button
        onClick={onReset}
        className="w-full px-4 py-2 border-2 border-blue-500 text-blue-500 rounded-md hover:bg-blue-50 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors font-semibold text-sm uppercase tracking-wide pointer-events-auto
"
      >
        ⟲ Reset
      </button>
    </div>
  );
}

// Content Area Component
function ContentArea({ selectedProvince, selectedRegency, selectedDistrict }) {
  return (
    <div className="flex-1 p-8 flex flex-col items-center text-center bg-gray-50">
      {/* Display Selected Region */}
      {selectedProvince && (
        <div className="mb-12">
          <p className="text-xs font-semibold text-blue-500 uppercase tracking-widest mb-2">
            Provinsi
          </p>
          <h1 className="text-5xl font-bold text-gray-900">
            {selectedProvince.name}
          </h1>
        </div>
      )}

      {selectedRegency && (
        <div className="mb-12">
          <p className="text-xs font-semibold text-blue-500 uppercase tracking-widest mb-2">
            Kota / Kabupaten
          </p>
          <h1 className="text-5xl font-bold text-gray-900">
            {selectedRegency.name}
          </h1>
        </div>
      )}

      {selectedDistrict && (
        <div className="mb-12">
          <p className="text-xs font-semibold text-blue-500 uppercase tracking-widest mb-2">
            Kecamatan
          </p>
          <h1 className="text-5xl font-bold text-gray-900">
            {selectedDistrict.name}
          </h1>
        </div>
      )}
    </div>
  );
}

// Main FilterPage Component
export default function FilterPage() {
  const data = useLoaderData();
  const [searchParams, setSearchParams] = useSearchParams();

  // Get current values from URL searchParams
  const selectedProvinceId = searchParams.get("province") || "";
  const selectedRegencyId = searchParams.get("regency") || "";
  const selectedDistrictId = searchParams.get("district") || "";

  // Get names from data for breadcrumb
  const selectedProvince = data.provinces.find(
    (p) => p.id === parseInt(selectedProvinceId),
  );
  const selectedRegency = data.regencies.find(
    (r) => r.id === parseInt(selectedRegencyId),
  );
  const selectedDistrict = data.districts.find(
    (d) => d.id === parseInt(selectedDistrictId),
  );

  // Filter regencies based on selected province
  const filteredRegencies = selectedProvinceId
    ? data.regencies.filter(
        (r) => r.province_id === parseInt(selectedProvinceId),
      )
    : [];

  // Filter districts based on selected regency
  const filteredDistricts = selectedRegencyId
    ? data.districts.filter((d) => d.regency_id === parseInt(selectedRegencyId))
    : [];

  // Handler for province change
  const handleProvinceChange = (e) => {
    const value = e.target.value;
    const newParams = new URLSearchParams();
    if (value) {
      newParams.set("province", value);
    }
    setSearchParams(newParams);
  };

  // Handler for regency change
  const handleRegencyChange = (e) => {
    const value = e.target.value;
    const newParams = new URLSearchParams(searchParams);
    if (value) {
      newParams.set("regency", value);
      newParams.delete("district");
    } else {
      newParams.delete("regency");
      newParams.delete("district");
    }
    setSearchParams(newParams);
  };

  // Handler for district change
  const handleDistrictChange = (e) => {
    const value = e.target.value;
    const newParams = new URLSearchParams(searchParams);
    if (value) {
      newParams.set("district", value);
    } else {
      newParams.delete("district");
    }
    setSearchParams(newParams);
  };

  // Handler for reset
  const handleReset = () => {
    setSearchParams({});
  };

  return (
    <main className="flex h-screen">
      <Sidebar
        data={data}
        selectedProvinceId={selectedProvinceId}
        selectedRegencyId={selectedRegencyId}
        selectedDistrictId={selectedDistrictId}
        filteredRegencies={filteredRegencies}
        filteredDistricts={filteredDistricts}
        onProvinceChange={handleProvinceChange}
        onRegencyChange={handleRegencyChange}
        onDistrictChange={handleDistrictChange}
        onReset={handleReset}
      />

      <div className="flex-1">
        <Header
          selectedProvince={selectedProvince}
          selectedRegency={selectedRegency}
          selectedDistrict={selectedDistrict}
        />
        <ContentArea
          selectedProvince={selectedProvince}
          selectedRegency={selectedRegency}
          selectedDistrict={selectedDistrict}
        />
      </div>
    </main>
  );
}
