import React, { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import {
  ArrowLeft, ArrowRight, BookOpen, Check, CheckCircle, CaretDown as ChevronDown,
  Clock, Headphones, Highlighter, House, List, Pause, Play, Plus,
  ArrowCounterClockwise as RotateCcw, SkipBack, SkipForward, Sparkle, Timer, UploadSimple,
  Waveform, X
} from '@phosphor-icons/react'
import './styles.css'
import './library.css'
import LibraryPage from './LibraryPage'
import { listeningExams, listeningFolders } from './listeningExams'
import { readingExams, readingFolders } from './readingExams'
import { evidenceRanges } from './evidence'
import ProgressHome from './ProgressHome'
import { learner } from './learner'

const formatTime = seconds => `${String(Math.floor(seconds / 60)).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`

function App() {
  const [view, setView] = useState('home')
  const [selectedExamId, setSelectedExamId] = useState(listeningExams[0].id)
  const [selectedReadingId, setSelectedReadingId] = useState(readingExams[0].id)
  const [examProgress, setExamProgress] = useState(() => {
    try { return JSON.parse(localStorage.getItem('lingua-listening-progress') || '{}') }
    catch { return {} }
  })
  const [readingProgress, setReadingProgress] = useState(() => {
    try { return JSON.parse(localStorage.getItem('lingua-reading-progress') || '{}') }
    catch { return {} }
  })
  const [attemptHistory, setAttemptHistory] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('lingua-attempt-history') || '{}')
      for (const [exams, key] of [[listeningExams, 'lingua-listening-progress'], [readingExams, 'lingua-reading-progress']]) {
        const old = JSON.parse(localStorage.getItem(key) || '{}')
        for (const exam of exams) if (old[exam.id]?.submitted && !saved[exam.id]?.length) {
          const answers = old[exam.id].answers || {}
          saved[exam.id] = [{ score: exam.questions.reduce((sum, q, i) => sum + (answers[i] === q.answer ? 1 : 0), 0), total: exam.questions.length, seconds: null, date: null, answers, legacy: true }]
        }
      }
      return saved
    }
    catch { return {} }
  })
  const [folderOpen, setFolderOpen] = useState(null)
  const [answers, setAnswers] = useState({ listening: {}, reading: {} })
  const [results, setResults] = useState({ listening: false, reading: false })
  const [readingSetup, setReadingSetup] = useState(false)
  const [libraryQuery, setLibraryQuery] = useState('')
  const [libraryFilter, setLibraryFilter] = useState('all')
  const [readingStarted, setReadingStarted] = useState(false)
  const [duration, setDuration] = useState(15)
  const [remaining, setRemaining] = useState(15 * 60)
  const [highlights, setHighlights] = useState({})
  const [transcriptHighlights, setTranscriptHighlights] = useState({})
  const [pendingHighlight, setPendingHighlight] = useState(null)
  const [audioUrl, setAudioUrl] = useState(null)
  const [playing, setPlaying] = useState(false)
  const [speechProgress, setSpeechProgress] = useState(0)
  const [activeQuestion, setActiveQuestion] = useState(0)
  const [showTranscript, setShowTranscript] = useState(false)
  const audioRef = useRef(null)
  const fileRef = useRef(null)
  const speechTimer = useRef(null)
  const speechStart = useRef(0)
  const listening = listeningExams.find(exam => exam.id === selectedExamId) || listeningExams[0]
  const reading = readingExams.find(exam => exam.id === selectedReadingId) || readingExams[0]
  const demoText = listening.transcript.map(x => x[1]).join(' ')

  useEffect(() => { localStorage.setItem('lingua-listening-progress', JSON.stringify(examProgress)) }, [examProgress])
  useEffect(() => { localStorage.setItem('lingua-reading-progress', JSON.stringify(readingProgress)) }, [readingProgress])
  useEffect(() => { localStorage.setItem('lingua-attempt-history', JSON.stringify(attemptHistory)) }, [attemptHistory])
  useEffect(() => {
    if (view === 'reading') setReadingProgress(p => {
      const old = p[selectedReadingId] || {}
      return JSON.stringify(old.highlights || {}) === JSON.stringify(highlights) ? p : { ...p, [selectedReadingId]: { ...old, highlights } }
    })
  }, [highlights, view, selectedReadingId])
  useEffect(() => {
    if (view === 'listening') setExamProgress(p => {
      const old = p[selectedExamId] || {}
      return JSON.stringify(old.highlights || {}) === JSON.stringify(transcriptHighlights) ? p : { ...p, [selectedExamId]: { ...old, highlights: transcriptHighlights } }
    })
  }, [transcriptHighlights, view, selectedExamId])

  useEffect(() => {
    if (!readingStarted || results.reading) return
    const id = setInterval(() => setRemaining(s => {
      if (s <= 1) return 0
      return s - 1
    }), 1000)
    return () => clearInterval(id)
  }, [readingStarted, results.reading, selectedReadingId, answers.reading])
  useEffect(() => {
    if (readingStarted && !results.reading) setReadingProgress(p => ({ ...p, [selectedReadingId]: { ...p[selectedReadingId], timeLeft: remaining } }))
  }, [remaining, readingStarted, results.reading, selectedReadingId])
  useEffect(() => {
    if (readingStarted && remaining === 0 && !results.reading) submit('reading')
  }, [remaining, readingStarted, results.reading])

  useEffect(() => () => {
    window.speechSynthesis?.cancel()
    clearInterval(speechTimer.current)
    if (audioUrl?.startsWith('blob:')) URL.revokeObjectURL(audioUrl)
  }, [audioUrl])

  const stopDemo = () => {
    window.speechSynthesis?.cancel()
    clearInterval(speechTimer.current)
    setPlaying(false)
  }

  const playDemo = (from = speechProgress) => {
    if (!('speechSynthesis' in window)) return
    stopDemo()
    const words = demoText.split(' ')
    const startWord = Math.floor((from / 100) * words.length)
    const utterance = new SpeechSynthesisUtterance(words.slice(startWord).join(' '))
    utterance.lang = 'en-US'
    utterance.rate = 0.88
    utterance.onend = () => { clearInterval(speechTimer.current); setPlaying(false); setSpeechProgress(100) }
    speechStart.current = Date.now() - (from / 100) * 47000
    speechTimer.current = setInterval(() => setSpeechProgress(Math.min(100, ((Date.now() - speechStart.current) / 47000) * 100)), 200)
    window.speechSynthesis.speak(utterance)
    setPlaying(true)
  }

  const toggleAudio = () => {
    if (audioUrl) {
      if (audioRef.current?.paused) audioRef.current.play()
      else audioRef.current?.pause()
    } else if (playing) stopDemo()
    else playDemo()
  }

  const seekAudio = amount => {
    if (audioUrl && audioRef.current) {
      audioRef.current.currentTime = Math.max(0, Math.min(audioRef.current.duration || 0, audioRef.current.currentTime + amount))
    } else {
      const next = Math.max(0, Math.min(100, speechProgress + amount / 47 * 100))
      setSpeechProgress(next)
      if (playing) playDemo(next)
    }
  }

  const choose = (section, q, option) => {
    setAnswers(a => ({ ...a, [section]: { ...a[section], [q]: option } }))
    const id = section === 'listening' ? selectedExamId : selectedReadingId
    const update = p => ({ ...p, [id]: { ...p[id], answers: { ...p[id]?.answers, [q]: option }, lastUpdated: Date.now() } })
    if (section === 'listening') setExamProgress(update)
    else setReadingProgress(update)
  }
  const submit = section => {
    stopDemo()
    audioRef.current?.pause()
    const id = section === 'listening' ? selectedExamId : selectedReadingId
    const data = section === 'listening' ? listening : reading
    const progress = section === 'listening' ? examProgress[id] : readingProgress[id]
    if (progress?.submitted) return
    const elapsed = section === 'reading'
      ? Math.max(0, (progress?.duration || duration) * 60 - remaining)
      : (progress?.elapsedSeconds || 0) + (progress?.activeSince ? Math.max(0, Math.floor((Date.now() - progress.activeSince) / 1000)) : 0)
    const attempt = { score: data.questions.reduce((sum, q, i) => sum + (answers[section][i] === q.answer ? 1 : 0), 0), total: data.questions.length, seconds: elapsed, date: new Date().toISOString(), answers: { ...answers[section] } }
    setAttemptHistory(h => ({ ...h, [id]: [...(h[id] || []), attempt] }))
    const update = p => ({ ...p, [id]: { ...p[id], answers: answers[section], submitted: true, elapsedSeconds: elapsed, activeSince: null, lastUpdated: Date.now() } })
    if (section === 'listening') setExamProgress(update)
    else { setReadingProgress(update); setReadingStarted(false) }
    setResults(r => ({ ...r, [section]: true }))
  }
  const reset = section => {
    setAnswers(a => ({ ...a, [section]: {} }))
    setResults(r => ({ ...r, [section]: false }))
    setActiveQuestion(0)
    if (section === 'reading') { setReadingProgress(p => ({ ...p, [selectedReadingId]: { answers: {}, submitted: false } })); setReadingStarted(false); setRemaining(duration * 60); setHighlights({}); setReadingSetup(true) }
    else { setExamProgress(p => ({ ...p, [selectedExamId]: { answers: {}, submitted: false, startedAt: Date.now(), activeSince: Date.now(), elapsedSeconds: 0 } })); setShowTranscript(false); setSpeechProgress(0); setTranscriptHighlights({}) }
  }
  const goHome = () => {
    stopDemo()
    audioRef.current?.pause()
    if (view === 'listening' && !results.listening) setExamProgress(p => {
      const old = p[selectedExamId] || {}
      return { ...p, [selectedExamId]: { ...old, elapsedSeconds: (old.elapsedSeconds || 0) + (old.activeSince ? Math.max(0, Math.floor((Date.now() - old.activeSince) / 1000)) : 0), activeSince: null } }
    })
    setReadingStarted(false)
    setReadingSetup(false)
    setView('home')
  }
  const open = section => {
    stopDemo(); audioRef.current?.pause()
    if (view === 'listening' && !results.listening) setExamProgress(p => {
      const old = p[selectedExamId] || {}
      return { ...p, [selectedExamId]: { ...old, elapsedSeconds: (old.elapsedSeconds || 0) + (old.activeSince ? Math.max(0, Math.floor((Date.now() - old.activeSince) / 1000)) : 0), activeSince: null } }
    })
    setLibraryQuery(''); setLibraryFilter('all'); setFolderOpen(view === section ? (section === 'listening' ? listening.folderId : reading.folderId) : null); setReadingStarted(false); setView(`${section}-library`)
  }
  const startExam = (section, examId) => {
    stopDemo(); audioRef.current?.pause(); setView(section); setActiveQuestion(0)
    if (section === 'listening') {
      const exam = listeningExams.find(item => item.id === examId) || listeningExams[0]
      setSelectedExamId(exam.id)
      setAnswers(a => ({ ...a, listening: examProgress[exam.id]?.answers || {} }))
      setResults(r => ({ ...r, listening: !!examProgress[exam.id]?.submitted }))
      setAudioUrl(exam.audio)
      setSpeechProgress(0)
      setTranscriptHighlights(examProgress[exam.id]?.highlights || {})
      if (!examProgress[exam.id]?.submitted) setExamProgress(p => ({ ...p, [exam.id]: { ...p[exam.id], startedAt: p[exam.id]?.startedAt || Date.now(), activeSince: Date.now(), elapsedSeconds: p[exam.id]?.elapsedSeconds || 0, lastUpdated: Date.now() } }))
    }
    if (section === 'reading') {
      const exam = readingExams.find(item => item.id === examId) || readingExams[0]
      setSelectedReadingId(exam.id)
      setAnswers(a => ({ ...a, reading: readingProgress[exam.id]?.answers || {} }))
      setResults(r => ({ ...r, reading: !!readingProgress[exam.id]?.submitted }))
      setReadingStarted(false)
      setHighlights(readingProgress[exam.id]?.highlights || {})
      if (!readingProgress[exam.id]?.submitted) {
        if (readingProgress[exam.id]?.startedAt) {
          setDuration(readingProgress[exam.id].duration || 15)
          setRemaining(readingProgress[exam.id].timeLeft ?? (readingProgress[exam.id].duration || 15) * 60)
          setReadingStarted(true)
        } else setReadingSetup(true)
      }
    }
  }
  const retakeExam = (section, examId) => {
    stopDemo()
    audioRef.current?.pause()
    setActiveQuestion(0)
    setAnswers(previous => ({ ...previous, [section]: {} }))
    setResults(previous => ({ ...previous, [section]: false }))
    if (section === 'listening') {
      const exam = listeningExams.find(item => item.id === examId)
      if (!exam) return
      const now = Date.now()
      setSelectedExamId(examId)
      setAudioUrl(exam.audio)
      setSpeechProgress(0)
      setShowTranscript(false)
      setTranscriptHighlights({})
      setExamProgress(previous => ({
        ...previous,
        [examId]: { answers: {}, highlights: {}, submitted: false, startedAt: now, activeSince: now, elapsedSeconds: 0, lastUpdated: now }
      }))
    } else {
      const exam = readingExams.find(item => item.id === examId)
      if (!exam) return
      setSelectedReadingId(examId)
      setHighlights(readingProgress[examId]?.highlights || {})
      setReadingStarted(false)
      setDuration(15)
      setRemaining(15 * 60)
      setReadingSetup(true)
    }
    setView(section)
  }

  const captureHighlight = (e, kind) => {
    const selection = window.getSelection()
    if (!selection || selection.isCollapsed || selection.toString().trim().length < 2) return
    const range = selection.getRangeAt(0)
    const element = (range.startContainer.nodeType === Node.ELEMENT_NODE ? range.startContainer : range.startContainer.parentElement)?.closest('[data-selectable]')
    if (!element || !element.contains(range.endContainer)) return
    const before = range.cloneRange()
    before.selectNodeContents(element)
    before.setEnd(range.startContainer, range.startOffset)
    const value = selection.toString()
    const lead = value.length - value.trimStart().length
    const start = before.toString().length + lead
    const end = start + value.trim().length
    const rect = range.getBoundingClientRect()
    setPendingHighlight({ kind, index: Number(element.dataset.selectable), start, end, x: Math.min(window.innerWidth - 88, Math.max(8, rect.left + rect.width / 2)), y: Math.max(8, rect.top - 38) })
  }

  const applyHighlight = () => {
    if (!pendingHighlight) return
    const { kind, index, start, end } = pendingHighlight
    const setter = kind === 'reading' ? setHighlights : setTranscriptHighlights
    setter(previous => ({ ...previous, [index]: [...(previous[index] || []), { start, end }] }))
    window.getSelection()?.removeAllRanges()
    setPendingHighlight(null)
  }

  const removeHighlight = (kind, index, rangeIndex) => {
    const setter = kind === 'reading' ? setHighlights : setTranscriptHighlights
    setter(previous => ({ ...previous, [index]: (previous[index] || []).filter((_, i) => i !== rangeIndex) }))
  }

  const renderMarked = (text, ranges, kind, index) => {
    const selected = [...(ranges || [])].sort((a, b) => a.start - b.start)
    if (!selected.length) return text
    let cursor = 0
    const parts = []
    selected.forEach((range, i) => {
      parts.push(text.slice(cursor, range.start))
      parts.push(<mark className="user-highlight" key={i} title="Bấm để xoá highlight" onClick={event => { event.stopPropagation(); removeHighlight(kind, index, (ranges || []).indexOf(range)) }}>{text.slice(range.start, range.end)}</mark>)
      cursor = range.end
    })
    parts.push(text.slice(cursor))
    return parts
  }
  const renderParagraph = (text, index) => renderMarked(text, highlights[index], 'reading', index)
  const renderEvidenceText = (text, index, kind, evidence) => {
    const marked = (kind === 'reading' ? highlights : transcriptHighlights)[index] || []
    const cited = evidence.filter(item => item.index === index)
    const bounds = [...new Set([0, text.length, ...marked.flatMap(item => [item.start, item.end]), ...cited.flatMap(item => [item.start, item.end])])].filter(position => position >= 0 && position <= text.length).sort((a, b) => a - b)
    return bounds.slice(0, -1).map((start, i) => {
      const end = bounds[i + 1]
      const citations = cited.filter(item => item.start === start)
      const activeCitation = cited.some(item => item.start <= start && item.end >= end)
      const highlightIndex = marked.findIndex(item => item.start <= start && item.end >= end)
      let content = text.slice(start, end)
      if (activeCitation) content = <strong className="evidence-strong">{content}</strong>
      if (highlightIndex >= 0) content = <mark className="user-highlight" title="Bấm để xoá highlight" onClick={event => { event.stopPropagation(); removeHighlight(kind, index, highlightIndex) }}>{content}</mark>
      return <React.Fragment key={i}>{citations.map(item => <span className="evidence-ref" data-question-ref={item.question} data-number={`(${item.question})`} key={item.question} aria-label={`Dẫn chứng câu ${item.question}`} />)}{content}</React.Fragment>
    })
  }
  const evidence = (view === 'listening' || view === 'reading') && results[view] ? evidenceRanges(view === 'listening' ? listening : reading, view) : []

  const isExam = view === 'listening' || view === 'reading'
  const isLibrary = view === 'listening-library' || view === 'reading-library'
  const librarySection = view.startsWith('listening') ? 'listening' : 'reading'
  const currentData = view === 'listening' ? listening : reading
  const answeredCount = section => Object.keys(answers[section]).length
  const score = section => (section === 'listening' ? listening : reading).questions.reduce((sum, q, i) => sum + (answers[section][i] === q.answer ? 1 : 0), 0)

  return <div className={`app-shell ${isExam ? 'exam-shell' : ''}`}>
    <aside className="sidebar">
      <div className="brand" onClick={goHome} role="button" tabIndex={0} aria-label="Về trang chủ"><div className="brand-mark"><Waveform size={23} weight="bold" /></div><div><strong>{learner.name}<span>.</span></strong><small>ÔN THI TIẾNG ANH</small></div></div>
      <div className="sidebar-section">GÓC ÔN TẬP</div>
      <nav className="main-nav">
        <button className={view === 'home' ? 'active' : ''} onClick={goHome}><House size={19} weight={view === 'home' ? 'fill' : 'regular'} /> Tổng quan</button>
        <button className={view.startsWith('listening') ? 'active' : ''} onClick={() => open('listening')}><Headphones size={19} /> Luyện nghe <span className="nav-count">{String(listeningExams.length).padStart(2, '0')}</span></button>
        <button className={view.startsWith('reading') ? 'active' : ''} onClick={() => open('reading')}><BookOpen size={19} /> Luyện đọc <span className="nav-count">{String(readingExams.length).padStart(2, '0')}</span></button>
      </nav>
      <div className="sidebar-spacer" />
      <div className="side-tip"><Sparkle size={21} /><strong>Học theo nhịp của mình.</strong><p>Mỗi bài đã làm đều được lưu lại để Phương dễ xem tiến trình và ôn tiếp.</p></div>
      <div className="sidebar-foot"><span className="avatar">{learner.initials}</span><div><strong>{learner.name}</strong><small>Không gian ôn tập cá nhân</small></div></div>
    </aside>

    <main className="main">
      {isExam && <div className="exam-topbar"><button className="exam-exit" onClick={() => open(view)} aria-label="Thoát bài thi"><X size={19} /></button><div className="exam-top-title"><span>ĐỀ ÔN TẬP · {view === 'listening' ? 'KỸ NĂNG NGHE' : 'KỸ NĂNG ĐỌC'}</span><strong>{currentData.title}</strong></div><div className="exam-progress"><span>Đã làm {answeredCount(view)}/{currentData.questions.length}</span><div><i style={{ width: `${answeredCount(view) / currentData.questions.length * 100}%` }} /></div></div><div className="exam-time">{view === 'reading' && readingStarted && !results.reading ? <><Timer size={18} /> {formatTime(remaining)}</> : <><Waveform size={18} /> {results[view] ? 'Hoàn thành' : 'Bài luyện tập'}</>}</div></div>}
      <header className="topbar"><div className="breadcrumb">ÔN THI TIẾNG ANH <span>/</span> <b>{view === 'home' ? `Tiến trình của ${learner.firstName}` : librarySection === 'listening' ? 'Thư viện đề nghe' : 'Thư viện đề đọc'}</b></div><div className="topbar-right"><div className="today-dot" /> Góc học của {learner.name} <span className="top-avatar">{learner.initials}</span></div></header>

      {view === 'home' && <ProgressHome listeningExams={listeningExams} readingExams={readingExams} listeningProgress={examProgress} readingProgress={readingProgress} history={attemptHistory} startExam={startExam} openLibrary={open} />}

      {isLibrary && <LibraryPage section={librarySection} folderOpen={folderOpen} setFolderOpen={setFolderOpen} query={libraryQuery} setQuery={setLibraryQuery} filter={libraryFilter} setFilter={setLibraryFilter} listeningExams={listeningExams} listeningFolders={listeningFolders} readingExams={readingExams} readingFolders={readingFolders} listeningProgress={examProgress} readingProgress={readingProgress} history={attemptHistory} startExam={startExam} retakeExam={retakeExam} goHome={goHome} />}

      {isExam && <div className={`page practice-page ${results[view] ? 'exam-result-page' : 'exam-working-page'}`}>
        <button className="back-link" onClick={() => open(view)}><ArrowLeft size={17} /> Về thư viện đề</button>
        <div className="practice-heading"><div><div className="eyebrow"><span className="eyebrow-line" /> {view === 'listening' ? 'LUYỆN NGHE' : 'LUYỆN ĐỌC'} <span className="heading-dot">·</span> {view === 'listening' ? `BÀI ${String(listening.number).padStart(2, '0')}` : `BÀI ${String(reading.number).padStart(2, '0')}`}</div><h1>{currentData.title}</h1><p>{currentData.subtitle || currentData.description}</p></div><div className="heading-status">{results[view] ? <><CheckCircle size={19} /> Đã hoàn thành</> : view === 'reading' && readingStarted ? <><Timer size={19} /> Còn {formatTime(remaining)}</> : <><span className="status-dot" /> Đang luyện tập</>}</div></div>
        {results[view] ? <ReviewPanel section={view} data={currentData} answers={answers[view]} score={score(view)} reset={() => reset(view)} back={() => open(view)} evidence={evidence} onSelect={captureHighlight} renderEvidenceText={renderEvidenceText} /> : view === 'listening' ? <div className="practice-grid"><div className="content-column"><div className="panel audio-panel"><div className="panel-label"><Waveform size={18} /> AUDIO · ĐOẠN HỘI THOẠI</div><h2>Listen to the conversation</h2><p>Nghe đoạn hội thoại và chọn đáp án phù hợp nhất cho mỗi câu hỏi.</p><div className="player"><button className="skip-btn" aria-label="Lùi 10 giây" onClick={() => seekAudio(-10)}><SkipBack size={21} /></button><button className="play-btn" aria-label={playing ? 'Tạm dừng' : 'Phát'} onClick={toggleAudio}>{playing ? <Pause size={23} weight="fill" /> : <Play size={23} weight="fill" />}</button><button className="skip-btn" aria-label="Tiến 10 giây" onClick={() => seekAudio(10)}><SkipForward size={21} /></button><div className="track-wrap"><div className="track-time"><span>{audioUrl && audioRef.current ? formatTime(Math.floor(audioRef.current.currentTime || 0)) : formatTime(Math.floor(speechProgress * .47))}</span><span>{audioUrl && audioRef.current ? formatTime(Math.floor(audioRef.current.duration || listening.duration)) : formatTime(listening.duration)}</span></div><input aria-label="Tua bài nghe" className="audio-range" type="range" min="0" max="100" value={audioUrl && audioRef.current?.duration ? (audioRef.current.currentTime / audioRef.current.duration) * 100 : speechProgress} onChange={e => { const value = Number(e.target.value); if (audioUrl && audioRef.current?.duration) audioRef.current.currentTime = value / 100 * audioRef.current.duration; else { setSpeechProgress(value); if (playing) playDemo(value) } }} style={{ '--progress': `${audioUrl && audioRef.current?.duration ? (audioRef.current.currentTime / audioRef.current.duration) * 100 : speechProgress}%` }} /></div></div><div className="audio-footer"><span>File nghe của đề</span><button onClick={() => fileRef.current?.click()}><UploadSimple size={16} /> {audioUrl ? 'Đổi file nghe' : 'Thử với file nghe của bạn'}</button><input ref={fileRef} type="file" accept="audio/*" hidden onChange={e => { const file = e.target.files?.[0]; if (file) { stopDemo(); if (audioUrl?.startsWith('blob:')) URL.revokeObjectURL(audioUrl); setAudioUrl(URL.createObjectURL(file)) } }} /><audio ref={audioRef} src={audioUrl || undefined} onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onLoadedMetadata={() => setSpeechProgress(p => p + 0.001)} onTimeUpdate={() => setSpeechProgress(p => p + 0.001)} onEnded={() => setPlaying(false)} /></div></div><div className="transcript-box"><div><span className="transcript-icon"><List size={20} /></span><div><strong>Transcript bài nghe</strong><p>Mở sau khi nộp bài để đối chiếu nội dung.</p></div></div><span className="lock-text">SAU KHI NỘP BÀI</span></div></div><QuestionPanel section="listening" data={listening} active={activeQuestion} setActive={setActiveQuestion} answers={answers.listening} choose={choose} submit={submit} /></div> : <div className="practice-grid reading-grid"><div className="content-column"><div className="reading-toolbar"><div><BookOpen size={19} /><span>BÀI ĐỌC</span></div><div><Highlighter size={18} /> Bôi đen văn bản để đánh dấu</div></div><article className="reading-passage" onMouseUp={event => captureHighlight(event, 'reading')}><h2>{reading.title}</h2><div className="passage-rule" />{reading.paragraphs.map((p, i) => <p data-paragraph={i} key={i}><strong>{reading.paragraphLabels?.[i] || String.fromCharCode(65 + i)}</strong> <span data-selectable={i}>{renderParagraph(p, i)}</span></p>)}</article><button className="clear-highlights" onClick={() => setHighlights({})}><X size={15} /> Xóa đánh dấu</button></div><QuestionPanel section="reading" data={reading} active={activeQuestion} setActive={setActiveQuestion} answers={answers.reading} choose={choose} submit={submit} remaining={remaining} /></div>}
      </div>}
    </main>
    {pendingHighlight && <button className="highlight-popover" style={{ left: pendingHighlight.x, top: pendingHighlight.y }} onMouseDown={event => event.preventDefault()} onClick={applyHighlight}><Highlighter size={14} /> Highlight</button>}
    {readingSetup && <div className="modal-backdrop"><div className="setup-modal"><button className="modal-close" aria-label="Đóng" onClick={() => { setReadingSetup(false); setFolderOpen(reading.folderId); setView('reading-library') }}><X size={20} /></button><div className="setup-icon"><Timer size={29} /></div><span className="kicker">TRƯỚC KHI BẮT ĐẦU</span><h2>Chọn thời gian<br />làm bài đọc</h2><p>Đồng hồ sẽ bắt đầu đếm ngược khi bạn vào bài. Hết giờ, bài sẽ tự động nộp.</p><label htmlFor="duration">Thời gian làm bài</label><div className="select-wrap"><select id="duration" value={duration} onChange={e => setDuration(Number(e.target.value))}><option value="5">5 phút · Luyện nhanh</option><option value="10">10 phút</option><option value="15">15 phút · Đề xuất</option><option value="20">20 phút</option><option value="30">30 phút</option></select><ChevronDown size={18} /></div><button className="primary-btn setup-start" onClick={() => { const now = Date.now(); setReadingProgress(p => ({ ...p, [selectedReadingId]: { answers: {}, highlights: {}, startedAt: now, lastUpdated: now, duration, timeLeft: duration * 60, submitted: false } })); setHighlights({}); setReadingStarted(true); setRemaining(duration * 60); setReadingSetup(false) }}>Vào làm bài <ArrowRight size={18} /></button></div></div>}
  </div>
}

