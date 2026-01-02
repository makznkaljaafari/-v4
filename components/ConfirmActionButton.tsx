import React, { useState } from 'react';

type Props = {
  label: string;
  onConfirm: () => Promise<any>;
  confirmMessage?: string;
  className?: string;
  disabled?: boolean;
};

export default function ConfirmActionButton({ label, onConfirm, confirmMessage = 'هل أنت متأكد؟', className, disabled }: Props) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleClick = async () => {
    if (disabled || loading) return;
    const ok = window.confirm(confirmMessage);
    if (!ok) return;
    setLoading(true);
    setError(null);
    try {
      await onConfirm();
    } catch (err: any) {
      console.error('Action failed', err);
      setError(err?.message || 'حدث خطأ غير متوقع');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <button className={className} onClick={handleClick} disabled={disabled || loading}>
        {loading ? 'جارٍ...' : label}
      </button>
      {error && <div className="text-red-500 text-xs mt-1">{error}</div>}
    </div>
  );
}
