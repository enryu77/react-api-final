import { useState } from 'react';
import axios from "axios";

export default function AddUserForm() {

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
  });

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      await axios.post(
        'https://jsonplaceholder.typicode.com/users',
        formData
      );

      alert('Data berhasil ditambahkan');

      setFormData({
        name: '',
        email: '',
        phone: '',
      });

    } catch (error) {

      alert('Gagal tambah data');

    }
  };

  return (

    <div style={styles.container}>

      <h2>Tambah User</h2>

      <form onSubmit={handleSubmit} style={styles.form}>

        <input
          type="text"
          name="name"
          placeholder="Nama"
          value={formData.name}
          onChange={handleChange}
          style={styles.input}
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          style={styles.input}
        />

        <input
          type="text"
          name="phone"
          placeholder="Phone"
          value={formData.phone}
          onChange={handleChange}
          style={styles.input}
        />

        <button type="submit" style={styles.button}>
          Simpan
        </button>

      </form>

    </div>
  );
}

const styles = {

  container: {
    marginBottom: '40px',
    textAlign: 'center',
  },

  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '15px',
    alignItems: 'center',
  },

  input: {
    width: '300px',
    padding: '12px',
    borderRadius: '8px',
    border: '1px solid gray',
    fontSize: '16px',
  },

  button: {
    padding: '12px 20px',
    border: 'none',
    borderRadius: '8px',
    backgroundColor: '#3498db',
    color: 'white',
    cursor: 'pointer',
    fontSize: '16px',
  },

};