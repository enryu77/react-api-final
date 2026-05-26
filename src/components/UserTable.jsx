export default function UserTable({ users }) {

  return (

    <table style={styles.table}>

      <thead>
        <tr>
          <th>ID</th>
          <th>Nama</th>
          <th>Email</th>
          <th>Phone</th>
        </tr>
      </thead>

      <tbody>

        {users.map((user) => (

          <tr key={user.id}>
            <td>{user.id}</td>
            <td>{user.name}</td>
            <td>{user.email}</td>
            <td>{user.phone}</td>
          </tr>

        ))}

      </tbody>

    </table>
  );
}

const styles = {

  table: {
    width: '100%',
    borderCollapse: 'collapse',
    marginTop: '20px',
  },

};