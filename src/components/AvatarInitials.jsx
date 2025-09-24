export default function AvatarInitials({ name }) {
  const getInitials = (fullName) => {
    try {
      if (!fullName || typeof fullName !== 'string' || fullName.trim() === '') {
        return 'US';
      }
      const words = fullName.trim().split(' ').filter(word => word.length > 0);
      if (words.length === 0) return 'US';
      return words.slice(0, 2).map(word => word[0]).join('').toUpperCase();
    } catch {
      return 'US';
    }
  };

  const initials = getInitials(name);

  return (
    <div className="h-10 w-10 rounded-full bg-gradient-to-br from-orange-500 via-red-500 to-amber-500 text-white grid place-items-center font-semibold" aria-hidden="true">
      <span className="text-xs">{initials}</span>
    </div>
  );
}