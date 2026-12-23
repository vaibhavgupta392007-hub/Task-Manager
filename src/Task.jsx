export default function Task({ title, completed, handleComplete }) {
  return (
    <li>
      {completed ? <del>{title}</del> : title}{" "}
      <button onClick={() => handleComplete()}>
        {completed ? "Completed" : "Pending"}
      </button>
    </li>
  );
}
