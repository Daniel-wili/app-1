import Image from "next/image"
import styles from "./page.module.css"
import Button from "@/components/Button/button"

export default function Contact() {
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Let's Keep in Touch</h1>
      <div className={styles.content}>
        <div className={styles.imgContainer}>
          <Image
            src='/contact.png'
            alt="image"
            className={styles.img}
            // width={20}
            // height={20}
            fill={true}
          />
        </div>
        <form action="" className={styles.form}>
          <input type="text" placeholder="Name" className={styles.input} />
          <input type="text" placeholder="Email" className={styles.input} />
          <textarea 
            cols={30} 
            rows={10} 
            className={styles.com} 
            placeholder="Message"
          >
          </textarea>
          <Button url="" text="Send"/>
        </form>
      </div>
    </div>
  )
}
