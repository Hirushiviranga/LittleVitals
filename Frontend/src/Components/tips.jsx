import React from 'react';
import '../styles/tips.css';
import Baby from "../images/baby.png";

function Tips() {
  return (
    <div className="app">
      

      <main className="main-content">
        
                <div className="profile-img-container-tips">
                  <img src={Baby} alt="Baby" className="profile-pic" />
            
          
            <div className="tips-section">
              <h1 className="section-title-main-tips">HAPPY PARENTING</h1>
              <div className="tips-content">
                <h3 className="tip-heading"> Parenting Tips for Your Baby</h3>
                <h4 className="tip-sub-heading">• Feeding & Nutrition</h4>
                <ul>
                  <li>Continue to use exclusive breastfeeding or formula feeding.</li>
                  <li>Feed on demand, typically every 3-4 hours.</li>
                  <li>Avoid water, juice, or solids unless advised by a doctor.</li>
                  <li>Burp the baby after each feed to reduce gas.</li>
                </ul>
                <h4 className="tip-sub-heading">• Sleep Routine</h4>
                <ul>
                  <li>Aim for around 14-16 hours of total sleep per day.</li>
                  <li>Encourage longer night-time sleep stretches.</li>
                  <li>Create a calm bedtime routine (bathing, gentle music, dim lighting).</li>
                  <li>Lay baby on their back to sleep (safe sleep practice).</li>
                </ul>
                <h4 className="tip-sub-heading">• Physical & Emotional Development</h4>
                <ul>
                  <li>Practice daily tummy time to strengthen neck and back muscles.</li>
                  <li>Respond to coos and babbling to support language development.</li>
                  <li>Offer soft toys and rattles to encourage grasping.</li>
                  <li>Smile, talk, and sing - emotional bonding boosts brain growth.</li>
                </ul>
                <h4 className="tip-sub-heading">• Stimulating Senses</h4>
                <ul>
                  <li>Introduce colorful objects and soft textures for sensory play.</li>
                  <li>Read picture books with large images.</li>
                  <li>Play peek-a-boo and mirror games - babies love facial recognition.</li>
                </ul>
                <h4 className="tip-sub-heading">• Health & Hygiene</h4>
                <ul>
                  <li>Bathe the baby 2-3 times per week (or daily if they enjoy it).</li>
                  <li>Use a diaper rash cream and air dry skin if diaper rash is needed.</li>
                  <li>Watch for signs of teething (drooling, chewing, fussiness).</li>
                  <li>Schedule regular pediatric checkups and vaccinations.</li>
                </ul>
                <h4 className="tip-sub-heading">• Communication & Bonding</h4>
                <ul>
                  <li>Play to frequent eye contact and mimic baby sounds.</li>
                  <li>Call baby by name - helps in name recognition.</li>
                  <li>Offer plenty of cuddles - touch builds trust and emotional security.</li>
                </ul>
                <h4 className="tip-sub-heading">• Safety First</h4>
                <ul>
                  <li>Never leave baby unattended on beds or couches.</li>
                  <li>Keep small objects, cords, and sharp items out of reach.</li>
                  <li>Use a rear-facing car seat when traveling.</li>
                  <li>Avoid screen time - engage with real-world interaction instead.</li>
                </ul>
              </div>
            </div>
          </div>
       
      </main>

      
    </div>
  );
}

export default Tips;