export default function Entry(props) {
  return (
    <article className="main-article">
      <img className="main-image" src={props.image.src} alt={props.image.alt} />
      <div className="info">
        <a href={props.googleMapsLink}>View on Google Maps</a>
        <h2>{props.title}</h2>
        <p>{props.text}</p>
      </div>
    </article>
  );
}
