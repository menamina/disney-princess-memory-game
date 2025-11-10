export default function RenderGame(princessData, counter, counterUpdater) {
  return (
    <div className="mainGrid">
      {princessData.map((princess) => {
        return (
          <div className={princess.name} key={princess.name}>
            <img
              src={princess.imageUrl}
              className={princess.name}
              alt={princess.name}
            ></img>
            <p>
              {princess.name} from {princess.films[0]}
            </p>
          </div>
        );
      })}
    </div>
  );
}

// in princesses we have an array of objects
// has princess names, imgURLS, ID's, maybe movie title?
