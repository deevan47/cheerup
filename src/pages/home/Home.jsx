// HOME PAGE: sections stack top to bottom in this order. Each has its own file.
import './Home.css';
import Hero from './Hero';
import Rush from './Rush';
import Pause from './Pause';
import Smile from './Smile';
import OnYourMind from './OnYourMind';
import Day from './Day';
import Bill from './Bill';
import Order from './Order';
import Founder from './Founder';

export default function Home() {
  return (
    <>
      <Hero />         {/* what it is: change everything on a gift */}
      <Order />        {/* how to order: one message */}
      <Day />          {/* everything there is */}
      <OnYourMind />   {/* what to give them */}
      <Rush />         {/* how fast: the edge of the section is the slider */}
      <Pause />        {/* how it feels when they open it */}
      <Smile />        {/* real ones, and how many so far */}
      <Bill />         {/* what it costs, and what you risk */}
      <Founder />      {/* who you are trusting */}
    </>
  );
}
