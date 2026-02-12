import Searchbar from "./Searchbar";

const Navbar = () => {
  const logo = "logo";
  const nav_links = ["Home", "About", "Contact", "Gallery"];
  return (
    <div>
      <nav className="flex justify-between items-center p-4 shadow rounded m-4 bg-black/90 backdrop-blur-2xl text-white">
        <h1>{logo}</h1>
        <Searchbar />
        <ul className="flex items-center gap-2 cursor-pointer">
          {nav_links.map((link, key) => (
            <li key={key}>{link}</li>
          ))}
        </ul>
      </nav>
    </div>
  );
};

export default Navbar;
