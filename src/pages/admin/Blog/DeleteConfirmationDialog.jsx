const DeleteConfirmationDialog = ({ onCancel, onConfirm }) => (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
    <div className="w-full max-w-md rounded-lg bg-white p-6">
      <h3 className="mb-4 text-lg font-medium text-primary-10">
        Confirm Delete
      </h3>
      <p className="mb-6 text-neutral-40">
        Are you sure you want to delete this blog post?
      </p>
      <div className="flex justify-end space-x-3">
        <button
          onClick={onCancel}
          className="rounded-full border border-neutral-40 px-4 py-2 text-neutral-40 hover:bg-neutral-90"
        >
          Cancel
        </button>
        <button
          onClick={onConfirm}
          className="rounded-full bg-error-50 px-4 py-2 text-white hover:bg-error-40"
        >
          Delete
        </button>
      </div>
    </div>
  </div>
);

export default DeleteConfirmationDialog;
