import { formatDistanceToNow } from "date-fns";

interface DonationCardProps {
  id: string;
  title: string;
  description?: string;
  quantity: number;
  unit: string;
  expiresAt: string;
  address: string;
  donor: { name: string };
  onClaim: (id: string) => void;
}

export function DonationCard({
  id, title, description, quantity, unit, expiresAt, address, donor, onClaim
}: DonationCardProps) {
  const expiresIn = formatDistanceToNow(new Date(expiresAt), { addSuffix: true });

  return (
    <div className="bg-white rounded-xl shadow-md p-5 border border-gray-100 hover:shadow-lg transition-shadow">
      <div className="flex justify-between items-start">
        <h3 className="text-lg font-semibold text-gray-800">{title}</h3>
        <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full">
          {quantity} {unit}
        </span>
      </div>
      {description && <p className="text-sm text-gray-500 mt-1">{description}</p>}
      <div className="mt-3 text-xs text-gray-400 space-y-1">
        <p>📍 {address}</p>
        <p>⏱ Expires {expiresIn}</p>
        <p>👤 Donated by {donor.name}</p>
      </div>
      <button
        onClick={() => onClaim(id)}
        className="mt-4 w-full py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 text-sm font-medium transition-colors"
      >
        Claim Donation
      </button>
    </div>
  );
}
