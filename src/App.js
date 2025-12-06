import UserInfo from "./UserInfo.jsx";
import Counter from "./TodoApp.jsx";

function App() {
  return (
    <div>
      <h1>My React App</h1>

      {/* User Info Component */}
      <UserInfo />

      {/* Counter / Todo Component */}
      <TodoApp />
    </div>
  );
}
export default Counter;