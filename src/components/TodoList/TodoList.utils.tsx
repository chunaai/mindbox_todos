export const arrowIcon = (
  <svg
    width="24"
    height="16"
    viewBox="0 0 24 16"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M0 7L12 16L24 7V0L12 9L0 0V7Z" fill="black" />
  </svg>
);

export interface ITodo {
  id: number;
  text: string;
  checked: boolean;
}

export enum DisplayModeEnum {
  ALL = "ALL",
  ACTIVE = "ACTIVE",
  COMPLETED = "COMPLETED",
}

export const buttonsConfig = [
  {
    mode: DisplayModeEnum.ALL,
    text: "All",
  },
  {
    mode: DisplayModeEnum.ACTIVE,
    text: "Active",
  },
  {
    mode: DisplayModeEnum.COMPLETED,
    text: "Completed",
  },
];

export const genId = () => {
  return Math.floor(Math.random() * 100000);
};

export const checkedIcon = (
  <svg
    width="50"
    height="50"
    viewBox="0 0 50 50"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M13.5001 28.9998L22.0002 37.0001L37.5 14.5M49 25C49 38.2548 38.2548 49 25 49C11.7452 49 1 38.2548 1 25C1 11.7452 11.7452 1 25 1C38.2548 1 49 11.7452 49 25Z"
      stroke="#77C0AF"
      strokeWidth="2"
    />
  </svg>
);

export const uncheckedIcon = (
  <svg
    width="48"
    height="48"
    viewBox="0 0 48 48"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <circle cx="24" cy="24" r="23" stroke="#79C1B0" strokeWidth="2" />
  </svg>
);

export const filterTodos = (todo: ITodo, mode: DisplayModeEnum) => {
  switch (mode) {
    case DisplayModeEnum.ALL: {
      return true;
    }
    case DisplayModeEnum.ACTIVE: {
      return !todo.checked;
    }
    case DisplayModeEnum.COMPLETED: {
      return todo.checked;
    }
  }
};

export const cutText = (text: string) => {
  if (text.length > 150) return `${text.slice(0, 150).trim()}...`;
  return text;
};