function ReviewPanel({ section, data, answers, score, reset, back, evidence, onSelect, renderEvidenceText }) {
  const rows = section === 'listening' ? data.transcript.map(([label, text]) => ({ label, text })) : data.paragraphs.map((text, i) => ({ label: data.paragraphLabels?.[i] || String.fromCharCode(65 + i), text }))
  return <section className="result-layout review-layout">
    <div className="result-banner"><div className="result-badge"><Check size={30} weight="bold" /></div><span>HOÀN THÀNH BÀI LUYỆN TẬP</span><h2>{score}/{data.questions.length} câu đúng</h2><p>{score === data.questions.length ? 'Rất tốt! Bạn đã nắm chắc nội dung bài này.' : 'Xem lại đáp án, dẫn chứng và giải thích để ghi nhớ kiến thức tốt hơn.'}</p><div className="result-actions"><button className="primary-btn" onClick={reset}><RotateCcw size={17} /> Làm lại bài</button><button className="outline-btn" onClick={back}>Về thư viện đề</button></div></div>
    <div className="review-grid"><div className="review-source"><div className="section-heading"><div><span className="kicker">NỘI DUNG TOÀN BỘ ĐỀ</span><h2>{section === 'listening' ? 'Transcript bài nghe' : 'Bài đọc'}</h2></div></div>{section === 'listening' && <div className="review-audio"><span><Waveform size={16} /> Nghe lại bài này</span><audio controls preload="metadata" src={data.audio} aria-label={`Nghe lại ${data.title}`} /></div>}<p className="review-hint">Đoạn in đậm và số (1), (2)… là dẫn chứng cho từng câu. Bôi đen rồi bấm Highlight để tự đánh dấu.</p><div className="review-source-text" onMouseUp={event => onSelect(event, section)}>{rows.map(({ label, text }, i) => <p key={i}><span className="source-speaker">{label}</span><span data-selectable={i}>{renderEvidenceText(text, i, section, evidence)}</span></p>)}</div></div>
      <div className="review-area"><div className="section-heading"><div><span className="kicker">XEM LẠI BÀI LÀM</span><h2>Đáp án & giải thích</h2></div></div>{data.questions.map((q, i) => {
        const chosen = answers[i]
        const sources = evidence.filter(item => item.question === i + 1)
        return <div className="review-card" key={i}><div className="review-head"><span>CÂU {String(i + 1).padStart(2, '0')}</span><span className={chosen === q.answer ? 'correct-pill' : 'wrong-pill'}>{chosen === q.answer ? 'Chính xác' : chosen === undefined ? 'Chưa trả lời' : 'Cần xem lại'}</span></div><h3>{q.prompt}</h3>{chosen !== undefined && chosen !== q.answer && <div className="review-chosen">Bạn đã chọn: {String.fromCharCode(65 + chosen)}. {q.options[chosen]}</div>}<div className="review-answer"><CheckCircle size={18} /> Đáp án đúng: <strong>{String.fromCharCode(65 + q.answer)}. {q.options[q.answer]}</strong></div><p>{q.explanation}</p>{sources.length > 0 && <div className="review-evidence"><strong>Dẫn chứng trong {section === 'listening' ? 'transcript' : 'bài đọc'}:</strong>{sources.map((item, j) => <blockquote key={j}>“{rows[item.index].text.slice(item.start, item.end)}”</blockquote>)}</div>}<button className="evidence-jump" onClick={() => document.querySelector(`[data-question-ref="${i + 1}"]`)?.scrollIntoView({ behavior: 'smooth', block: 'center' })}>Xem đoạn ({i + 1}) bên trái <ArrowRight size={14} /></button></div>
      })}</div></div>
  </section>
}

