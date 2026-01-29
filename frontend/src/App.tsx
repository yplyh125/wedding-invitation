import './App.css'
import { useEffect, useState } from 'react'

function MonthCalendar({ year, month, selectedDay }: { year: number; month: number; selectedDay?: number }) {
  const first = new Date(year, month - 1, 1)
  const startDay = first.getDay() // 0(Sun) - 6(Sat)
  const daysInMonth = new Date(year, month, 0).getDate()

  const cells: (number | null)[] = []
  for (let i = 0; i < startDay; i++) cells.push(null)
  for (let d = 1; d <= daysInMonth; d++) cells.push(d)

  return (
    <div className="invitation-calendar">
      <div className="calendar-header">
        <div className="calendar-fulldate">
          ２０２６。５。３０
        </div>
        <div className="calendar-time">
          토요일 오후 １시 ３０분
        </div>
        <div className="calendar-line">
          <hr />
        </div>
      </div>
      <div className="calendar-grid">
        <div className="weekday">일</div>
        <div className="weekday">월</div>
        <div className="weekday">화</div>
        <div className="weekday">수</div>
        <div className="weekday">목</div>
        <div className="weekday">금</div>
        <div className="weekday">토</div>

        {cells.map((c, i) => (
          <div key={i} className={`calendar-cell ${c === selectedDay ? 'selected' : ''}`}>
            {c ?? ''}
          </div>
        ))}
      </div>
        <div className="calendar-line">
          <hr />
        </div>
    </div>
  )
}

function Countdown({ target, coupleName }: { target: Date; coupleName?: string }) {
  const calc = () => {
    const now = new Date()
    let diff = target.getTime() - now.getTime()
    const isPast = diff <= 0
    if (diff < 0) diff = 0
    const days = Math.floor(diff / (1000 * 60 * 60 * 24))
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24)
    const minutes = Math.floor((diff / (1000 * 60)) % 60)
    const seconds = Math.floor((diff / 1000) % 60)
    return { days, hours, minutes, seconds, total: diff, isPast }
  }

  const [time, setTime] = useState(calc())

  useEffect(() => {
    const t = setInterval(() => setTime(calc()), 1000)
    return () => clearInterval(t)
  }, [target])

  const { days, hours, minutes, seconds, total, isPast } = time

  return (
    <div className="invitation-countdown">
      <div className="countdown-boxes">
        <div className={`countdown-box ${isPast ? 'done' : ''}`}>
          <div className="count">{days}</div>
          <div className="label">DAYS</div>
        </div>
        <div className="countdown-sep">:</div>
        <div className={`countdown-box ${isPast ? 'done' : ''}`}>
          <div className="count">{String(hours).padStart(2, '0')}</div>
          <div className="label">HRS</div>
        </div>
        <div className="countdown-sep">:</div>
        <div className={`countdown-box ${isPast ? 'done' : ''}`}>
          <div className="count">{String(minutes).padStart(2, '0')}</div>
          <div className="label">MIN</div>
        </div>
        <div className="countdown-sep">:</div>
        <div className={`countdown-box ${isPast ? 'done' : ''}`}>
          <div className="count">{String(seconds).padStart(2, '0')}</div>
          <div className="label">SEC</div>
        </div>
      </div>

      <div className="countdown-note">
        {total === 0
          ? coupleName
            ? `${coupleName}의 결혼식은 오늘입니다.`
            : `오늘입니다.`
          : coupleName
          ? `${coupleName}의 결혼식이 ${days}일 남았습니다.`
          : `결혼식이 ${days}일 남았습니다.`}
      </div>
    </div>
  )
}

function Map() {
  return (
    <div className="invitation-map-section">
      <h3>오시는 길</h3>
      <div className="map-info">
        <p className="venue-name">아펠가모 광화문 B2 로스타쿄홀</p>
        <p className="venue-address">서울시 종로구 종로 1, 아펠가모 광화문 B2</p>
      </div>
      <div className="map-container">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3161.9849207697477!2d126.97680352345043!3d37.57480452650569!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x357ca32d396dbe31%3A0xf4d11dd35a5d91a!2z7ZSE7JeF66-5IOyDvO2GhOuLpA!5e0!3m2!1sko!2skr!4v1672473000000!5m2!1sko!2skr"
          width="100%"
          height="300"
          style={{ border: 0, borderRadius: '8px' }}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </div>
    </div>
  )
}

