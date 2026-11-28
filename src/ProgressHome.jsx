import React from 'react'
import { ArrowRight, BookOpen, Clock, Headphones, ListChecks, Play, TrendUp } from '@phosphor-icons/react'
import { learner } from './learner'

const minutes = seconds => seconds == null ? '—' : seconds < 60 ? '< 1 phút' : `${Math.round(seconds / 60)} phút`

export default function ProgressHome({ listeningExams, readingExams, listeningProgress, readingProgress, history, startExam, openLibrary }) {
  const all = [...listeningExams.map(exam => ({ ...exam, section: 'listening', progress: listeningProgress[exam.id] })), ...readingExams.map(exam => ({ ...exam, section: 'reading', progress: readingProgress[exam.id] }))]
  const completed = all.filter(exam => exam.progress?.submitted || history[exam.id]?.length).length
  const attempts = all.flatMap(exam => history[exam.id] || [])
  const timed = attempts.filter(item => Number.isFinite(item.seconds))
  const average = timed.length ? Math.round(timed.reduce((sum, item) => sum + item.seconds, 0) / timed.length) : null
  const unfinished = all.filter(exam => !exam.progress?.submitted && (exam.progress?.startedAt || Object.keys(exam.progress?.answers || {}).length)).sort((a, b) => (b.progress?.lastUpdated || b.progress?.startedAt || 0) - (a.progress?.lastUpdated || a.progress?.startedAt || 0))
  const recent = all.flatMap(exam => (history[exam.id] || []).map(item => ({ ...item, title: exam.title, section: exam.section }))).sort((a, b) => new Date(b.date || 0) - new Date(a.date || 0)).slice(0, 4)

  return <div className="page progress-home">
    <div className="eyebrow"><span className="eyebrow-line" /> KHÔNG GIAN HỌC CỦA {learner.name.toLocaleUpperCase('vi-VN')}</div>
    <div className="progress-home-head"><div><h1>Ôn thi tiếng Anh<br /><em>cho {learner.name}.</em></h1><p>Tiếp tục bài đang làm, xem kết quả từng lần luyện tập và chọn đề tiếp theo ngay tại đây.</p></div><button className="primary-btn" onClick={() => openLibrary('listening')}>Chọn đề để ôn <ArrowRight size={17} /></button></div>
    <div className="progress-stats">
      <div><span><ListChecks size={20} /> BÀI PHƯƠNG ĐÃ LÀM</span><strong>{completed}<small> / {all.length} bài</small></strong><p>Số đề đã hoàn thành ít nhất một lần</p></div>
      <div><span><TrendUp size={20} /> LẦN LUYỆN TẬP</span><strong>{attempts.length}</strong><p>Tổng số lần đã nộp bài</p></div>
      <div><span><Clock size={20} /> THỜI GIAN TRUNG BÌNH</span><strong>{minutes(average)}</strong><p>Tính trên các lần nộp có ghi thời gian</p></div>
    </div>
    <div className="progress-home-sections">
      <section><div className="section-heading"><div><span className="kicker">TIẾP TỤC</span><h2>Bài đang làm dở</h2></div></div>
        {unfinished.length ? <div className="continue-list">{unfinished.slice(0, 5).map(exam => <button key={exam.id} className="continue-card" onClick={() => startExam(exam.section, exam.id)}><span className="continue-icon">{exam.section === 'listening' ? <Headphones size={22} /> : <BookOpen size={22} />}</span><span className="continue-info"><small>{exam.section === 'listening' ? `BÀI NGHE ${exam.level || 'B1'}` : 'BÀI ĐỌC C1'}</small><strong>{exam.title}</strong><span>{Object.keys(exam.progress?.answers || {}).length}/{exam.questions.length} câu đã trả lời{exam.section === 'reading' && exam.progress?.timeLeft != null ? ` · Còn ${minutes(exam.progress.timeLeft)}` : ''}</span></span><Play size={17} /></button>)}</div> : <div className="progress-empty">Phương chưa có bài làm dở. Chọn một đề nghe hoặc đọc để bắt đầu ôn tập.</div>}
      </section>
      <section><div className="section-heading"><div><span className="kicker">KẾT QUẢ GẦN ĐÂY</span><h2>Những lần đã nộp</h2></div></div>
        {recent.length ? <div className="recent-list">{recent.map((item, i) => <div key={i} className="recent-card"><div><small>{item.section === 'listening' ? 'NGHE' : 'ĐỌC'} · {item.date ? new Date(item.date).toLocaleDateString('vi-VN') : 'Trước đây'}</small><strong>{item.title}</strong></div><span>{item.score}/{item.total}</span></div>)}</div> : <div className="progress-empty">Kết quả sẽ xuất hiện sau khi bạn nộp bài đầu tiên.</div>}
      </section>
    </div>
    <div className="progress-shortcuts"><button onClick={() => openLibrary('listening')}><Headphones size={20} /> Thư viện đề nghe <ArrowRight size={16} /></button><button onClick={() => openLibrary('reading')}><BookOpen size={20} /> Thư viện đề đọc <ArrowRight size={16} /></button></div>
  </div>
}