function QuestionPanel({ section, data, active, setActive, answers, choose, submit, remaining }) {
  return <div className="questions-column exam-questions">
    <div className="exam-question-intro"><span className="kicker">PHẦN CÂU HỎI</span><h2>Chọn một đáp án cho mỗi câu</h2><p>Cuộn xuống để xem toàn bộ câu hỏi trong đề.</p></div>
    <div className="exam-question-list">{data.questions.map((q, index) => <section className="exam-question" key={index}>
      <div className="exam-question-head"><span>CÂU {String(index + 1).padStart(2, '0')}</span><span>{answers[index] !== undefined ? <><Check size={14} /> Đã chọn</> : 'Chưa trả lời'}</span></div>
      <h3>{q.prompt}</h3>
      <div className="exam-options">{q.options.map((option, i) => <label className={answers[index] === i ? 'selected' : ''} key={i}><input type="radio" name={`${section}-${index}`} checked={answers[index] === i} onChange={() => choose(section, index, i)} /><span className="radio-ui" /><span className="option-letter">{String.fromCharCode(65 + i)}.</span><span>{option}</span></label>)}</div>
    </section>)}</div>
    <div className="exam-submit"><div><strong>{Object.keys(answers).length}/{data.questions.length} câu đã trả lời</strong><p>{section === 'reading' ? `Còn ${formatTime(remaining)} để hoàn thành` : 'Kiểm tra lại đáp án trước khi nộp bài.'}</p></div><button className="submit-btn" onClick={() => submit(section)}>Nộp bài <ArrowRight size={17} /></button></div>
  </div>
}

const root = createRoot(document.getElementById('root'))
root.render(<App />)
if (import.meta.hot) import.meta.hot.dispose(() => root.unmount())

