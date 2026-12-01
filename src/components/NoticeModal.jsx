import { useEffect, useRef } from 'react'

// 상세 페이지 진입 시 먼저 보여주는 안내 모달
// 네이티브 <dialog>를 사용해 포커스 가두기·Esc 닫기·배경 처리를 브라우저에 맡깁니다.
function NoticeModal({ notice }) {
  const dialogRef = useRef(null)

  useEffect(() => {
    const dialog = dialogRef.current

    if (dialog && !dialog.open) {
      dialog.showModal()
    }
  }, [])

  const close = () => dialogRef.current?.close()

  // 패널 바깥(배경)을 클릭하면 닫기
  const handleClick = (event) => {
    if (event.target === event.currentTarget) {
      close()
    }
  }

  return (
    <dialog
      ref={dialogRef}
      className="notice-modal"
      aria-labelledby="notice-modal-title"
      aria-describedby="notice-modal-message"
      onClick={handleClick}
    >
      <div className="notice-modal-panel">
        <p className="section-label">{notice.label ?? 'NOTICE'}</p>
        <h2 id="notice-modal-title">{notice.title}</h2>
        <p id="notice-modal-message" className="notice-modal-message">
          {notice.message}
        </p>
        <div className="notice-modal-actions">
          <button type="button" className="button" onClick={close} autoFocus>
            확인
          </button>
        </div>
      </div>
    </dialog>
  )
}

export default NoticeModal
