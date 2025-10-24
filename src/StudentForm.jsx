import { useState, useEffect } from 'react';

function StudentForm({ isOpen, onClose, onSubmit, student, mode }) {
  const [formData, setFormData] = useState({
    nama: '',
    alamat: '',
    tgl_lahir: '',
    jurusan: '',
  });

  // useEffect untuk mengisi form saat mode 'edit'
  useEffect(() => {
    if (mode === 'edit' && student) {
      // Format tanggal ke YYYY-MM-DD untuk input type="date"
      const formattedDate = student.tgl_lahir ? new Date(student.tgl_lahir).toISOString().split('T')[0] : '';
      setFormData({
        nama: student.nama || '',
        alamat: student.alamat || '',
        tgl_lahir: formattedDate,
        jurusan: student.jurusan || '',
      });
    } else {
      // Reset form untuk mode 'add'
      setFormData({
        nama: '',
        alamat: '',
        tgl_lahir: '',
        jurusan: '',
      });
    }
  }, [isOpen, student, mode]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  if (!isOpen) return null;

  return (
    // Overlay
    <div className="fixed inset-0 bg-black bg-opacity-50 z-40 flex justify-center items-center">
      {/* Modal */}
      <div className="bg-white p-6 rounded-lg shadow-xl z-50 w-full max-w-md">
        <h2 className="text-2xl font-bold mb-4">{mode === 'edit' ? 'Edit Siswa' : 'Tambah Siswa'}</h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label htmlFor="nama" className="block text-gray-700 text-sm font-bold mb-2">Nama</label>
            <input type="text" name="nama" id="nama" value={formData.nama} onChange={handleChange} className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" required />
          </div>
          <div className="mb-4">
            <label htmlFor="alamat" className="block text-gray-700 text-sm font-bold mb-2">Alamat</label>
            <input type="text" name="alamat" id="alamat" value={formData.alamat} onChange={handleChange} className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" required />
          </div>
          <div className="mb-4">
            <label htmlFor="tgl_lahir" className="block text-gray-700 text-sm font-bold mb-2">Tanggal Lahir</label>
            <input type="date" name="tgl_lahir" id="tgl_lahir" value={formData.tgl_lahir} onChange={handleChange} className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" required />
          </div>
          <div className="mb-4">
            <label htmlFor="jurusan" className="block text-gray-700 text-sm font-bold mb-2">Jurusan</label>
            <input type="text" name="jurusan" id="jurusan" value={formData.jurusan} onChange={handleChange} className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" required />
          </div>
          <div className="flex items-center justify-end">
            <button type="button" onClick={onClose} className="bg-gray-500 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline mr-2">
              Batal
            </button>
            <button type="submit" className="bg-indigo-500 hover:bg-indigo-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline">
              Simpan
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default StudentForm;