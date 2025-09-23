export default function AvatarInitials({ name }) {
  const initials = name.split(" ").map(p => p[0]).slice(0,2).join("").toUpperCase();
  return (
    <div className="h-10 w-10 shrink-0 rounded-full bg-gradient-to-br from-orange-500 via-red-500 to-amber-500 text-white grid place-items-center font-bold">
      <span className="text-xs">{initials}</span>
    </div>
  );
}