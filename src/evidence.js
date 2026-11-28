const stopWords = new Set('the and for with from that this they them their there which what when where who how why does did are was were have has had can will would could should about into only after before then than much more most your you she her his him its it not but all one two three four five also some been being a an in on at to of is be by as or if do so very according speaker section conversation event true false'.split(' '))

const normalize = value => value.toLowerCase().normalize('NFKD')
  .replace(/[\u0300-\u036f]/g, '')
  .replace(/[\u2018\u2019]/g, "'")
  .replace(/[^a-z0-9' ]/g, ' ')
  .replace(/\s+/g, ' ').trim()
const words = value => normalize(value).split(' ').filter(word => word.length > 2 && !stopWords.has(word))
const sentences = text => {
  const found = []
  const pattern = /[^.!?]+(?:[.!?]+|$)/g
  for (const match of text.matchAll(pattern)) {
    const trimmed = match[0].trim()
    if (trimmed) found.push({ text: trimmed, start: match.index + match[0].indexOf(trimmed), end: match.index + match[0].indexOf(trimmed) + trimmed.length })
  }
  return found
}

const manualHints = {
  'lms-01': {
    1: [0, 'a lot of different activities at different times of the day'],
    2: [1, 'since we opened ten years ago'],
    3: [2, 'very reasonable prices for massages'],
    4: [2, 'you don’t need to bring a mat'],
    5: [3, 'use the gym and go to two classes a week'],
    6: [4, 'exercise programmes and give advice about lifestyle and diet'],
    7: [5, 'you can only come in here with trainers on'],
    8: [6, 'our own brand of sportswear, sports drinks and supplements'],
    9: [6, 'offer informal swimming tips'],
    10: [7, 'brochure with the timetables']
  },
  'b2-02': {
    1: [0, 'make our memory function better'],
    2: [1, 'still at nursery school'],
    3: [[1, 'long-term memory and short-term memory'], [1, 'combination of both types of memory']],
    4: [2, 'name of your pet dog'],
    5: [3, 'visualise an image that is connected'],
    6: [4, 'instead of reading a text aloud'],
    7: [[4, 'sing lists of historical facts'], [4, 'sing in my head']],
    8: [[5, 'saved the best one till last'], [5, 'Teach it']],
    9: [5, 'friend in a study group is ideal'],
    10: [5, 'our brains develop and work better']
  },
  'b2-01': {
    1: [0, 'using new technology'],
    2: [1, 'posting videos on YouTube'],
    3: [[1, 'number one on Twitter'], [1, 'most influential person in the world because of that']],
    4: [2, 'problem with privacy'],
    5: [3, 'only 11 years old'],
    6: [3, 'rookie is an American word'],
    7: [3, 'huge following'],
    8: [4, 'that upset her'],
    9: [4, 'both adults and teenagers'],
    10: [5, 'less pressure from fans and the press']
  },
  'b1-01': {
    4: [2, "you don't need to bring a mat"],
    6: [5, 'trainers on']
  },
  'b1-04': {
    1: [[0, 'professional DJ coming along'], [0, 'three different bands lined up']],
    3: [[1, 'It does get quite crowded'], [1, 'watch out for pickpockets']]
  },
  'b1-05': {
    1: [0, 'retake the whole course'],
    2: [[1, 'jumped over the hedge after it'], [1, 'he got hit by a car']],
    3: [0, 'really expensive course'],
    4: [2, 'blue tracksuit'],
    5: [1, 'nothing she could do']
  },
  'b1-06': { 3: [2, 'no problem parking'] },
  'b1-2-01': {
    1: [0, 'when we were little and my mum was working'],
    2: [0, 'started eating more healthily'],
    3: [1, 'when he was at uni I went to stay with him'],
    5: [2, 'we fell out because we both liked the same boy'],
    6: [2, "study in London and she's going to Manchester"],
    7: [3, 'we were into the same things'],
    9: [4, 'I knew he was special from the beginning']
  },
  'b1-2-02': {
    2: [0, 'Llamas are the biggest animal'],
    3: [1, 'if you treat them properly'],
    4: [2, 'look as though they are smiling'],
    6: [3, "the wool's very expensive"],
    7: [4, 'licking the water off the cacti'],
    8: [4, 'llamas and alpacas in the UK']
  },
  'b1-2-04': {
    1: [0, 'in the 1980s'],
    2: [1, 'professionals use it at work'],
    4: [1, 'breaking down your work into separate jobs'],
    5: [2, 'One twenty-five-minute session is one pomodoro'],
    6: [3, "I use my dad's kitchen timer"],
    8: [3, 'get my homework done a lot quicker']
  },
  'b1-2-05': {
    3: [1, 'really easy and exciting too'],
    5: [2, "They're in the Musee d'Orsay"],
    6: [[2, 'the Rodin Museum'], [2, 'the thinker']]
  },
  'b1-2-06': {
    1: [0, 'In terms of numbers, it has to be Magic Kingdom'],
    2: [0, 'new roller coaster called the Gatekeeper'],
    3: [0, 'More exciting.']
  }
}

export function evidenceRanges(exam, section) {
  const rows = section === 'reading' ? exam.paragraphs : exam.transcript.map(entry => entry[1])
  if (section === 'reading' && exam.evidence) {
    return exam.evidence.flatMap((items, question) => items.flatMap(({ paragraph, quote }) => {
      const start = rows[paragraph]?.indexOf(quote) ?? -1
      return start < 0 ? [] : [{ index: paragraph, start, end: start + quote.length, question: question + 1 }]
    }))
  }
  return exam.questions.flatMap((q, question) => {
    const hint = manualHints[exam.id]?.[question + 1]
    if (hint) {
      const hints = Array.isArray(hint[0]) ? hint : [hint]
      const matches = hints.flatMap(([index, phrase]) => {
        const match = sentences(rows[index]).find(sentence => normalize(sentence.text).includes(normalize(phrase)))
        return match ? [{ index, ...match, question: question + 1, score: 100 }] : []
      })
      if (matches.length === hints.length) return matches
    }
    const correct = q.options[q.answer] || ''
    const query = words(q.prompt + ' ' + correct)
    const quotes = [...q.explanation.matchAll(/[\u201c"]([^\u201d"]+)[\u201d"]/g)].map(match => normalize(match[1])).filter(phrase => phrase.length > 5)
    const candidates = rows.flatMap((row, index) => sentences(row).map(sentence => {
      const haystack = normalize(sentence.text)
      const hits = query.filter(word => haystack.includes(word)).length
      const quoteScore = quotes.some(quote => haystack.includes(quote)) ? 25 : 0
      const heading = exam.transcript[index][0].toLowerCase()
      const sectionMatch = q.prompt.match(/(?:section|conversation|event)\s+([a-e])/i)
      const headingScore = sectionMatch && heading.includes(sectionMatch[1].toLowerCase()) ? 5 : 0
      return { index, ...sentence, question: question + 1, score: hits + quoteScore + headingScore }
    }))
    candidates.sort((a, b) => b.score - a.score)
    return candidates[0]?.score > 0 ? [candidates[0]] : []
  })
}
