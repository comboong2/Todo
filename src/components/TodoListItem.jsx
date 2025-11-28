import {
  MdCheckBoxOutlineBlank,
  MdCheckBox,
  MdRemoveCircleOutline,
} from "react-icons/md";
import styled from "styled-components";

const TodoListItemDiv = styled.div`
  padding: 1rem;
  display: flex;
  align-items: center;
  &:nth-child(even) {
    background: #f8f9fa;
  }
  svg {
    font-size: 1.5rem;
  }
  &:not(:first-child) {
    border-top: 1px solid #dee2e6;
  }
`;
const CheckBoxDiv = styled.div`
  cursor: pointer;
  flex: 1; /* 차지할 수 있는 영역 모두 차지 */
  display: flex;
  align-items: center;
  svg {
    color: #22b8cf;
  }
  div {
    color: #adb5bd;
    text-decoration: ${(props) => (props.checked ? "line-through" : "none")};
  }
`;
const RemoveDiv = styled.div`
  display: flex;
  align-items: center;
  font-size: 1.5rem;
  color: #ff6b6b;
  cursor: pointer;
  &:hover {
    color: #ff8787;
  }
`;

export default function TodoListItem({todo, setTodos}) {
    const onChecked=()=>{
        setTodos((prev)=>
        prev.map((t)=>(t.id===todo.id?{...t, checked:!t.checked}:t))
    ); // prev ->현재 state 배열, todo -> 단건
    }
    const onRemove=(e)=>{
         setTodos((prev)=>prev.filter((t)=>(t.id!==todo.id)) )
         e.stopPropagation(); // 이벤트 버블링 방지
    };
  return (
    <TodoListItemDiv onClick={onChecked}>
      <CheckBoxDiv checked={todo.checked}>
        {todo.checked ? <MdCheckBox /> : <MdCheckBoxOutlineBlank />}
        <div>{todo.text}</div>
      </CheckBoxDiv>
      <RemoveDiv onClick={onRemove}>
        <MdRemoveCircleOutline />
      </RemoveDiv>
    </TodoListItemDiv>
  );
}
