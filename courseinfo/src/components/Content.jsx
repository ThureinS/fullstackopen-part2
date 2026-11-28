import Part from "./Part";

const Content = ({ content }) => {
  return (
    <div>
      {content.map((part) => (
        <Part key={part.id} name={part.name} exercise={part.exercises} />
      ))}
    </div>
  );
};

export default Content;
