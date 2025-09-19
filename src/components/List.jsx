const peoples = ["Avazbek", "Azambek", "Sardorbek", "Jamshid"];

function List() {
  return (
    <div>
      <ul>
        {peoples.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

export default List;
