import React, { Component } from "react";
import $ from "jquery";
import { Link } from "react-router-dom";

export class Body extends Component {
  constructor(props) {
    super(props);
    this.state = {
      operators: [],
      operatorBusCount: {},
      loading: true,
    };
  }
  
  componentDidMount() {
    if (window.$) {
      $(function () {
        $("#slideImage").attr("src", "images/tt_screen1.png");
      });
    }
    this.handleHashNavigation();
    this.fetchOperators();
  }

  componentDidUpdate(prevProps) {
    // Handle hash when component updates
    if (this.props.location !== prevProps.location) {
      this.handleHashNavigation();
    }
  }

  handleHashNavigation = () => {
    const hash = window.location.hash;
    if (hash) {
      setTimeout(() => {
        const element = document.getElementById(hash.substring(1));
        if (element) {
          element.scrollIntoView({ behavior: "smooth" });
        }
      }, 100);
    }
  };

  fetchOperators = async () => {
    try {
      const response = await fetch(
        "https://touringtalkies.in/tt/aws/operator/getOperatorList.do"
      );
      const data = await response.json();

      if (Array.isArray(data)) {
        this.setState({ operators: data }, this.fetchBusCounts);
      } else {
        console.warn("Unexpected operator data:", data);
      }
    } catch (error) {
      console.error("Error fetching operators:", error);
    }
  };

