import React from "react";
import styles from "./SingleTodo.module.scss";
import { ISingleTodo } from "./SingleTodo.utils";
import { checkedIcon, uncheckedIcon } from "../TodoList/TodoList.utils";
import classNames from "classnames";

const SingleTodo: React.FC<ISingleTodo> = ({
  id,
  text,
  checked,
  handleCheckTodo,
  index,
}) => {
  return (
    <div className={styles.todo} data-testid={`single-todo-${index}`}>
      <div
        className={classNames(styles.circle, checked && "checked")}
        onClick={() => handleCheckTodo(id)}
        data-testid={`checkbox-todo-${index}`}
      >
        {checked ? (
          <div className={styles.iconWrap}>{checkedIcon}</div>
        ) : (
          <div className={styles.iconWrap}>{uncheckedIcon}</div>
        )}
      </div>

      <div
        className={classNames(styles.todoText, checked && styles.lineThrough)}
      >
        {text}
      </div>
    </div>
  );
};

export default SingleTodo;
