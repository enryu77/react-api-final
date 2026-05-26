import { useEffect, useState } from 'react';
import axios from 'axios';

import UserTable from './UserTable';
import LoadingSpinner from './LoadingSpinner';

export default function UserList() {

  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {

    setLoading(true);

    try {

      const response = await axios.get(
        'https://jsonplaceholder.typicode.com/users'
      );

      setUsers(response.data);

      setError('');

    } catch (error) {

      setError('Gagal mengambil data API');

    } finally {

      setLoading(false);

    }
  };

  const filteredUsers = users.filter(user =>
    user.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return <LoadingSpinner />;
  }

  if (error) {
    return <h2>{error}</h2>;
  }

  return (
    <div style={styles.container}>

      <h1>Daftar User</h1>

      <input
        type="text"
        placeholder="Cari user..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        style={styles.search}
      />

      <br /><br />

      <UserTable users={filteredUsers} />

      <br />

      <button onClick={fetchUsers} style={styles.button}>
        Refresh Data
      </button>

    </div>
  );
}

const styles = {

  container: {
    textAlign: 'center',
  },

  search: {
    width: '300px',
    padding: '10px',
    borderRadius: '8px',
    border: '1px solid gray',
    fontSize: '16px',
  },

  button: {
    padding: '10px 20px',
    border: 'none',
    borderRadius: '8px',
    backgroundColor: '#2ecc71',
    color: 'white',
    cursor: 'pointer',
    fontSize: '16px',
  },

};