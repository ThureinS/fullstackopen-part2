import Part from "./Part";

const Content = ({ content }) => {
  const total = content.reduce((sum, current) => {
    sum += current.exercises;
    return sum;
  }, 0);

  return (
    <div>
      {content.map((part) => (
        <Part key={part.id} name={part.name} exercise={part.exercises} />
      ))}
      <p>total of {total} exercises</p>
    </div>
  );
};

export default Content;
