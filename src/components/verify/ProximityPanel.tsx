import type { AmenityInfo } from "@/types/land";

export default function ProximityPanel({ amenities }: { amenities: AmenityInfo }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 text-sm text-slate-700">
      <p className="font-semibold text-slate-900">Proximity Analysis</p>
      <ul className="mt-2 space-y-1">
        <li>Nearest Hospital: {amenities.nearestHospitalKm.toFixed(1)} km</li>
        <li>Nearest School: {amenities.nearestSchoolKm.toFixed(1)} km</li>
        <li>Main Road Access: {amenities.mainRoadAccess ? "Yes" : "No"}</li>
      </ul>
    </div>
  );
}
