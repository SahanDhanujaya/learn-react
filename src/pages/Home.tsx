import Card from "../component/Card";
import Navbar from "../component/Navbar";
import Table from "../component/Table";

const Home = () => {
  return (
    <div>
      <Navbar />
      <div className="flex">
        <Card />
        <Card />
        <Card />
      </div>
      <Table />
    </div>
  );
};

export default Home;
