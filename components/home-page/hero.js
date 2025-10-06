import Image from 'next/legacy/image';

import classes from './hero.module.css';

function Hero() {
  return (
    <section className={classes.hero}>
      <div className={classes.image}>
        <Image
          src="/images/site/fzd.png"
          alt="An image show Andrew"
          width={300}
          height={300}
        />
      </div>
      <h1>Hi, I'm Andrew</h1>
      <p>Blog</p>
    </section>
  );
}

export default Hero;