  fetchBusCounts = async () => {
    const { operators } = this.state;
    if (!operators.length) return;

    try {
      // create array of promises for all operators
     const response = await fetch("http://touringtalkies.in/tt/aws/bus/getAllBus");
     const buses = await response.json();
      
     if (!Array.isArray(buses)) {
      console.warn("Unexpected bus data:", buses);
      return;
    }
      const operatorBusCount = {};
      buses.forEach((bus) => {
      if (bus.operatorId) {
        operatorBusCount[bus.operatorId] = (operatorBusCount[bus.operatorId] || 0) + 1;
      }
    });

      // update once after all results are fetched
      this.setState({ operatorBusCount, loading: false });
    } catch (error) {
      console.error("Error fetching bus counts:", error);
    }
  };
  render() {

    const { operators, operatorBusCount, loading } = this.state;

    return (
      <div className="body-page-wrapper">
        <>
          <div className="popup" id="popup">
            <div className="popup-content">
              <h2>Recent Launch</h2>
              <video id="popupVideo" muted>
                <source
                  src="videos/New Volvo 9600 Ultra Luxury Business Class Bus.mp4"
                  type="video/mp4"
                />
                Your browser does not support the video tag.
              </video>
              <button
                className="close-btn"
                onClick={() => window.closePopup && window.closePopup()}
              >
                Close
              </button>
            </div>
          </div>
          <div className="section__container header__container" id="home">
            <div className="header__content">
              <h1>A 11 Year Old Make In India Company</h1>
              <br />
              <li> 150+ Satisfied Customers </li>
              <li> 1000+ Bus Installations </li>
              <br />
              <h3> BUS ENTERTAINMENT REDEFINED</h3>
              <br />
              <div className="header__btn">
                <Link to="/travellers" className="btn">
                  Explore More
                </Link>
              </div>
            </div>
            <div className="header__image">
              <img
                src={null}
                alt="header"
                className="header-image"
                id="slideImage"
              />
            </div>
          </div>

          <div className="about" id="about">
            <div className="section__container about__container">
              <div className="about__image">
                <img
                  src="images/tt_screen2.png"
                  alt="about"
                  className="header-image"
                  id="slideImageAbout"
                />
              </div>
              <div className="about__content">
                <h2 className="section__header">About Us</h2>
                <p>
                  TouringTalkies.in’s founders and key management have several
                  decades of national and international experience in running
                  technology-based entrepreneurial ventures. The people behind
                  TouringTalkies.in have significant background in financial
                  services/investment banking, technology services/computer
                  hardware/software product development and
                  transportation/logistics industries. The founders and key
                  management are bringing together their knowledge and combined
                  experience to guide TouringTalkies.in to success.
                  TouringTalkies.in has received venture funding from a
                  prominent venture capital firm, and has a capable and
                  competent board of directors If you need additional
                  information about TouringTalkies.in, please contact us.
                </p>
                <br />
                <div className="about__btn"></div>
              </div>
            </div>
          </div>

          <section className="service" id="service">
            <div className="section__container service__container">
              <h2 className="section__header">Services We Provide</h2>
              <div className="service__grid">
                <div className="service__card">
                  <span>01</span>
                  <h4>The Product</h4>
                  <p>
                    <li>
                      TouringTalkies.in is a one-of-a-kind mass transportation
                      intelligent Personal Entertainment System [iPES]
                    </li>
                    <li>
                      Comes with a high-quality product, unparalleled service,
                      and a unique stakeholder partnership model.
                    </li>
                    <br />
                    <Link to="/productlines" className="moreDetails">
                      More details
                    </Link>
                  </p>
                </div>
                <div className="service__card">
                  <span>02</span>
                  <h4>Fleet Owners</h4>
                  <p>
                    <li>
                      Differentiated fleet of buses resulting in increased
                      occupancy
                    </li>
                    <li>
                      Offers a compelling entertainment service for customers
                      leading to increased customer satisfaction
                    </li>
                    <br />
                    <Link to="/fleetoperators" className="moreDetails">
                      More details
                    </Link>
                  </p>
                </div>
                <div className="service__card">
                  <span>03</span>
                  <h4>Content owners</h4>
                  <p>
                    <li>
                      Ability to serve legal, licensed content to a captive
                      audience, and reduce piracy
                    </li>
                    <li>
                      Streams high-quality content to passengers, using the
                      latest technology
                    </li>
                    <br />
                    <Link to="/moviemakers" className="moreDetails">
                      More details
                    </Link>
                  </p>
                </div>
                <div className="service__card">
                  <span>04</span>
                  <h4>Passengers</h4>
                  <p>
                    <li>
                      High-quality personal entertainment on long duration
                      regional travel
                    </li>
                    <li>
                      The journey becomes enjoyable: Passengers are not
                      disturbed by the entertainment needs of others.
                    </li>
                    <br />
                    <Link to="/travellers" className="moreDetails">
                      More details
                    </Link>
                  </p>
                </div>
                <div className="service__image"></div>
              </div>
            </div>
          </section>

          <section className="facility__container" id="career">
            <div className="facility__image">
              <img
                src="images/tt_screen2.png"
                alt="facility"
                className="header-image"
              />
            </div>
            <div className="facility__content">
              <h2 className="section__header">It's About Who You Can Become</h2>
              <p>
                TouringTalkies.in is a mass-transportation entertainment
                services provider, with a vision of being an pan-India service
                provider. Our employees, renowned for their technology expertise
                and industry acumen, are as unique as TouringTalkies.in itself.
              </p>
              <p>
                TouringTalkies.in is always on the lookout for bright, motivated
                professionals with a passion for serving demanding clients in
                the areas of mass transportation, technology and entertainment.
                TouringTalkies.in employees will receive in-depth experience in
                working with the cutting edge of technology; including mobile
                software development, tablet hardware configuration, and media
                streaming.
              </p>
              <p>
                In addition, TouringTalkies.in people will have the distinctive
                exposure of working in an entrepreneurial venture, where work is
                rewarding, fun and exciting. The value of experience that
                TouringTalkies.in can offer its employees will be unmatched
                elsewhere.
              </p>
              <p>
                If you are interested in joining the TouringTalkies.in team,
                please email your resume to{" "}
                <a href="mailto:careers@touringtalkies.in">
                  careers@touringtalkies.in
                </a>
              </p>
            </div>
          </section>

          <section className="section__container mentor__container">
            <h2 className="section__header">Company Members</h2>
            <div className="mentor__grid">
              <div className="mentor__card">
                <img src="assets/mentor-1.jpg" alt="mentor" />
                <h4>DAVID WILLIAMS</h4>
                <p>Body Builder Coach</p>
              </div>
              <div className="mentor__card">
                <img src="assets/mentor-2.jpg" alt="mentor" />
                <h4>ROSY RIVERA</h4>
                <p>Cardio Coach</p>
              </div>
              <div className="mentor__card">
                <img src="assets/mentor-3.jpg" alt="mentor" />
                <h4>MATT STONIE</h4>
                <p>Fitness Coach</p>
              </div>
            </div>
          </section>

          <section className="service" id="operators">
            <div className="section__container operator__container">
              <h2 className="section__header">Our Operators</h2>

             <div className="operator-scroll-area">
              {loading ? (
                <div className="text-center">
                  <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Loading...</span>
                  </div>
                  <p className="mt-2">Loading operators & buses...</p>
                </div>
              ) : (
                operators
                  .filter(
                    (op) => op.name !== "Naveen" && op.name !== "Touring Talkies"
                  )
                  .map((op) => (
                    <div
                      key={op.id}
                      className="operator-card"
                    >
                        <strong className="text-dark">{op.name}</strong>
                        <p className="mt-2 text-muted">
                          Buses:{" "}
                          {operatorBusCount[op.id] !== undefined
                            ? operatorBusCount[op.id]
                            : "0"}
                        </p>
                      
                    </div>
                  ))
              )}
            </div>
          </div>

          </section>

          <section className="banner" id="contact">
            <div className="banner__content">
              <h2>Contact Us</h2>
              <p>
                TouringTalkies.in headquarters JumpStart Technologies Pvt Ltd ,
                #33, 2nd Floor, 2nd Main Road, Next to Vyalikaval police
                station, Above Bata showroom, Bangalore 560003 INDIA
              </p>
              <br />
              <p>
                For additional information, please email us at:{" "}
                <a href="mailto:careers@touringtalkies.in">
                  careers@touringtalkies.in
                </a>
              </p>
              <br />
              <p>
                To reach out to us contact us at Naveen Krishnaswamy @ 95359
                82121
              </p>
            </div>
            <div className="banner__image">
              <img
                src="images/demo_img.png"
                alt="banner"
                className="custom_img"
              />
            </div>
          </section>
        </>
      </div>
    );
  }
}

export default Body;
