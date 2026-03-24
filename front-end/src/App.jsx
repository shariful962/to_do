import React, { useEffect, useState } from "react";
import { FaRegEdit } from "react-icons/fa";
import { RiDeleteBin6Line } from "react-icons/ri";
import { baseApi } from "./api/baseApi";
import { endpoints } from "./api/endpoints";
import EditModal from "./component/EditModal";

const App = () => {
  const [formData, setFormData] = useState({ name: "", email: "" });
  const [studentData, setStudentData] = useState([]);
  const [loading, setLoading] = useState(false);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editStudent, setEditStudent] = useState(null);



  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
    // get users
   useEffect(()=>{
    const fetchStudentData = async()=>{
      try {
        setLoading(true);
        const res = await baseApi.get(endpoints.all_students);
        console.log(res.data);
        setStudentData(res.data)
        
      } catch (error) {
        console.log("Backend error", error)
      }finally{
        setLoading(false);
      }
    };
    fetchStudentData();
  },[])
  // post users

  const handleSubmit = async (e) => {
    e.preventDefault();
    if(!formData.name || !formData.email){
      alert("Name and email are required");
      return;
    }

    try {
      const res = await baseApi.post(endpoints.all_students,{
        name: formData.name,
        email: formData.email

      });
      setStudentData((prev)=>[...prev, res.data])
    } catch (error) {
      console.log(error);
    }

   
  };

  const handleEdit = (student) =>{
   setEditStudent(student);
   setIsModalOpen(true);
  }

  // patch student 

  const handleUpdate = async()=>{
    try {
      const res = await baseApi.patch(`${endpoints.all_students}${editStudent._id}`,{
        name: editStudent.name,
        email: editStudent.email
      
      })
        setStudentData((prev) =>
      prev.map((item) =>
        item._id === editStudent._id ? res.data : item
      )
    );

     
      setIsModalOpen(false);
      setEditStudent(null);
    } catch (error) {
      console.log(error)
    }
  }


  // delete student 

  const handleDelete = async(id) =>{
    const confirmDelete = window.confirm("Are you sure want to Delete");
    if(!confirmDelete) return;

    const res = await baseApi.delete(`${endpoints.all_students}${id}`)

    setStudentData((prev)=>prev.filter((item)=>item._id !== id))
   
  }



  return (
    <div className="bg-bgClr w-full min-h-screen px-4">
      <div className="max-w-[1280px] mx-auto">
        <h1 className="text-textClr font-bold text-[3rem] tracking-[-1.2px] pt-12 leading-12">
          Student Directory
        </h1>

        {/* input section  */}
        <div className="bg-white w-full  shadow-custom p-6 rounded-lg mt-12">
          <form
            className="w-full flex flex-col md:flex-row gap-7 md:items-end"
            onSubmit={handleSubmit}
          >
            {/* name section  */}
            <div className="flex flex-col gap-1 flex-1">
              <label className="label-control">Student Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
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
                value={formData.email}
                onChange={handleChange}
                className="w-full bg-[#F1F4FA] px-4 py-3 rounded outline-none "
                placeholder="student email"
              />
            </div>

            <div className="">
              <button className="bg-[#005FB8] text-white rounded px-4 py-3 cursor-pointer w-full max-w-[200px]">
                Add Student
              </button>
            </div>
          </form>
        </div>

        {/* table section  */}

        <div className="w-full shadow-custom border border-[#C2C6D44D]/30 rounded-lg mt-12 overflow-hidden">
          <table className="w-full table-fixed">
            {/* table header  */}
            <thead className="bg-[#F3F4F6]">
              <tr>
                <th className=" flex-1 text-left px-6 py-4 text-[11px] font-semibold uppercase tracking-[1.5px] text-[#6B7280]">
                  Student Name
                </th>
                <th className=" flex-1 text-left px-6 py-4 text-[11px] font-semibold uppercase tracking-[1.5px] text-[#6B7280]">
                  Email Address
                </th>
                <th className="w-[290px] text-right px-6 py-4 text-[11px] font-semibold uppercase tracking-[1.5px] text-[#6B7280]">
                  Actions
                </th>
              </tr>
            </thead>

            <tbody className="bg-white">
              {studentData.map((std, idx) => (
                <tr key={idx} className="border-b border-[#C2C6D44D]/30">
                  <td className="px-6 py-4 text-sm font-semibold">
                    {std.name}
                  </td>
                  <td className="px-6 py-4 text-sm font-medium text-textClr2/80">
                    {std.email}
                  </td>
                  <td className="px-6 py-4 text-right flex items-center justify-end gap-4">
                    <button className="cursor-pointer" onClick={()=>handleEdit(std)}>
                      <FaRegEdit size={18} />
                    </button>
                    <button className="cursor-pointer" onClick={()=>handleDelete(std._id)}>
                      <RiDeleteBin6Line size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr>
                <td
                  colSpan="3"
                  className="px-6 py-4 text-center text-sm text-[#6B7280]"
                >
                  <button className="bg-[#005FB8] text-white rounded px-4 py-2 cursor-pointer">
                    Load More Records
                  </button>
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>

      <EditModal
        isOpen={isModalOpen}
        setIsOpen = {setIsModalOpen}
        editStudent = {editStudent}
        setEditStudent = {setEditStudent}
        handleUpdate = {handleUpdate}

      />
    </div>
  );
};

export default App;
