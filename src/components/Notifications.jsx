import { useCallback, useEffect, useState } from 'react'
import { NotificationContext } from './notificationContext.js'

let nextId = 0

function Notice({ notice, dismiss }) {
  useEffect(() => {
    const timer = setTimeout(() => dismiss(notice.id), 6000)
    return () => clearTimeout(timer)
  }, [notice.id, dismiss])

  return (
    <div className="notice">
      <span>{notice.message}</span>
      <button type="button" aria-label="Dismiss notification" onClick={() => dismiss(notice.id)}>×</button>
    </div>
  )
}

export default function Notifications({ children }) {
  const [notices, setNotices] = useState([])
  const [announcement, setAnnouncement] = useState(null)
  const notify = useCallback((message) => {
    const notice = { id: ++nextId, message }
    setNotices((previous) => [...previous.slice(-2), notice])
    setAnnouncement(notice)
  }, [])
  const dismiss = useCallback((id) => {
    setNotices((previous) => previous.filter((notice) => notice.id !== id))
  }, [])

  return (
    <NotificationContext.Provider value={notify}>
      {children}
      <div className="customer-sr-only" role="status" aria-atomic="true">
        {announcement && <span key={announcement.id}>{announcement.message}</span>}
      </div>
      <div className="notice-stack" aria-label="Notifications">
        {notices.map((notice) => <Notice key={notice.id} notice={notice} dismiss={dismiss} />)}
      </div>
    </NotificationContext.Provider>
  )
}
