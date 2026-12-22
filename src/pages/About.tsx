
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { AboutHero } from '@/components/AboutCompo/AboutHero';
import { IdentitySection } from '@/components/AboutCompo/IdentitySection';
import { ApproachSection } from '@/components/AboutCompo/ApproachSection';
import { JourneySection } from '@/components/AboutCompo/JourneySection';
import { ClosingCta } from '@/components/HomeCompo/ClosingCta';
import Visionmission from '@/components/AboutCompo/Visionmission';
import SolarEnergyVideo from '@/components/AboutCompo/SolarEnergyvideo';
import { AboutProcessSection } from '@/components/AboutCompo/AboutSections';
import { AboutPurpose } from '@/components/AboutCompo/Ourpurpose';
import { AboutValues } from '@/components/AboutCompo/Ourvalues';
import TeamSection from '@/components/AboutCompo/TeamSection';
import Contactsection from '@/components/AboutCompo/Contactsection';
import WhoWeServe from '@/components/AboutCompo/WhoWeServe';
import AboutTerra from '@/components/AboutCompo/Aboutussection';
import WhyPartnerTerra from '@/components/AboutCompo/WhyPartnerTerra';
import NetZeroCTA from '@/components/AboutCompo/NetZeroCTA';



export function AboutPage() {
  return (
    <main>
      {/* <AboutHero /> */}
      <AboutTerra />
      <SolarEnergyVideo />
      <WhoWeServe />
      <AboutPurpose />
      <WhyPartnerTerra />
      {/* <Visionmission /> */}
      {/* <IdentitySection /> */}
      {/* <JourneySection /> */}
      {/* <AboutValues /> */}
      {/* <Contactsection /> */}
      {/* <AboutProcessSection /> */}
      
      {/* <ApproachSection /> */}
      {/* <TeamSection /> */}
      {/* <ClosingCta
        title={['Partner with us,', 'shape the decade ahead.']}
        cta="Explore collaboration"
      /> */}
      {/* <NetZeroCTA /> */}
      <div className="hidden">
        <Link to="/impact">Impact</Link>
        <ArrowRight size={12} />
      </div>
     
      
    </main>
  );
}
