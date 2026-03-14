import Image from "next/image";
import style from './page.module.css'
import styles from '@/components/Button/button.module.css'
import Button from "@/components/Button/button";

export default function Home() {
  return (
    <div className={style.container}>
      <div className={style.item}>
        <h1 className={style.title}>Better design for your digital products.</h1>
        <p className={style.desc}>
          Turning your Idea into Reality. We bring together the teams from the global tech industry.
        </p>
        <Button url="/portofolio" text="See Our Works"/>
      </div>
      <div className={style.item}>
        <Image
          alt="image"
          src='/hero.png'
          width={570}
          height={570}
          className={style.img}
        />
      </div>
    </div>
  );
}
