
import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [employees, setEmployees] = useState([])
  const [loading, setLoading] = useState(true)

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [position, setPosition] = useState('')

  const [editId, setEditId] = useState(null)
  const [message, setMessage] = useState('')

  const [phone, setPhone] = useState('')

  const API_URL = 'http://127.0.0.1:8000/api/employees'

  // Mengambil semua data pegawai
  const getEmployees = async () => {
    try {
      const response = await fetch(API_URL, {
        headers: { Accept: 'application/json' }
      })

      if (!response.ok) {
        throw new Error('Gagal mengambil data pegawai')
      }

      const data = await response.json()
      setEmployees(data.data)
    } catch (error) {
      setMessage(error.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    getEmployees()
  }, [])

  // Menyimpan atau mengubah data pegawai
  const saveEmployee = async (e) => {
    e.preventDefault()
    setMessage('')

    const isEditing = editId !== null

    try {
      const response = await fetch(
        isEditing ? `${API_URL}/${editId}` : API_URL,
        {
          method: isEditing ? 'PUT' : 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json'
          },
          body: JSON.stringify({ name, email, position, phone })
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(
          data.message || 'Gagal menyimpan data pegawai'
        )
      }

      setMessage(
        isEditing
          ? 'Data pegawai berhasil diubah!'
          : 'Pegawai berhasil ditambahkan!'
      )

      resetForm()
      getEmployees()
    } catch (error) {
      setMessage(error.message)
    }
  }

  // Mengisi form dengan data yang akan diedit
  const editEmployee = (employee) => {
    setEditId(employee.id)
    setName(employee.name)
    setEmail(employee.email)
    setPosition(employee.position || '')
    setPhone(employee.phone || '')
    setMessage('')
  }

  // Menghapus data pegawai
  const deleteEmployee = async (id) => {
    const confirmDelete = window.confirm(
      'Yakin ingin menghapus data pegawai ini?'
    )

    if (!confirmDelete) return

    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE',
        headers: {
          Accept: 'application/json'
        }
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Gagal menghapus data')
      }

      setMessage('Data pegawai berhasil dihapus!')
      getEmployees()

      if (editId === id) {
        resetForm()
      }
    } catch (error) {
      setMessage(error.message)
    }
  }

  // Mengosongkan form
  const resetForm = () => {
    setName('')
    setEmail('')
    setPosition('')
    setPhone('')
    setEditId(null)
  }

  return (
    <div>
      <h1>Data Pegawai</h1>
      <p>Daftar pegawai dari Laravel REST API</p>

      <h2>{editId ? 'Edit Pegawai' : 'Tambah Pegawai'}</h2>

      <form onSubmit={saveEmployee}>
        <input
          type="text"
          placeholder="Nama pegawai"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Posisi"
          value={position}
          onChange={(e) => setPosition(e.target.value)}
        />

        <input
        type="text"
        placeholder="Nomor telepon"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        />

        <button type="submit">
          {editId ? 'Update Pegawai' : 'Simpan Pegawai'}
        </button>

        {editId && (
          <button type="button" onClick={resetForm}>
            Batal
          </button>
        )}
      </form>

      {message && <p>{message}</p>}

      <h2>Daftar Pegawai</h2>

      {loading ? (
        <p>Memuat data...</p>
      ) : (
        <table border="1" cellPadding="10">
          <thead>
            <tr>
              <th>ID</th>
              <th>Nama</th>
              <th>Email</th>
              <th>Posisi</th>
              <th>Telepon</th>
              <th>Aksi</th>
            </tr>
          </thead>

          <tbody>
            {employees.length > 0 ? (
              employees.map((employee) => (
                <tr key={employee.id}>
                  <td>{employee.id}</td>
                  <td>{employee.name}</td>
                  <td>{employee.email}</td>
                  <td>{employee.position}</td>
                  <td>{employee.phone}</td>
                  <td>
                    <button
                      type="button"
                      onClick={() => editEmployee(employee)}
                    >
                      Edit
                    </button>

                    <button
                      type="button"
                      onClick={() => deleteEmployee(employee.id)}
                    >
                      Hapus
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6">Belum ada data pegawai</td>
              </tr>
            )}
          </tbody>
        </table>
      )}
    </div>
  )
}

export default App
