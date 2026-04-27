import Header from "./components/Header.jsx";
import Entry from "./components/Entry.jsx";
import travelDatas from "./travel-journal-data.js";

export default function App() {
  const travelDataElements = travelDatas.map((data) => (
    <Entry
      key={data.id}
      image={data.img}
      title={data.title}
      country={data.country}
      googleMapsLink={data.googleMapsLink}
      text={data.text}
    />
  ));
  return (
    <>
      <Header />
      {travelDataElements}
    </>
  );
}
