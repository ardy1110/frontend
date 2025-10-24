import { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css'

import StudentForm from './StudentForm';

function App() {
  const [students, setStudents] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentStudent, setCurrentStudent] = useState(null);
  const [modalMode, setModalMode] = useState('add'); 
  const API_URL = 'http://localhost:3000';


  const fetchStudents = async () => {
    try {
    
      const response = await axios.get(`${API_URL}/siswa`);
      setStudents(response.data);
    } catch (error) {

      console.error('Error fetching students:', error.response ? error.response.data : error.message);
    }
  };


  useEffect(() => {
    fetchStudents();
  }, []);


  const handleDelete = async (id) => {
    if (window.confirm('Apakah Anda yakin ingin menghapus siswa ini?')) {
      try {

        await axios.delete(`${API_URL}/siswa/${id}`);

        fetchStudents();
      } catch (error) {
        console.error('Error deleting student:', error.response ? error.response.data : error.message);
      }
    }
  };

  const handleOpenModal = (mode, student = null) => {
    setModalMode(mode);
    setCurrentStudent(student);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setCurrentStudent(null);
  };

  const handleFormSubmit = async (formData) => {
    try {
      if (modalMode === 'edit') {
        await axios.put(`${API_URL}/siswa/${currentStudent.id}`, formData);
      } else {
        await axios.post(`${API_URL}/siswa`, formData);
      }
      fetchStudents();
      handleCloseModal();
    } catch (error) {
      console.error('Error submitting form:', error.response ? error.response.data : error.message);
    }
  };

  return (

    <div className="bg-gray-100 min-h-screen">
      <div className="container mx-auto p-4 sm:p-6 lg:p-8">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-gray-800">Daftar Siswa</h1>
          <button 
            onClick={() => handleOpenModal('add')}
            className="bg-indigo-500 hover:bg-indigo-700 text-white font-bold py-2 px-4 rounded transition-colors duration-200"
          >
            + Tambah Siswa
          </button>
        </div>
        <div className="shadow-md rounded-lg overflow-hidden">
          <table className="min-w-full bg-white">
            <thead className="bg-gray-200 text-gray-600 uppercase text-sm leading-normal">
               <tr>
                 <th className="py-3 px-6 text-left">Nama</th>
                 <th className="py-3 px-6 text-left">Alamat</th>
                 <th className="py-3 px-6 text-left">Tanggal Lahir</th>
                 <th className="py-3 px-6 text-left">Jurusan</th>
                 <th className="py-3 px-6 text-center">Aksi</th>
               </tr>
            </thead>
            <tbody className="text-gray-700 text-sm font-light">
              {students.map((student) => (
                <tr key={student.id} className="border-b border-gray-200 hover:bg-gray-100">
                  <td className="py-3 px-6 text-left whitespace-nowrap">{student.nama}</td>
                  <td className="py-3 px-6 text-left">{student.alamat}</td>
                  <td className="py-3 px-6 text-left">{new Date(student.tgl_lahir).toLocaleDateString('id-ID', { year: 'numeric', month: 'long', day: 'numeric' })}</td>
                  <td className="py-3 px-6 text-left">{student.jurusan}</td>
                  <td className="py-3 px-6 text-center">
                    <button onClick={() => handleOpenModal('edit', student)} className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-1 px-3 rounded text-xs mr-2 transition-colors duration-200">Edit</button>
                    <button onClick={() => handleDelete(student.id)} className="bg-red-500 hover:bg-red-700 text-white font-bold py-1 px-3 rounded text-xs transition-colors duration-200">Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <StudentForm
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onSubmit={handleFormSubmit}
        student={currentStudent}
        mode={modalMode}
      />
    </div>
  )
}

export default App
