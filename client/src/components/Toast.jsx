export default function Toast({ message, type = 'success', onClose }) {
  if (!message) return null;

  const styles =
    type === 'error'
      ? 'border-error/30 bg-error-container text-on-error-container'
      : 'border-primary-green/30 bg-light-green text-dark-green';

  return (
    <div className="fixed bottom-5 right-5 z-50 max-w-sm">
      <div className={`flex items-center gap-3 rounded-xl border px-4 py-3 shadow-level-2 ${styles}`}>
        <span className="material-symbols-outlined text-lg">
          {type === 'error' ? 'error' : 'check_circle'}
        </span>
        <p className="text-sm font-medium">{message}</p>
        {onClose && (
          <button type="button" onClick={onClose} className="ml-2 opacity-70 hover:opacity-100">
            <span className="material-symbols-outlined text-base">close</span>
          </button>
        )}
      </div>
    </div>
  );
}
