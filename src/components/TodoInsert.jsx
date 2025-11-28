const TodoInsertForm = styled.form`
  display: flex;
  background: #495057;
  justify-content: space-between;
  input {
    background: none;
    outline: none;
    border: none;
    padding: 0.5rem;
    font-size: 1.125rem;
    line-height: 1.5;
    color: white;
    &:placeholder {
      color: #dee2e6;
    }
  }
  button {
    background: none;
    outline: none;
    border: none;
    background: #868e96;
    color: white;
    padding: 0 1rem;
    font-size: 1.5rem;
    align-items: center;
    cursor: pointer;
    transition: 0.1s background ease-in;
    &:hover {
      background: #adb5bd;
    }
  }
`;
import React, { useState } from "react";
import { MdAdd } from "react-icons/md";
import styled from "styled-components";
export default function TodoInsert({onInsert}) {
    const [value, setValue]=useState("");
    const onChange=(e)=>setValue(e.target.value);
    const onSubmit= (e)=>{
        onInsert(value);
        setValue("");
        e.preventDefault(); // submit 이벤트 새로고침 방지
    };
  return (
    <TodoInsertForm onSubmit={onSubmit}>
      <input onChange={onChange} 
      value={value} 
      placeholder="할 일을 입력하세요">
      </input>
      <button type="submit">
        <MdAdd />
      </button>
    </TodoInsertForm>
  );
}
