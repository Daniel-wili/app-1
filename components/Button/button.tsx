import Link from 'next/link'
import style from './button.module.css'

export default function Button(
    {text, url} : {text: string, url: string}) 
    {

    return (
        <Link href={url}>
            <button className={style.btn}>{text}</button>
        </Link>
    )
}
