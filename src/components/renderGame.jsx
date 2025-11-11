export default function RenderGame({ ponyData, divClick }) {
  return (
    <div className="mainGrid">
      {ponyData.map((pony) => {
        return (
          <div
            className={pony.name}
            key={pony.name}
            onClick={() => divClick(pony.name)}
          >
            <img
              src={pony.image[0]}
              className={pony.name}
              alt={pony.name}
            ></img>
            <p>{pony.name}</p>
          </div>
        );
      })}
    </div>
  );
}

// in princesses we have an array of objects
// has princess names, imgURLS, ID's, maybe movie title?
//  to randomize it ..
