import React, { useEffect, useMemo, useState } from "react";
import styles from "./TodoList.module.scss";
import classNames from "classnames";
import {
  arrowIcon,
  buttonsConfig,
  cutText,
  DisplayModeEnum,
  filterTodos,
  genId,
  ITodo,
} from "./TodoList.utils";
import SingleTodo from "../SingleTodo/SingleTodo";

const TodoList = () => {
  const [text, setText] = useState<string>("");
  const [todos, setTodos] = useState<ITodo[]>([]);

  const [mode, setMode] = useState<DisplayModeEnum>(DisplayModeEnum.ALL);

  const handleChangeText = (value: string) => {
    setText(value);
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter") {
      handleAddTodo();
    }
  };

  const handleSwitchMode = (mode: DisplayModeEnum) => {
    setMode(mode);
  };

  const handleClear = () => {
    setTodos((prev) => prev.filter((todo) => !todo.checked));
  };

  const handleAddTodo = () => {
    if (!text) return;

    const template = {
      id: genId(),
      text: cutText(text),
      checked: false,
    };

    setTodos((prev) => [template, ...prev]);
    setText("");
    if (mode === DisplayModeEnum.COMPLETED) setMode(DisplayModeEnum.ACTIVE);
  };

  const handleCheckTodo = (id: number) => {
    setTodos((prev) =>
      prev.map((todo) => {
        if (todo.id === id) {
          return {
            ...todo,
            checked: !todo.checked,
          };
        }
        return todo;
      })
    );
  };

  const displayList = useMemo(
    () => todos.filter((todo) => filterTodos(todo, mode)),
    [mode, todos]
  );

  const todosLeft = useMemo(
    () => todos.filter((todo) => !todo.checked).length,
    [todos]
  );

  const isDisableAdd = useMemo(() => !text, [text]);

  const isDisableClearAll = useMemo(
    () => todos.filter((todo) => todo.checked).length === 0,
    [todos]
  );

  return (
    <div
      className={classNames(styles.listWrapper, styles.underPages)}
      data-testid="listWrapper"
    >
      <div className={styles.list}>
        <div className={styles.inputAndList}>
          <div className={styles.inputWrap}>
            <div className={styles.mark}>{arrowIcon}</div>

            <div className={styles.inputContainer}>
              <input
                className={styles.input}
                type="text"
                onChange={(e) => handleChangeText(e.target.value)}
                value={text}
                placeholder="What needs to be done?"
                onKeyDown={handleKeyDown}
                data-testid="todo-input"
              />
            </div>

            <div
              className={classNames(
                styles.addBtn,
                isDisableAdd && styles.addBtnDisabled
              )}
              onClick={() => handleAddTodo()}
              data-testid="button-add-todo"
            >
              Add Todo
            </div>
          </div>

          <div className={styles.todos} data-testId={"todos-list"}>
            {displayList.map((todo, index) => {
              return (
                <SingleTodo
                  key={`${todo.id}`}
                  id={todo.id}
                  text={todo.text}
                  checked={todo.checked}
                  handleCheckTodo={handleCheckTodo}
                  index={index}
                />
              );
            })}
          </div>
        </div>

        <div className={styles.bottomSettings}>
          <div className={styles.leftTodos}>
            {todosLeft > 0 ? `${todosLeft} items left` : "All completed"}
          </div>

          <div className={styles.switch}>
            {buttonsConfig.map((btn) => {
              return (
                <button
                  key={btn.mode}
                  className={classNames(
                    styles.buttonSwitch,
                    mode === btn.mode && styles.checkedBtn
                  )}
                  onClick={() => handleSwitchMode(btn.mode)}
                >
                  {btn.text}
                </button>
              );
            })}
          </div>

          <div
            className={classNames(
              styles.clear,
              isDisableClearAll && styles.clearDisabled
            )}
            onClick={() => !isDisableClearAll && handleClear()}
            data-testid="clear-button"
          >
            Clear completed
          </div>
        </div>
      </div>

      <div className={classNames(styles.underPage, styles.underPage_1)} />
      <div className={classNames(styles.underPage, styles.underPage_2)} />
    </div>
  );
};

export default TodoList;
