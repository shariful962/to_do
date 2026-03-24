import React from "react";

const EditModal = ({
  isOpen,
  setIsOpen,
  editStudent,
  setEditStudent,
  handleUpdate,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/30 bg-opacity-40 flex justify-center items-center">
      <div className="bg-white p-6 rounded-md w-full max-w-lg">
        <h2 className="text-xl font-bold mb-4">Edit Student</h2>

        {/* name section  */}
        <div className="flex flex-col gap-1 flex-1 my-4">
          <label className="label-control">Student Name</label>
          <input
            type="text"
            name="name"
            value={editStudent?.name || ""}
            onChange={(e) =>
              setEditStudent({ ...editStudent, name: e.target.value })
            }
            className="w-full bg-[#F1F4FA] px-4 py-3 rounded outline-none "
            placeholder="student name"
          />
        </div>
        {/* email section   */}
        <div className="flex flex-col gap-1 flex-1">
          <label className="label-control">Student Email</label>
          <input
            type="email"
            name="email"
            value={editStudent?.email || ""}
            onChange={(e) =>
              setEditStudent({ ...editStudent, email: e.target.value })
            }
            className="w-full bg-[#F1F4FA] px-4 py-3 rounded outline-none "
            placeholder="student email"
          />
        </div>

        <div className="flex justify-end gap-3 mt-4">
          <button
            onClick={() => setIsOpen(false)}
            className="px-4 py-2 bg-gray-300 rounded cursor-pointer"
          >
            Cancel
          </button>

          <button
            onClick={handleUpdate}
            className="px-4 py-2 bg-blue-600 text-white rounded cursor-pointer"
          >
            Update
          </button>
        </div>
      </div>
    </div>
  );
};

export default EditModal;
