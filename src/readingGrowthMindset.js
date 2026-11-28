export const growthMindsetExam = {
  id: 'reading-c1-02',
  folderId: 'reading-c1',
  number: 2,
  title: 'Do you have the right mindset?',
  subtitle: 'Reading C1 · 5 đoạn · 10 câu hỏi',
  description: 'Tìm hiểu growth mindset, fixed mindset và vai trò của nỗ lực trong học tập.',
  paragraphLabels: ['1', '2', '3', '4', '5'],
  paragraphs: [
    "Think back to when you were in a classroom, maybe a maths classroom, and the teacher set a difficult problem. (That could have been any time between this morning or a few years ago.) Which of the following responses is closer to the way you reacted?\nA: Oh no, this is too hard for me. I'm not even going to seriously try and work it out.\nB: Ah, this is quite tricky but I like to push myself. Even if I don't get the answer right, maybe I'll learn something in the attempt.",
    "Early in her career, the psychologist Carol Dweck of Stanford University gave a group of ten-year-olds problems that were slightly too hard for them. One group reacted positively, said they loved challenge and understood that their abilities could be developed. She says they had a 'growth mindset' and are focused on what they can achieve in the future. But another group of children felt that their intelligence was being judged and they had failed. They had a 'fixed mindset' and were unable to imagine improving. Some of these children said they might cheat in the future; others looked for someone who had done worse than them to boost their self-esteem.",
    "Professor Dweck believes that there is a problem in education at the moment. For years, children have been praised for their intelligence or talent, but this makes them vulnerable to failure. They become performance-oriented, wanting to please by getting high grades, but they are not necessarily interested in learning for its own sake. The solution, according to Dweck, is to praise the process that children are engaged in: making an effort, using learning strategies, persevering and improving. This way they will become mastery-oriented (i.e. interested in getting better at something) and will achieve more. She contends that sustained effort over time is the key to outstanding achievement.",
    "Psychologists have been testing these theories. Students were taught that if they left their comfort zone and learned something new and difficult, the neurons in their brains would form stronger connections, making them more intelligent. These students made faster progress than a control group. In another study, underperforming school children on a Native American reservation were exposed to growth mindset techniques for a year. The results were nothing less than staggering. They came top in regional tests, beating children from much more privileged backgrounds. These children had previously felt that making an effort was a sign of stupidity, but they came to see it as the key to learning.",
    "So, back to our original question. If you answered B, well done – you already have a growth mindset. If A, don't worry; everyone is capable of becoming mastery-oriented with a little effort and self-awareness."
  ],
  evidence: [
    [{ paragraph: 0, quote: "B: Ah, this is quite tricky but I like to push myself. Even if I don't get the answer right, maybe I'll learn something in the attempt." }, { paragraph: 4, quote: 'If you answered B, well done – you already have a growth mindset.' }],
    [{ paragraph: 1, quote: "But another group of children felt that their intelligence was being judged and they had failed. They had a 'fixed mindset' and were unable to imagine improving." }],
    [{ paragraph: 2, quote: 'For years, children have been praised for their intelligence or talent, but this makes them vulnerable to failure.' }],
    [{ paragraph: 2, quote: 'The solution, according to Dweck, is to praise the process that children are engaged in: making an effort, using learning strategies, persevering and improving. This way they will become mastery-oriented (i.e. interested in getting better at something) and will achieve more.' }],
    [{ paragraph: 3, quote: 'Students were taught that if they left their comfort zone and learned something new and difficult, the neurons in their brains would form stronger connections, making them more intelligent. These students made faster progress than a control group.' }],
    [{ paragraph: 3, quote: 'These children had previously felt that making an effort was a sign of stupidity, but they came to see it as the key to learning.' }],
    [{ paragraph: 0, quote: 'Ah, this is quite tricky but I like to push myself.' }],
    [{ paragraph: 2, quote: 'making an effort, using learning strategies, persevering and improving' }],
    [{ paragraph: 3, quote: 'The results were nothing less than staggering.' }],
    [{ paragraph: 2, quote: 'They become performance-oriented, wanting to please by getting high grades, but they are not necessarily interested in learning for its own sake.' }, { paragraph: 2, quote: 'This way they will become mastery-oriented (i.e. interested in getting better at something) and will achieve more.' }]
  ],
  questions: [
    {
      prompt: "Which response (A or B) from the opening question reflects a 'growth mindset'?",
      options: ['Response A', 'Response B', 'Both A and B', 'Neither A nor B'],
      answer: 1,
      explanation: 'Đáp án B. Người chọn B xem bài khó là cơ hội thử sức và học hỏi, kể cả khi trả lời sai. Đoạn 5 cũng xác nhận rõ: người trả lời B đã có growth mindset. A thì định bỏ cuộc vì cho rằng mình không làm được.'
    },
    {
      prompt: "According to Carol Dweck, what characteristic defines children who have a 'fixed mindset'?",
      options: ['They love challenge and understand their abilities can be developed.', 'They feel their intelligence is being judged and are unable to imagine improving.', 'They are focused on what they can achieve in the future.', 'They are interested in learning for its own sake.'],
      answer: 1,
      explanation: 'Đáp án B. Nhóm fixed mindset cảm thấy trí thông minh của mình đang bị đánh giá và không hình dung được khả năng tiến bộ. Việc thích thử thách và tin năng lực có thể phát triển thuộc growth mindset.'
    },
    {
      prompt: 'Professor Dweck believes that praising children for their intelligence or talent makes them vulnerable to what?',
      options: ['Developing a growth mindset.', 'Becoming mastery-oriented.', 'Failure.', 'Learning for its own sake.'],
      answer: 2,
      explanation: 'Đáp án C. Đoạn 3 nêu trực tiếp việc khen trí thông minh hoặc tài năng khiến trẻ “vulnerable to failure”, tức dễ bị tổn thương khi thất bại. Trẻ có thể chỉ muốn đạt điểm cao để được công nhận.'
    },
    {
      prompt: "What is the solution Dweck suggests to encourage children to become 'mastery-oriented'?",
      options: ['Praising their high grades and performance.', 'Telling them they are very intelligent or talented.', 'Praising the process they are engaged in, like effort and perseverance.', 'Setting increasingly difficult problems for them.'],
      answer: 2,
      explanation: 'Đáp án C. Dweck đề xuất khen quá trình học: nỗ lực, sử dụng chiến lược, kiên trì và cải thiện. Cách này hướng trẻ đến việc giỏi lên thực sự (mastery-oriented), thay vì chỉ tìm điểm số hay lời khen.'
    },
    {
      prompt: 'What did students learn about their brains that helped them make faster progress in the study mentioned in paragraph 4?',
      options: ['That their intelligence was fixed and could not change.', 'That making an effort was a sign of stupidity.', 'That leaving their comfort zone strengthened neural connections, making them more intelligent.', 'That sustained effort over time is the key to achievement.'],
      answer: 2,
      explanation: 'Đáp án C. Học sinh được dạy rằng học điều mới và khó ngoài vùng an toàn giúp các nơron hình thành liên kết mạnh hơn. Sau đó nhóm này tiến bộ nhanh hơn nhóm đối chứng.'
    },
    {
      prompt: 'What was the previous belief held by the underperforming school children on the Native American reservation about making an effort?',
      options: ['It was the key to learning.', 'It was a sign of being mastery-oriented.', 'It was a sign of stupidity.', 'It was the best way to get strong neural connections.'],
      answer: 2,
      explanation: 'Đáp án C. Trước khi học theo phương pháp growth mindset, các em cho rằng phải cố gắng là dấu hiệu của sự kém thông minh. Sau đó các em mới nhìn nhận nỗ lực là chìa khóa để học.'
    },
    {
      prompt: 'Choose the word that is an ANTONYM for “tricky” as used in the phrase “Ah, this is quite tricky but I like to push myself” (Response B):',
      options: ['Challenging', 'Straightforward', 'Complex', 'Demanding'],
      answer: 1,
      explanation: 'Đáp án B. “Tricky” trong ngữ cảnh này nghĩa là khó hoặc phức tạp. “Straightforward” nghĩa là đơn giản, dễ hiểu, nên là từ trái nghĩa; ba từ còn lại đều gợi ý mức độ khó.'
    },
    {
      prompt: 'Choose the word that is a SYNONYM for “persevering” as used in the phrase “praising the process that children are engaged in: making an effort, using learning strategies, persevering and improving” (Paragraph 3):',
      options: ['Quitting', 'Doubting', 'Persisting', 'Cheating'],
      answer: 2,
      explanation: 'Đáp án C. “Persevering” nghĩa là tiếp tục cố gắng dù gặp khó khăn; “persisting” có nghĩa gần như vậy. “Quitting” là bỏ cuộc, còn “doubting” và “cheating” không phù hợp.'
    },
    {
      prompt: 'Choose the word that is a SYNONYM for “staggering” as used in the phrase “The results were nothing less than staggering” (Paragraph 4):',
      options: ['Disappointing', 'Ordinary', 'Astounding', 'Predictable'],
      answer: 2,
      explanation: 'Đáp án C. “Staggering” miêu tả kết quả đáng kinh ngạc; “astounding” là từ đồng nghĩa. Ngay sau đó bài cho biết các em đứng đầu kỳ thi khu vực, vượt cả học sinh có điều kiện thuận lợi hơn.'
    },
    {
      prompt: "The core distinction between 'performance-oriented' and 'mastery-oriented' students, as discussed in the text, is primarily about:",
      options: ['The difference in their innate intelligence and talent.', 'Their ability to handle difficult problems.', 'Their motivation for learning: gaining external validation (grades/praise) versus the desire for self-improvement and skill acquisition.', 'Whether they are prone to cheating or seeking to boost self-esteem.'],
      answer: 2,
      explanation: 'Đáp án C. Người performance-oriented học để được điểm cao và làm hài lòng người khác; người mastery-oriented muốn tiến bộ và làm chủ kỹ năng. Điểm khác biệt chính là động cơ học tập, không phải trí thông minh bẩm sinh.'
    }
  ]
}
