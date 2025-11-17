import Calendar from './components/Calendar';
import styles from './components/Calendar.module.css';

function App() {
  return (
    <div className={styles.calendar} > 
      <Calendar  date = {new Date()}/>
    </div>
  );
}

export default App;
