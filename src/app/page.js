import HomeBanner from "@/components/home-banner";
import WhyChooseWanderlust from "@/components/why-choose-wanderlust";
import WhatTravelersSay from "@/components/what-travelers-say";
import CallToAction from "@/components/call-to-action";


export default function Home() {
  return (
    <div className="flex min-h-full flex-1 flex-col">
      
      <main className="flex flex-1 flex-col">
        <HomeBanner />
        <WhyChooseWanderlust />
        <WhatTravelersSay />
        <CallToAction />
      </main>
    </div>
  );
}
