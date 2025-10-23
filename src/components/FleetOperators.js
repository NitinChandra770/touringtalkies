import React, { Component } from 'react'

export default class FleetOperators extends Component {
  render() {
    return (
     <div className="section__container header__container" id="home">
      <div className="header__content">
        <h3>Fleet Operators</h3>
        <p>
          Designed to be installed on modern buses, the TouringTalkies.in iPES
          platform has been designed to meet the requirements of progressive
          fleet operators. Key features include simple installation, low
          maintenance, efficient customer service, and an anti-theft solution.
        </p>

        <h4>Why the TouringTalkies.in iPES?</h4>
        <ul>
          <li>India’s first and only on-demand mass transportation personal entertainment system</li>
          <li>Offer compelling entertainment service and increase customer satisfaction</li>
          <li>Android-based touch screen monitors for each passenger</li>
        </ul>

        <h4>How does installation work?</h4>
        <ul>
          <li>Turnkey installation with minimal intervention</li>
          <li>Vehicle's warranty remains unaffected</li>
          <li>Detailed documentation for installation and maintenance</li>
        </ul>

        <h4>Warranty, maintenance, and customer service</h4>
        <ul>
          <li>Comprehensive warranty and maintenance</li>
          <li>Specialized anti-theft and diagnostics system</li>
          <li>24/7 customer support and regional technicians</li>
        </ul>

        <p>
          For demo:{" "}
          <a href="mailto:info@touringtalkies.in">info@touringtalkies.in</a>
        </p>
        <p>
          Contact: Naveen Krishnaswamy @ 95359 82121
        </p>
      </div>

      <div className="header__image">
        <img
          src="images/tt_screen1.png"
          alt="header"
          className="header-image"
          id="slideImage"
        />
      </div>
    </div>
    )
  }
}
