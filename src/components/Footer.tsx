type Credit = {
  author: string;
  url: string;
};

const CREDITS: Credit[] = [
  { url: "https://www.flaticon.com/free-icons/christmas", author: "Konkapp" },
];

const Footer = () => {
  return (
    <footer>
      <p className="text-center text-2xl font-bold p-4 opacity-70">Merry Christmas!</p>
      <p className="text-center p-4 opacity-60">
        Icons by{" "}
        {CREDITS.map((c, i) => (
          <span key={c.url}>
            <a href={c.url} className="underline">
              {c.author}
            </a>
            {i < CREDITS.length - 1 && ", "}
          </span>
        ))}{" "}
        from{" "}
        <a href="https://www.flaticon.com" className="underline">
          Flaticon
        </a>
      </p>
    </footer>
  );
};

export default Footer;
