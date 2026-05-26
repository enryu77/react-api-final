import UserList from './components/UserList';
import AddUserForm from './components/AddUserForm';

function App() {

  return (
    <div style={styles.container}>

      <h1 style={styles.title}>
        React API App
      </h1>

      <AddUserForm />

      <UserList />

    </div>
  );
}

const styles = {

  container: {
    maxWidth: '1000px',
    margin: '0 auto',
    padding: '20px',
    color: 'white',
    fontFamily: 'Arial',
  },

  title: {
    textAlign: 'center',
    marginBottom: '30px',
  },

};

export default App;