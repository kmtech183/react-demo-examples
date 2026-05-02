function Profile({
  imageId,
  name,
  profession,
  awards,
  discovery,
  imageSize = 70,
}) {
  return (
    <section className="profile">
      <h2>{name}</h2>
      <img
        className="avatar"
        src={getImageUrl(imageId)}
        alt={name}
        width={imageSize}
        height={imageSize}
      />
      <ul>
        <li>
          <b>Profession: </b>
          {profession}
        </li>
        <li>
          <b>Awards: {awards.length} </b>({awards.join(",")})
        </li>
        <li>
          <b>Discovered: </b>
          {discovery}
        </li>
      </ul>
    </section>
  );
}

function getImageUrl(imageId, size = "s") {
  return "https://i.imgur.com/" + imageId + size + ".jpg";
}

export default function MultiPropExample() {
  return (
    <div
      style={{
        padding: "20px",
        border: "1px solid #ccc",
        margin: "10px",
      }}
    >
      <h2>Example 7: Multiple Props (Image Gallery)</h2>
      <h1>Notable Scientists</h1>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
        }}
      >
        <Profile
          name="Maria Skłodowska-Curie"
          imageId="szV5sdG"
          profession="physicist and chemist"
          discovery="polonium (chemical element)"
          awards={[
            "Nobel Prize in Physics",
            "Nobel Prize in Chemistry",
            "Davy Medal",
            "Matteucci Medal",
          ]}
        />

        <Profile
          name="Katsuko Saruhashi"
          imageId="YfeOqp2"
          profession="geochemist"
          discovery="a method for measuring carbon dioxide in seawater"
          awards={[
            "Nobel Prize in Physics",
            "Nobel Prize in Chemistry",
            "Davy Medal",
            "Matteucci Medal",
          ]}
        />
      </div>
    </div>
  );
}
