import React, { useState } from 'react'
import { ArrowLeft, ArrowRight, ArrowCounterClockwise, BookOpen, Clock, FolderOpen, Headphones, List, Plus } from '@phosphor-icons/react'

export default function LibraryPage({ section, folderOpen, setFolderOpen, query, setQuery, filter, setFilter, listeningExams, listeningFolders, readingExams, readingFolders, listeningProgress, readingProgress, history, startExam, retakeExam, goHome }) {
  const [historyExam, setHistoryExam] = useState(null)
  const listening = section === 'listening'
  const exams = listening ? listeningExams : readingExams
  const folders = listening ? listeningFolders : readingFolders
  const progress = listening ? listeningProgress : readingProgress
  const selectedFolder = folders.find(folder => folder.id === folderOpen)
  const items = selectedFolder ? exams.filter(exam => exam.folderId === selectedFolder.id) : exams
  const doneCount = items.filter(exam => progress[exam.id]?.submitted || history[exam.id]?.length).length
  const questionCount = items.reduce((sum, exam) => sum + exam.questions.length, 0)
  const visible = items.filter(exam => {
    const done = !!(progress[exam.id]?.submitted || history[exam.id]?.length)
    return (exam.title + ' ' + (exam.description || '')).toLocaleLowerCase('vi').includes(query.toLocaleLowerCase('vi')) && (filter === 'all' || (filter === 'done') === done)
  })

  return <div className="page library-page">
    <button className="back-link" onClick={() => selectedFolder ? setFolderOpen(null) : goHome()}><ArrowLeft size={17} /> {selectedFolder ? 'Về thư viện đề ' + (listening ? 'nghe' : 'đọc') : 'Về tổng quan'}</button>
    <div className="library-hero">
      <div><div className="eyebrow"><span className="eyebrow-line" /> THƯ VIỆN ĐỀ {listening ? 'NGHE' : 'ĐỌC'}</div>
        <h1>{selectedFolder ? selectedFolder.title : 'Chọn bộ đề ' + (listening ? 'nghe' : 'đọc') + ' để luyện tập.'}</h1>
        <p>{selectedFolder ? listening ? 'Chọn một bài nghe. Bạn có thể tua lại audio và xem transcript, đáp án cùng giải thích sau khi nộp.' : 'Chọn một bài đọc. Đặt thời gian làm bài, đánh dấu văn bản và xem giải thích chi tiết sau khi nộp.' : listening ? 'Các bài nghe được sắp xếp theo bộ đề. Mở thư mục để chọn bài và ôn tập theo giao diện làm bài thi.' : 'Các bài đọc được sắp xếp theo trình độ. Mở thư mục để chọn bài và luyện tập theo thời gian của bạn.'}</p>
      </div>
      <div className="library-hero-icon">{selectedFolder ? listening ? <Headphones size={64} weight="thin" /> : <BookOpen size={64} weight="thin" /> : <FolderOpen size={64} weight="thin" />}</div>
    </div>
    <div className="library-metrics"><div><strong>{String(items.length).padStart(2, '0')}</strong><span>Đề hiện có</span></div><div><strong>{String(doneCount).padStart(2, '0')}</strong><span>Đã hoàn thành</span></div><div><strong>{String(questionCount).padStart(2, '0')}</strong><span>Câu hỏi</span></div></div>
    {!selectedFolder ? <>
      <div className="library-list-head"><div><span className="kicker">BỘ ĐỀ {listening ? 'NGHE' : 'ĐỌC'}</span><h2>Thư mục của bạn</h2></div></div>
      <div className="library-exam-list">{folders.map((folder, index) => {
        const folderExams = exams.filter(exam => exam.folderId === folder.id)
        const totalQuestions = folderExams.reduce((sum, exam) => sum + exam.questions.length, 0)
        return <button className="library-folder-card" key={folder.id} onClick={() => { setFolderOpen(folder.id); setQuery(''); setFilter('all') }}><span className="library-folder-icon"><FolderOpen size={32} weight="duotone" /></span><span className="library-folder-copy"><span className="library-exam-meta">BỘ ĐỀ {String(index + 1).padStart(2, '0')} · {listening ? 'LISTENING' : 'READING'}</span><strong>{folder.title}</strong><small>{folder.description}</small><span className="library-exam-tags"><span>{listening ? <Headphones size={15} /> : <BookOpen size={15} />} {folderExams.length} bài {listening ? 'nghe' : 'đọc'}</span><span><List size={15} /> {totalQuestions} câu hỏi</span></span></span><ArrowRight className="library-folder-arrow" size={21} /></button>
      })}</div>
    </> : <>
      <div className="library-list-head"><div><span className="kicker">DANH SÁCH ĐỀ</span><h2>{items.length} bài {listening ? 'nghe' : 'đọc'} trong bộ đề</h2></div><div className="library-controls"><input aria-label="Tìm đề" placeholder="Tìm tên đề..." value={query} onChange={e => setQuery(e.target.value)} /><select aria-label="Lọc đề" value={filter} onChange={e => setFilter(e.target.value)}><option value="all">Tất cả</option><option value="new">Chưa làm</option><option value="done">Đã hoàn thành</option></select></div></div>
      <div className="library-exam-list">{visible.map(exam => {
        const done = !!progress[exam.id]?.submitted
        const count = history[exam.id]?.length || 0
        const unfinished = !done && !!progress[exam.id]?.startedAt
        return <div className="library-exam-card" key={exam.id}>
          <div className="library-exam-symbol">{listening ? <Headphones size={25} /> : <BookOpen size={25} />}</div>
          <div className="library-exam-body">
            <div className="library-exam-meta">BÀI {String(exam.number).padStart(2, '0')} <span>·</span> {listening ? `LISTENING ${exam.level || 'B1'}` : 'READING C1'}</div>
            <h3>{exam.title}</h3><p>{exam.description}</p>
            <div className="library-exam-tags"><span><List size={14} /> {exam.questions.length} câu hỏi</span><span><Clock size={14} /> {listening ? 'Không giới hạn giờ' : 'Tự chọn thời gian'}</span></div>
            <div className="attempt-line">Đã làm: <strong>{count} lần</strong>{count > 0 && <button onClick={() => setHistoryExam(exam)}>Xem lịch sử</button>}</div>
          </div>
          <div className="library-exam-action">
            <span className={done ? 'done-label' : 'new-label'}>{done ? 'Đã hoàn thành' : unfinished ? 'Đang làm dở' : 'Chưa làm'}</span>
            <div className="library-action-buttons">
              <button className="primary-btn" onClick={() => startExam(section, exam.id)}>{done ? 'Xem kết quả' : unfinished ? 'Làm tiếp' : 'Vào làm bài'} <ArrowRight size={17} /></button>
              {done && <button className="library-retake-btn" onClick={() => retakeExam(section, exam.id)}><ArrowCounterClockwise size={16} /> Làm lại</button>}
            </div>
          </div>
        </div>
      })}{visible.length === 0 && <div className="library-empty"><BookOpen size={29} /><strong>Chưa có đề phù hợp</strong><p>Thử đổi từ khóa hoặc bộ lọc để xem lại danh sách.</p></div>}</div>
    </>}
    <div className="library-more"><span className="note-icon"><Plus size={18} /></span><div><strong>Thư viện sẽ lớn dần cùng bộ đề của bạn</strong><p>Các bài nghe và bài đọc bạn gửi tiếp theo sẽ xuất hiện tại đây.</p></div></div>
    {historyExam && <div className="history-backdrop" onClick={() => setHistoryExam(null)}><div className="history-dialog" role="dialog" aria-modal="true" aria-label={'Lịch sử ' + historyExam.title} onClick={event => event.stopPropagation()}><div className="history-head"><div><span className="kicker">LỊCH SỬ LÀM BÀI</span><h2>{historyExam.title}</h2></div><button aria-label="Đóng lịch sử" onClick={() => setHistoryExam(null)}>×</button></div><div className="history-list">{[...(history[historyExam.id] || [])].reverse().map((attempt, index) => <div className="history-row" key={index}><div><strong>Lần {(history[historyExam.id] || []).length - index}</strong><small>{attempt.date ? new Date(attempt.date).toLocaleString('vi-VN') : 'Bài đã làm trước đây'} · {attempt.seconds == null ? 'Chưa ghi thời gian' : attempt.seconds < 60 ? 'Dưới 1 phút' : Math.round(attempt.seconds / 60) + ' phút'}</small></div><b>{attempt.score}/{attempt.total}</b></div>)}</div></div></div>}
  </div>
}
