import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import { HomeSection } from "../Data/HomeSection";
import "../Styles/Home.css";
import parse from "html-react-parser";

function Home() {
  return (
    <>
      <Navbar />
      <div className="wrapper">
        {/* Home */}
        <section id="home">
          <img src={HomeSection.image} />
          <div className="kolom">{parse(HomeSection.content)}</div>
        </section>

        {/* Course */}
        <section id="courses">
          <div className="kolom">
            {parse(HomeSection.courseContent)}
          </div>
          <img src={HomeSection.courseImage} />
        </section>
      </div>
      <Footer />
    </>
  );
}

export default Home;
