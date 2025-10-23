import React, { Component } from 'react'

export default class Travellers extends Component {
  render() {
    return (
      <div class="section__container header__container" id="home">
        <div class="header__content">
          <h3>PASSENGERS</h3>
          <p>TouringTalkies.in provides high-definition personal entertainment on regional transportation! Now, favourite movies, music, games, sports and news are available on buses that are 'TouringTalkies.in enabled'.</p>        
          <p>
            <h4>Why the TouringTalkies.in iPES?</h4>
            <li>India’s first and only on-demand mass transportation personal entertainment system</li>
            <li>Both free and premium (pay-per-view) content</li>
            <li>Entertainment controls: Play, Stop, Pause, Rewind, Forward at will</li>
            <li>Completely personalized entertainment experience</li>
          </p>
          <h4>What kind of entertainment does the TouringTalkies.in iPES provide?</h4>
          <p>
            <li>Popular movies from hindi and regional languages</li>
            <li>Video and audio songs</li>
            <li>Celebrated cricket, tennis and soccer matches</li>
            <li>Highly rated television programs and serials from various languages</li>
            <li>Google Android games such as Angry Birds, Temple run etc.</li>
          </p>
          <p>
            <h4>For a demo of the TouringTalkies.in platform, please email us at: <a href="mailto:info@touringtalkies.in">info@touringtalkies.in</a></h4>
          </p>
          <p>
            <h4>Reach out to us at: Naveen Krishnaswamy @ 95359 82121</h4>
          </p>
        </div>
        <div class="header__image">
          <img src="images/tt_screen1.png" alt="header" class="header-image" id="slideImage"/>
        </div>
      </div>
    )
  }
}
