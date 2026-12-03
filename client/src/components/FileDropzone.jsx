import { useRef, useState } from 'react';

const ALLOWED_TYPES = ['application/pdf', 'image/jpeg', 'image/png'];
const ALLOWED_EXTENSIONS = ['.pdf', '.jpg', '.jpeg', '.png'];
const MAX_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB

export default function FileDropzone({ label, files = [], onChange, multiple = false, helperText }) {
  const inputRef = useRef(null);
  const [error, setError] = useState('');

  const validateAndEmit = (selectedList) => {
    setError('');
    const validFiles = [];
    for (const file of Array.from(selectedList)) {
      const ext = '.' + file.name.split('.').pop().toLowerCase();
      if (!ALLOWED_TYPES.includes(file.type) && !ALLOWED_EXTENSIONS.includes(ext)) {
        setError(`"${file.name}" is not a supported format. Allowed: PDF, JPG, JPEG, PNG.`);
        continue;
      }
      if (file.size > MAX_SIZE_BYTES) {
        setError(`"${file.name}" exceeds the 5 MB file size limit.`);
        continue;
      }
      validFiles.push(file);
    }

    if (validFiles.length > 0) {
      onChange(multiple ? [...files, ...validFiles] : [validFiles[0]]);
    }
  };

  const removeFile = (idx) => {
    onChange(files.filter((_, i) => i !== idx));
  };

  return (
    <div className="space-y-2">
      {label && <label className="block text-xs font-semibold uppercase tracking-wide text-charcoal">{label}</label>}
      <div
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();
          validateAndEmit(e.dataTransfer.files);
        }}
        onClick={() => inputRef.current?.click()}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => e.key === 'Enter' && inputRef.current?.click()}
        className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-primary-green/40 bg-light-green/50 px-4 py-6 text-center transition-colors hover:border-dark-green hover:bg-light-green"
      >
        <span className="material-symbols-outlined mb-2 text-3xl text-dark-green">upload_file</span>
        <p className="text-sm font-semibold text-charcoal">
          Click to browse or drag &amp; drop
        </p>
        <p className="mt-1 text-xs text-on-surface-variant">
          {helperText || 'PDF, JPG, JPEG, or PNG — Max 5 MB per file'}
        </p>
        <input
          ref={inputRef}
          type="file"
          multiple={multiple}
          accept=".pdf,.jpg,.jpeg,.png"
          className="hidden"
          onChange={(e) => validateAndEmit(e.target.files)}
        />
      </div>

      {error && (
        <p className="flex items-center gap-1.5 text-xs font-medium text-error">
          <span className="material-symbols-outlined text-sm">error</span>
          {error}
        </p>
      )}

      {files.length > 0 && (
        <ul className="space-y-1.5 pt-1">
          {files.map((file, idx) => (
            <li
              key={`${file.name}-${idx}`}
              className="flex items-center justify-between rounded-lg border border-primary-green/20 bg-white px-3 py-2 text-xs"
            >
              <span className="truncate font-medium text-charcoal">
                {file.name} ({(file.size / 1024 / 1024).toFixed(2)} MB)
              </span>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  removeFile(idx);
                }}
                className="ml-2 text-error hover:underline"
              >
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
