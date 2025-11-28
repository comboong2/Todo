import TodoListItem from "./TodoListItem";

export default function TodoList({ todos, setTodos }) {
  return (
    <div>
        {todos.map((todo)=>(
            <TodoListItem todo={todo} key={todo.id} setTodos={setTodos}/>
        ))}
    </div>
  );
}
