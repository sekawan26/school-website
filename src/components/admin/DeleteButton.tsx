"use client";

export function DeleteButton({
  id,
  action,
  label = "Hapus",
  confirm = "Yakin ingin menghapus?",
}: {
  id: string;
  action: (formData: FormData) => Promise<void>;
  label?: string;
  confirm?: string;
}) {
  return (
    <form
      action={action}
      onSubmit={(e) => {
        if (!window.confirm(confirm)) e.preventDefault();
      }}
      className="inline"
    >
      <input type="hidden" name="id" value={id} />
      <button
        type="submit"
        className="text-red-600 hover:text-red-800 text-sm font-medium"
      >
        {label}
      </button>
    </form>
  );
}
