export type Task = {
  text: string;
  isComplete: boolean;
  onDelete: () => void;
  onChange: (field: string, value: string | boolean) => void;
};

export default function Task(props: Task) {
  return (
    <>
      <input
        onChange={(e) => props.onChange('text', e.target.value)}
        value={props.text}
      />
      <input
        type="checkbox"
        onChange={() => props.onChange('isComplete', !props.isComplete)}
        checked={props.isComplete}
      />
      <button onClick={props.onDelete}>Delete Task </button>
    </>
  );
}
