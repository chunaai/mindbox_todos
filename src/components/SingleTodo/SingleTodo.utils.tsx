export interface ISingleTodo {
  id: number;
  text: string;
  checked: boolean;
  handleCheckTodo: (id: number) => void;
  index: number;
}
