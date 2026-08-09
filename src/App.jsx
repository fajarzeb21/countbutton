import Profile from "./components/Profile";
import Counter from "./components/Counter"; 
function App() {
  return (
    <div>
      <Profile name="Fajar" age={20} />
      <Profile name="Shaiza" age={21} />
      
      <Counter />  
    </div>
  );
}
export default App;