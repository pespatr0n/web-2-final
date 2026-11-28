import { HERO_VIDEO } from '@/config/media.js'
import styles from './HeroVideo.module.scss'

export default function HeroVideo() {
  return (
    <div className={styles.root}>
      <video className={styles.video} autoPlay muted loop playsInline poster={HERO_VIDEO.poster}>
        {HERO_VIDEO.sources.map((source) => (
          <source key={source.src} src={source.src} type={source.type} />
        ))}
      </video>
      <div className={styles.overlay} />
    </div>
  )
}
