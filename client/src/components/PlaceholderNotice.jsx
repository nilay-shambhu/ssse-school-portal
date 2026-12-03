export default function PlaceholderNotice({ text }) {
  return (
    <div className="inline-flex items-center gap-1.5 rounded-full border border-tree-brown/20 bg-surface-container-low px-3 py-1 text-[11px] font-medium text-tree-brown">
      <span className="material-symbols-outlined text-sm">edit_note</span>
      <span>{text || 'Editable Placeholder — To be verified with the school'}</span>
    </div>
  );
}
