import { CircleMarker, MapContainer, Popup, TileLayer } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'
import styles from './ContactsPage.module.scss'

const UKMA = [50.4644, 30.5191]

export default function ContactsPage() {
  return (
    <div className={styles.root}>
      <section className={styles.info}>
        <h1>Контакти</h1>
        <p>Знайшли помилку або маєте ідею для дошки? Напишіть мені.</p>

        <ul className={styles.links}>
          <li>
            Email: <a href="mailto:a.zaiats@ukma.edu.ua">a.zaiats@ukma.edu.ua</a>
          </li>
          <li>
            GitHub:{' '}
            <a href="https://github.com/pespatr0n" target="_blank" rel="noreferrer">
              pespatr0n
            </a>
          </li>
          <li>
            Telegram:{' '}
            <a href="https://t.me/marskvass" target="_blank" rel="noreferrer">
              @marskvass
            </a>
          </li>
        </ul>

        <p>НаУКМА, вул. Григорія Сковороди, 2, Київ</p>
      </section>

      <MapContainer center={UKMA} zoom={16} className={styles.map}>
        <TileLayer
          url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        />
        <CircleMarker center={UKMA} radius={10}>
          <Popup>НаУКМА</Popup>
        </CircleMarker>
      </MapContainer>
    </div>
  )
}
