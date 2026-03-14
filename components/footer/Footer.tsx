import Image from 'next/image'
import style from './footer.module.css'

export default function Footer() {
  return (
    <div className={style.container}>
      <div>
        © 2026 Daniel Ioume. All rights reserved.
      </div>
      <div>
        <div className={style.social}>
          <Image
            src='/1.png'
            alt='image'
            width={15}
            height={15}
            className={style.icon}
          />
          <Image
            src='/2.png'
            alt='image'
            width={15}
            height={15}
            className={style.icon}
          />
          <Image
            src='/3.png'
            alt='image'
            width={15}
            height={15}
            className={style.icon}
          />
          <Image
            src='/4.png'
            alt='image'
            width={15}
            height={15}
            className={style.icon}
          />
        </div>
      </div>
    </div>
  )
}
