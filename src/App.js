// import logo from './logo.svg';
import './App.css';
import Header from './MyComponets/Header';
import { Footer } from './MyComponets/Footer';
import { TodoItem } from './MyComponets/TodoItem';
import { Todo } from './MyComponets/Todo';

function App() {
  const onDelete = (todo) => {
    console.log("I am onDelete of todo", todo);
  }
  let todos = [
    {
      sno: 1,
      title: "Go to the market",
      desc: "You need to go to the market to buy some vegetables"
    },
    {
      sno: 2,
      title: "Go to the mall",
      desc: "You need to go to the mall to buy some clothes"
    },
    {
      sno: 3,
      title: "Go to the school",
      desc: "You need to go to the school to meet your friends"
    }
  ]
  return (
    <>
      <Header title="My Todo App" searchBar={false} />
      <Todo todos={todos} onDelete={onDelete} />
      <Footer />

    </>

  );
}

export default App;