function Gallery({ initial = 5 }: { initial?: number }) {
  const allImages = [
    'https://via.placeholder.com/800x600?text=Image+1',
    'https://via.placeholder.com/800x600?text=Image+2',
    'https://via.placeholder.com/800x600?text=Image+3',
    'https://via.placeholder.com/800x600?text=Image+4',
    'https://via.placeholder.com/800x600?text=Image+5',
    'https://via.placeholder.com/800x600?text=Image+6',
    'https://via.placeholder.com/800x600?text=Image+7',
    'https://via.placeholder.com/800x600?text=Image+8',
    'https://via.placeholder.com/800x600?text=Image+9',
    'https://via.placeholder.com/800x600?text=Image+10'
  ]
  const [visible, setVisible] = useState(initial)

  const showMore = () => setVisible((v) => Math.min(allImages.length, v + 5))

  return (
    <div className="invitation-gallery">
      <h3>갤러리</h3>
      <div className="gallery-grid">
        {allImages.slice(0, visible).map((src, i) => (
          <div key={i} className={`gallery-item pos-${(i % 5) + 1}`}>
            <img src={src} alt={`gallery-${i + 1}`} />
          </div>
        ))}
      </div>
      {visible < allImages.length && (
        <div className="gallery-action">
          <button className="gallery-button" onClick={showMore}>이미지 더보기</button>
        </div>
      )}
    </div>
  )
}


function App() {
  return (
    <div className="invitation-container">
      <section className="invitation-date-section">
        <h2>26 | 05 | 25</h2>
        <h3>SATURDAY</h3>
      </section>

      <section className="invitation-image-section">
        <div className="invitation-image-placeholder">
          <img src="" alt="신혼부부 사진" />
        </div>
      </section>

      <main className="invitation-main">
        <div className="invitation-couple">
          <h2>공상혁 <span className="divider">|</span> 한예은</h2>
        </div>

        <div className="invitation-details">
          <div className="detail-item">
            <p className="label">일시</p>
            <p className="content">2026년 5월 30일 토요일 오후 1시 30분</p>
          </div>
          <div className="detail-item">
            <p className="label">장소</p>
            <p className="content">아펠가모 광화문 B2 로스타쿄홀</p>
          </div>
        </div>

        <div className="invitation-flower-icon">
          🌹
        </div>

        <div className="invitation-poem-block">
          <div className="invitation-message">
            <p>두사람이 꽃과 나무처럼 걸어와서<br />서로의 모든 것이 되기 위해</p>
          </div>

          <div className="invitation-poem">
            <p>오랜 기다림 끝에 혼례식을 치르는 날<br />세상은 더욱 아름다워라</p>
            <p className="poet">이해인, &lt;사랑의 사람들이여&gt;</p>
          </div>
        </div>

          <div className="invitation-section">
            <h3>INVITATION</h3>
            <p className="invitation-subtitle">소중한 분들을 초대합니다</p>
            <p className="invitation-text">
              살랑이는 바람결에<br />
              사랑이 묻어나는 계절입니다.<br />
              여기 곱고 예쁜 두 사람이 사랑을 맺어<br />
              인생의 반려자가 되려 합니다<br />
              새 인생을 시작하는 이 자리에 오셔서<br />
              축복해 주시면 감사하겠습니다.
            </p>
          </div>
        
        <div className="invitation-family-photo">
          <img src="" alt="가족/커플 사진" />
        </div>
        
        <div className="invitation-family-caption">
          <p className="family-line">최재만 · 서민숙 의 아들 도현</p>
          <p className="family-line">이승태 · 정선화 의 딸 하나</p>
        </div>

        <div className="invitation-action">
          <button className="contact-button">연락하기</button>
        </div>

         <MonthCalendar year={2026} month={5} selectedDay={30} />
        {/* Countdown: target 2026-05-30 13:30, couple name with heart */}
        <Countdown target={new Date(2026, 4, 30, 13, 30, 0)} coupleName={"도현 ♥ 하나"} />

        <Gallery initial={5} />
        <Map />

      </main>

      <footer className="invitation-footer">
        <p>&copy; 2026 결혼</p>
      </footer>
    </div>
  )
}

export default App
