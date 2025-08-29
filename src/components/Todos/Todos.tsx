import React from "react";
import styles from "./Todos.module.scss";
import TodoList from "../TodoList/TodoList";

const Todos = () => {
  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <div className={styles.title}>todos</div>

        <TodoList />
      </div>
    </div>
  );
};

export default Todos;
