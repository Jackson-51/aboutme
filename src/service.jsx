import "./service.css";

const Service = () => {
  return (
    <div className="service">
      <div className="service-content">
        <div className="title">
          <h1>SERVICE</h1>
          <p>My Service</p>
        </div>
        <div className="service-grid">
          <div className="service-item one">
            <lord-icon
              src="https://cdn.lordicon.com/ailnzwyn.json"
              trigger="morph"
              state="morph-code"
              style={{ width: "100px", height: "100px" }}
              colors="primary:#6e20ec,secondary:#fff"
              target=".one"
            ></lord-icon>
            <b>Web Development</b>
            <p>
              Transforming your ideas into functional, dynamic websites. We handle the technical complexity so you can focus on growing your business.
            </p>
          </div>

          <div className="service-item two">
            <lord-icon
              src="https://cdn.lordicon.com/bjxtqill.json"
              trigger="hover"
              target=".two"
              colors="primary:#6e20ec,secondary:#fff"
              style={{ width: "100px", height: "100px" }}
            ></lord-icon>
            <b>3D Design</b>
            <p>
              From initial concept to final render, we craft immersive 3D worlds and models that captivate your audience and showcase your vision like never before
            </p>
          </div>

          <div className="service-item three">
            <lord-icon
              src="https://cdn.lordicon.com/exymduqj.json"
              trigger="hover"
              target=".three"
              colors="primary:#6e20ec,secondary:#fff"
              style={{ width: "100px", height: "100px" }}
            ></lord-icon>
            <b>Design Trend</b>
            <p>
              We translate the latest design trends into functional strategies that enhance user engagement and keep your interface looking modern and intuitive.
            </p>
          </div>

          <div className="service-item four">
            <lord-icon
              src="https://cdn.lordicon.com/rzgcaxjz.json"
              trigger="hover"
              target=".four"
              colors="primary:#6e20ec,secondary:#fff"
              style={{ width: "100px", height: "100px" }}
            ></lord-icon>
            <b>Customize Support</b>
            <p>
              Your needs are unique. We offer tailored solutions and dedicated support to ensure your website or software continues to perform perfectly long after the initial launch.
            </p>
          </div>

          <div className="service-item five">
            <lord-icon
              src="https://cdn.lordicon.com/jectmwqf.json"
              trigger="hover"
              target=".five"
              colors="primary:#6e20ec,secondary:#fff"
              style={{ width: "100px", height: "100px" }}
            ></lord-icon>
            <b>Branding</b>
            <p>
              More than just a logo. We develop a complete brand strategy that defines your voice, connects with your target audience, and sets you apart from the competition.
            </p>
          </div>

          <div className="service-item six">
            <lord-icon
              src="https://cdn.lordicon.com/fcyboqbm.json"
              trigger="hover"
              target=".six"
              colors="primary:#6e20ec,secondary:#fff"
              style={{ width: "100px", height: "100px" }}
            ></lord-icon>
            <b>Marketing</b>
            <p>
              Drive growth and increase visibility with our data-driven digital marketing strategies. We specialize in SEO, content marketing, and social media campaigns that deliver measurable results.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Service;
