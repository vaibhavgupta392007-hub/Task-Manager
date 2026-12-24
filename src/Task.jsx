export default function Task({
  title,
  completed,
  handleComplete,
  handleDelete,
}) {
  return (
    <li>
      {completed ? <del>{title}</del> : title}{" "}
      <button onClick={handleComplete}>
        {completed ? "Completed" : "Complete"}
      </button>
      <button onClick={handleDelete}>Delete</button>
    </li>
  );
}
