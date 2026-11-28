import { listeningPart2 } from './listeningPart2.js'
import { fullTranscripts } from './fullTranscripts.js'
import { b2HighAchievingTeenagers } from './listeningB2.js'
import { b2HowToImproveYourMemory } from './listeningB2Memory.js'

export const listeningFolder = {
  id: 'b1-part-1',
  title: 'Luyện tập cấp độ B1 (phần 1)',
  description: '6 bài nghe B1 · câu hỏi trắc nghiệm · transcript và giải thích tiếng Việt'
}

export const listeningFolders = [
  listeningFolder,
  {
    id: 'b1-part-2',
    title: 'Luyện tập cấp độ B1 (phần 2)',
    description: 'Bài nghe B1 · câu hỏi trắc nghiệm và Đúng/Sai · transcript và giải thích tiếng Việt'
  },
  {
    id: 'b2',
    title: 'Luyện tập cấp độ B2',
    description: 'Bài nghe B2 · câu hỏi trắc nghiệm · transcript, dẫn chứng và giải thích tiếng Việt'
  },
  {
    id: 'lms',
    title: 'LMS',
    description: 'Đề nghe LMS · bài tập trắc nghiệm tiếng Anh'
  }
]

const listeningExamsBase = [
  {
    id: 'b1-01', folderId: 'b1-part-1', number: 1, title: 'Two sports centres', description: 'Giới thiệu hai trung tâm thể thao', audio: '/audio/bai-1-gyms.mp3', duration: 364,
    transcript: [
      ['Gym A · Maya', 'Hi, come in. I’m Maya. Hello everybody. Welcome to the Grange Park Sports Centre. I’ll just show you around the centre and explain what we offer here, and then you can ask me questions. Well, as you can see, this is quite a small centre, but we offer a lot of different activities at different times of the day. If you’d just like to come through here, you can see the main rooms. These are nice and light and airy, and we have a very good air conditioning system, so they are warm in the winter and cool in the summer.'],
      ['Gym A · Classes', 'Here we have classes of yoga, tai chi, Pilates and Zumba at different levels. We also have different types of dance class: jazz dancing, Indian dancing and Latin dancing. Oh, and we’ve just started offering flamenco. All our teachers are fully qualified and experienced. We have beginners’ classes up to advanced. Some of our students have been coming since we opened ten years ago.'],
      ['Gym A · Facilities', 'So, if you could follow me through here. Oh, mind the steps here. We’ve got the sauna and massage rooms. We have very reasonable prices for massages. And over here we have the gym with exercise machines. It’s quite a small gym, but usually there’s plenty of room for people to move around without any problems. Okay, that’s about it. Over there we have the changing rooms with showers. You do need to bring your own towel if you want to shower, but you don’t need to bring a mat for the yoga and Pilates classes.'],
      ['Gym A · Membership', 'Oh, and I must mention the café. It’s just off the main entrance. That’s very popular with our clients. We have a great selection of teas, fresh juices, sandwiches and cakes. Right, the prices. You can join for three months, six months or a year, and that gives you the right to use the gym and go to two classes a week. If you want to go to more classes or use the sauna, there’s a small extra charge. For three months, the fee is eighty-six pounds.'],
      ['Gym B · Bill', 'Okay, let me show you the gym. My name’s Bill and I’m the main sports trainer here. But we have a team of four specialists who are always around to help you with exercise programmes and give advice about lifestyle and diet. We strongly recommend that you talk to one of us as soon as you sign up and set up your personalised training programme.'],
      ['Gym B · Main gym', 'So, through here we have the main gym. As you can see, it’s enormous and we have lots of brand-new machines. You can do everything here: running, cycling, rowing, weights, you name it. Although we have a lot of clients, it’s very unusual to have to wait for a machine. Over there is the area for weight training. If you want a closer look at the machines, you can come back later. Oh, by the way, you can only come in here with trainers on. No outdoor shoes, please.'],
      ['Gym B · Pool and classes', 'Okay, through here we have the swimming pool. It’s great, isn’t it? We’re very proud of it. You can use it most of the time without booking, but there are certain times of the day when we have swimming classes and water aerobics. There is always a lifeguard in attendance who will also offer informal swimming tips. Just over there you have the changing rooms and lockers, and on the right are the bathrooms and showers. We have our own shop here, where you can buy our own brand of sportswear, sports drinks and supplements.'],
      ['Gym B · Timetable', 'I can see you’re impressed. As I said, we’re very proud of our centre. However, I should warn you that we are slightly more expensive than other gyms in the area. But then we offer a much higher level of service and a very wide range of activities. Here’s a brochure with the timetables of the extra classes that we offer, such as boxing, taekwondo and capoeira, and quite a few others. Besides swimming activities, there are swimming classes, diving classes, water aerobics and water polo. Have a look at the brochure. Then you can speak to one of the secretaries in reception about the best combination of activities for you.']
    ],
    questions: [
      { prompt: 'Gym A has _______.', options: ['lots of activities at different times of day', 'lots of activities in the evenings', 'a few activities at different times'], answer: 0, explanation: 'Maya nói trung tâm có “a lot of different activities at different times of the day”. Vì vậy chọn A.' },
      { prompt: 'Gym A _______ ten years ago.', options: ['moved into a new building', 'opened', 'built a sauna'], answer: 1, explanation: 'Cụm “since we opened ten years ago” cho biết Gym A mở cửa cách đây mười năm.' },
      { prompt: 'In Gym A, you can have a massage _______.', options: ['free if you are a member', 'if you book in advance', 'at a reasonable price'], answer: 2, explanation: 'Maya nói “We have very reasonable prices for massages”, tức giá mát-xa hợp lý.' },
      { prompt: 'You can borrow _______ from the gym.', options: ['yoga mats', 'towels and yoga mats', 'towels'], answer: 0, explanation: 'Người nghe không cần mang thảm cho lớp yoga/Pilates, nhưng phải tự mang khăn nếu tắm. Do đó phòng tập cung cấp thảm, không cung cấp khăn.' },
      { prompt: 'Gym B can give you advice about _______.', options: ['training, lifestyle and diet', 'sports injuries and diet', 'how to become a professional athlete'], answer: 0, explanation: 'Bill nói đội ngũ hỗ trợ chương trình tập luyện và tư vấn “lifestyle and diet”.' },
      { prompt: 'In the main gym, you must _______.', options: ['use a towel', 'wear trainers', 'take a bottle of water'], answer: 1, explanation: 'Bill nhắc “you can only come in here with trainers on. No outdoor shoes”.' },
      { prompt: 'The lifeguard can also _______.', options: ['demonstrate the best way to swim', 'give you swimming lessons', 'give you some tips to improve your swimming'], answer: 2, explanation: 'Nhân viên cứu hộ “will also offer informal swimming tips”, tức đưa ra mẹo cải thiện kỹ năng bơi.' },
      { prompt: 'The timetable for the classes is _______.', options: ['in a brochure', 'available online', 'on the noticeboard'], answer: 0, explanation: 'Bill đưa một tờ brochure có thời khóa biểu: “Here’s a brochure with the timetables”.' }
    ]
  },
  {
    id: 'b1-02', folderId: 'b1-part-1', number: 2, title: 'Advice for exams', description: 'Giáo viên chia sẻ cách ôn thi hiệu quả', audio: '/audio/bai-2-study-advice.mp3', duration: 198,
    transcript: [
      ['Teacher · Introduction', 'Morning, quiet please. Today I’m going to give you some advice to help you prepare for the exams next week. So make some notes as I’m talking, please. Everybody ready?'],
      ['Teacher · Food and study space', 'While you’re studying, eat food that gives you energy. Don’t be tempted to eat sweets or drink cola. Sugar won’t help you study, but fruit and cereals will. Apples actually are especially good. Find a comfortable place with plenty of light when you study, but not too comfortable or you’ll fall asleep.'],
      ['Teacher · Staying focused', 'Try and keep a positive mind. It is easier to study when you are positive and relaxed. If you start feeling anxious, have a little break. Go out for a stroll around the block. Don’t try to learn everything. There isn’t time. Just choose the important things, the things that will get you the most points in an exam. If you aren’t sure about this, ask me.'],
      ['Teacher · Revision method', 'First learn the main ideas and don’t worry too much about the details. If you have time, you can come back later and read the details. Make notes of these key points and read them. Then cover them up and try to remember all the points. It might be boring, but repetition helps you to remember. Use past exam papers to study. They will help you understand what kind of questions come up. There are plenty of past exam papers in the library. You can photocopy them and take them home.'],
      ['Teacher · Breaks and health', 'Take regular breaks while you’re studying. A five-minute break every half hour is usually enough. Get some fresh air and stretch your arms and legs. Drink a glass of water too. It’s important to keep hydrated. And last but not least, good luck. I’m sure you’ll all do your best.']
    ],
    questions: [
      { prompt: 'The teacher wants the students to ...', options: ['forget about taking notes.', 'take notes after she has finished speaking.', 'take notes while she is speaking.'], answer: 2, explanation: 'Giáo viên nói “make some notes as I’m talking”, nghĩa là ghi chú ngay khi cô đang nói.' },
      { prompt: 'The teacher suggests eating ...', options: ['fruit and cereals.', 'only apples.', 'sugary snacks.'], answer: 0, explanation: 'Cô nói đường không giúp học tốt, còn “fruit and cereals will”. Táo chỉ là một ví dụ đặc biệt tốt.' },
      { prompt: 'The teacher suggests finding a study place with a lot of ...', options: ['books.', 'light.', 'space.'], answer: 1, explanation: 'Cô khuyên tìm chỗ học “with plenty of light”, tức nhiều ánh sáng.' },
      { prompt: 'If students feel stressed they should ...', options: ['drink some water.', 'go out for a walk.', 'go to bed.'], answer: 1, explanation: 'Khi lo lắng, cô khuyên nghỉ một chút và “go out for a stroll around the block”.' },
      { prompt: 'Students are advised to ...', options: ['make notes about every topic.', 'read through everything once.', 'select the important things to learn.'], answer: 2, explanation: 'Cô nhấn mạnh “Don’t try to learn everything” mà hãy chọn nội dung quan trọng.' },
      { prompt: 'The teacher understands that repeating things can be ...', options: ['difficult.', 'tiring.', 'uninteresting.'], answer: 2, explanation: 'Cô thừa nhận việc lặp lại “might be boring”, tương đương uninteresting.' },
      { prompt: 'Students can do past exam papers ...', options: ['at home if they take photocopies.', 'in the after-school study group.', 'in the library only.'], answer: 0, explanation: 'Thư viện có đề cũ; học sinh có thể “photocopy them and take them home”.' },
      { prompt: 'The teacher recommends a break of five minutes every ...', options: ['hour.', 'thirty minutes.', 'two hours.'], answer: 1, explanation: 'Cô nói “A five-minute break every half hour”, tức nghỉ 5 phút sau mỗi 30 phút.' },
      { prompt: 'It’s important to ...', options: ['eat regularly.', 'keep hydrated.', 'sleep when you feel tired.'], answer: 1, explanation: 'Cô nhắc uống một cốc nước và nói rõ “It’s important to keep hydrated”.' },
      { prompt: 'The teacher is sure that the students will ...', options: ['do their best.', 'fail their exams.', 'pass their exams.'], answer: 0, explanation: 'Lời kết là “I’m sure you’ll all do your best”. Cô tin học sinh sẽ cố gắng hết sức, không khẳng định chắc chắn đỗ.' }
    ]
  },
  {
    id: 'b1-03', folderId: 'b1-part-1', number: 3, title: 'Amazing facts', description: 'Những sự thật thú vị về cơ thể người', audio: '/audio/bai-3-amazing-facts.mp3', duration: 224,
    transcript: [
      ['Conversation · Bacteria', 'Hey, I’m reading this really interesting article about the human body. We didn’t learn much at all at school; they’re discovering loads more things all the time. Did you know that only about one tenth of the cells in your body are really you? The rest are bacteria. Of course you are you, but you also have millions or trillions of bacteria in you. They’re mostly really helpful. Someone did an experiment to see if animals can live without bacteria, and he found that a lot of them died or had to have a special diet. Animals need bacteria to digest food, so we’re better off with bacteria. Unless the bacteria are bad — but they’re nearly all good.'],
      ['Conversation · Cells and atoms', 'Do you know how many cells you have in your body? Seven octillion. That’s seven plus twenty-seven noughts. The really weird thing is that most of the atoms are empty space, just air or nothingness. If you took out the empty space, you could fit your body inside a tiny cube which measures one five-hundredth of a centimetre on either side. That’s a box measuring 0.002 of a centimetre on each side. You’d be much too small to see.'],
      ['Conversation · Mites', 'One last thing: did you know that you probably have mites in your eyelashes? They’re very small creatures, like insects, only not insects. They’re about a third of a millimetre long, so you can’t really see them. These particular mites live in eyelashes and eyebrows. Only about fifty per cent of people have them, and more older people, so you might not have any. Anyway, they’re completely harmless. They just eat dead skin.']
    ],
    questions: [
      { prompt: 'Only about one tenth of the cells in your body are ...', options: ['alive.', 'bacteria.', 'really you.'], answer: 2, explanation: 'Người nói nêu “only about one tenth of the cells in your body are really you”.' },
      { prompt: 'Bacteria are mostly ...', options: ['bad for humans.', 'neither good nor bad.', 'really helpful.'], answer: 2, explanation: 'Trong bài nghe có câu “They’re mostly really helpful”, nói về vi khuẩn.' },
      { prompt: 'Animals need bacteria to ...', options: ['digest food.', 'fight diseases.', 'provide energy.'], answer: 0, explanation: 'Câu “Animals need bacteria to digest food” cho biết vi khuẩn giúp tiêu hóa thức ăn.' },
      { prompt: 'You have _____ cells in your body.', options: ['7 million', '7 octillion', '7 trillion'], answer: 1, explanation: 'Người nói trả lời “Seven octillion”, tức số 7 với 27 chữ số 0 phía sau.' },
      { prompt: 'Most of the atoms are ...', options: ['empty space.', 'not used.', 'tiny cubes.'], answer: 0, explanation: 'Bài nghe nói thẳng “most of the atoms are empty space”.' },
      { prompt: 'You probably have mites in your ...', options: ['ears.', 'eyelashes.', 'hair.'], answer: 1, explanation: 'Người nói hỏi “you probably have mites in your eyelashes”, tức mạt có thể sống trên lông mi.' },
      { prompt: 'Mites are very small creatures that are about ...', options: ['0.03 millimetres long.', '3 millimetres long.', 'a third of a millimetre long.'], answer: 2, explanation: 'Độ dài được nêu là “about a third of a millimetre long”.' },
      { prompt: 'Mites eat ...', options: ['dead skin.', 'tiny insects.', 'your eyelashes.'], answer: 0, explanation: 'Câu cuối phần nói về mạt là “They just eat dead skin”.' }
    ]
  },
  {
    id: 'b1-04', folderId: 'b1-part-1', number: 4, title: 'Celebrations', description: 'Năm sự kiện và cách mọi người ăn mừng', audio: '/audio/bai-4-celebrations.mp3', duration: 258,
    transcript: [
      ['Event A · End-of-exams party', 'It was Nicky’s idea, but we all think it’s going to be brilliant. As soon as the last exams are finished, we’re going to decorate the main hall at school with paper streamers and Chinese lanterns. Steve had this idea of projecting photos of everyone onto a wall like a slideshow. We’ve got Joe’s brother, who’s a professional DJ, coming along. Then there are three different bands lined up to play. We’re on last. It’s going to be cool.'],
      ['Event B · Notting Hill Carnival', 'Every year there’s a carnival in August in London: the Notting Hill Carnival. This year my friends and I are going again. We went last year and had such a fantastic time. It’s all Afro-Caribbean, with people in amazing costumes and brilliant steel bands. We do dance a lot. It gets quite crowded, so you have to make sure you stick together. And you have to watch out for pickpockets when there are so many people in the same place.'],
      ['Event C · Golden wedding anniversary', 'We’re going to hire a boat for the day and take it up the river. It’s my grandparents’ golden wedding anniversary, so the whole family is getting together. We’ve got a huge picnic planned, with sandwiches, salads and an enormous cake. My dad has borrowed an ancient gramophone player and some old records. As we go up the river, we’re going to listen to music from the time my grandparents got married: the swinging sixties.'],
      ['Event D · Surprise birthday party', 'Two of my best friends have their birthdays in the same week, so some of us have decided to have a surprise party for both of them. Sandra has a big house and her parents say we can use it. It’s at the end of October, so we’re going to decorate the house with Halloween things. We’re going to make up an excuse to get the birthday girls to come round to the house: say we’re going to help Sandra move some stuff. Then we’ll turn the lights out and jump out at them. We just have to make sure nobody mentions anything on Facebook.'],
      ['Event E · Royal wedding', 'There’s a royal wedding in June. One of our princes is getting married, so it’s a public holiday. Lots of people are having parties in squares and parks, and the people in our street decided to have one too. We’ll put tables and chairs in the middle of the road and bring different dishes to share. There are quite a lot of different nationalities living on our street, so the food should be interesting. It’ll be good to get to know more of the neighbours too.']
    ],
    questions: [
      { prompt: 'Which event involves a professional DJ and three different bands?', options: ['Event B', 'Event C', 'Event A'], answer: 2, explanation: 'Event A nói đến anh trai của Joe là DJ chuyên nghiệp và “three different bands”.' },
      { prompt: 'Which of the following events is being held to celebrate a public holiday?', options: ['Event A', 'Event B', 'Event E'], answer: 2, explanation: 'Event E là tiệc mừng đám cưới hoàng gia; người nói nhấn mạnh “it’s a public holiday”.' },
      { prompt: 'What is the main concern mentioned about attending the Notting Hill Carnival (Event B)?', options: ['The music is too loud.', 'It’s difficult to find transport.', 'It gets too crowded, and there is a risk of pickpockets.'], answer: 2, explanation: 'Event B nói lễ hội đông người và phải cảnh giác với “pickpockets”, tức kẻ móc túi.' },
      { prompt: 'What is the reason for the celebration in Event C?', options: ['A school graduation.', 'A public holiday.', 'A golden wedding anniversary.'], answer: 2, explanation: 'Người nói nêu rõ “It’s my grandparents’ golden wedding anniversary”.' },
      { prompt: 'How will the guests get the birthday girls to the surprise party (Event D)?', options: ['They will send an invitation via Facebook.', 'They will tell them the house is decorated for Halloween.', 'They will ask them to help move some stuff.'], answer: 2, explanation: 'Nhóm bạn sẽ lấy cớ nhờ hai cô gái đến giúp Sandra chuyển vài thứ: “help Sandra move some stuff”.' }
    ]
  },
  {
    id: 'b1-05', folderId: 'b1-part-1', number: 5, title: 'Difficult situations', description: 'Ba cuộc hội thoại về những tình huống khó xử', audio: '/audio/bai-5-difficult-situations.mp3', duration: 244,
    transcript: [
      ['Conversation A · Exam', '“Mum, you know that economics exam I had last week?” “The one you didn’t revise for?” “I did revise for it. I was working on it all weekend. Anyway, I didn’t pass it.” “You failed it? Wasn’t that an important one?” “Yeah, I’m really sorry.” “What does that mean?” “Well, I’ll probably have to retake the whole course.” “Oh, Ryan. It’s a really expensive course. I’m not sure we can afford for you to take it again.”'],
      ['Conversation B · Bonzo', '“Hi, Megan. How are you?” “I’m not feeling too good. Something terrible happened this morning. I was playing with Bonzo in the garden with the ball. The ball went over the hedge into the road, and Bonzo jumped over the hedge after it. He got hit by a car.” “Oh, no! And is he ...?” “Yes. We took him to the vet immediately, but there was nothing she could do.” “Poor Bonzo. I know how much he meant to you.” “We’d had him since he was a tiny puppy. He was like one of the family.”'],
      ['Conversation C · Stolen phone', '“Hi, Dad. Do you remember you lent me your phone? I was standing just outside school texting Jack and somebody ran past and grabbed it.” “Did you see who it was?” “No. It was someone in a blue tracksuit, and there are loads of people who wear those. But there’s a CCTV camera on the entrance. It might have got a shot of the thief’s face.” “You reported it then?” “Not yet, but I will tomorrow.”']
    ],
    questions: [
      { prompt: 'What is the main problem the boy in Conversation A is dealing with?', options: ['He didn’t study at all for his exam and now feels guilty.', 'He failed an expensive Economics exam and might have to retake the whole course.', 'His mother is angry because he went out until four in the morning.'], answer: 1, explanation: 'Ryan nói mình trượt bài thi kinh tế và có thể phải học lại toàn bộ khóa; mẹ lo vì khóa học rất đắt.' },
      { prompt: 'What happened to Bonzo in Conversation B?', options: ['He got lost in the garden and couldn’t find his way back.', 'He was injured by a ball and had to be taken to the vet’s.', 'He was hit by a car after jumping over the hedge into the road.'], answer: 2, explanation: 'Bonzo nhảy qua hàng rào đuổi theo quả bóng ra đường và “got hit by a car”.' },
      { prompt: 'What is the mother’s main concern in Conversation A when she hears the news?', options: ['She is worried about the boy’s career future.', 'She is upset that the boy didn’t spend enough time relaxing.', 'She is concerned about the high cost of retaking the course.'], answer: 2, explanation: 'Mẹ nói khóa học rất đắt và không chắc gia đình có đủ tiền cho Ryan học lại.' },
      { prompt: 'What information does the boy in Conversation C give his father about the thief?', options: ['The thief was tall, wearing a blue tracksuit, and was recorded by CCTV.', 'He only saw that the thief was wearing a blue tracksuit and that there is a CCTV camera nearby.', 'He saw the thief’s face clearly but hasn’t reported it yet.'], answer: 1, explanation: 'Cậu chỉ thấy người đó mặc bộ đồ thể thao màu xanh. Camera ở lối vào có thể đã ghi lại mặt kẻ trộm, nhưng cậu chưa xem được.' },
      { prompt: 'Which conversation involves the loss of a pet?', options: ['Conversation A', 'Conversation B', 'Conversation C'], answer: 1, explanation: 'Conversation B kể Bonzo, chú chó nuôi từ nhỏ, bị xe đâm và bác sĩ thú y không thể cứu.' }
    ]
  },
  {
    id: 'b1-06', folderId: 'b1-part-1', number: 6, title: 'Favourite things', description: 'Năm người kể về món đồ hoặc thú cưng yêu thích', audio: '/audio/bai-6-favourite-things.mp3', duration: 262,
    transcript: [
      ['Section A · Tablet', 'My favourite thing has to be my new tablet. It’s really light and quite small, so I take it with me everywhere. I write messages to friends, and it’s big enough to do college work on. It takes good photos, and I play games and listen to music on it. I often download films and watch them in bed. My mum says I’m addicted. I even read things on it at breakfast time. I’m not allowed to at dinner time, though. I have to be polite and talk to people then.'],
      ['Section B · Cat', 'My favourite thing? Does my cat count as a thing? She’s a really beautiful little cat. I’ve had her since she was four months old. Some cats are really independent, but she’s not like that. She’s really affectionate and comes up to me as soon as I get home, purring away like mad. She makes a lot of noise for a tiny thing. She loves being stroked and curls up next to me on the sofa.'],
      ['Section C · Scooter', 'My new scooter is quite small but fun, and just what I needed for getting around the city. I used to have a long walk to the metro and another longish walk to get to college. Now I can just whizz there on my scooter, and there’s no problem parking. There’s always space for it. You have to be careful with cars and lorries, and the road gets slippery when it rains. But in general it’s perfect for me. Riding along makes me feel so free.'],
      ['Section D · Sewing machine', 'My sewing machine is my favourite thing. I’m studying fashion and love making and designing things. I often buy second-hand clothes. Everyone loves the vintage look at the moment, and then I adapt them to my size. It’s much easier using a machine than doing it by hand. I do alterations for my mum and sister too. If I don’t make it as a designer, I can set up my own alterations and customising business.'],
      ['Section E · Chef’s knives', 'My set of Japanese knives. They’re chef’s knives, and the best ones come from Japan. Cooking is my new hobby. I got into it when I started watching MasterChef on TV. Then I went to an evening class for beginners. I try and have dinner for four to eight friends every two or three weeks. I always do new dishes so they can try them and give me feedback. It’s quite an expensive hobby if you use good ingredients, but now my friends help towards the cost.']
    ],
    questions: [
      { prompt: 'The speaker in section A mentions that he cannot use his favorite item at one specific time. When is that?', options: ['When he is working on college assignments.', 'During dinner time with his family.', 'When he is watching films in bed.'], answer: 1, explanation: 'Người nói dùng máy tính bảng cả khi học và xem phim trên giường, nhưng “not allowed to at dinner time”.' },
      { prompt: 'Why is the speaker in section D modifying her clothes?', options: ['She needs to save money for her fashion course.', 'She buys second-hand clothes and adapts them to fit her size.', 'She wants to create a new fashion trend called “customising”.'], answer: 1, explanation: 'Cô mua quần áo cũ rồi “adapt them to my size”, tức sửa lại cho vừa người.' },
      { prompt: 'What is the main reason the boy in section C finds his scooter perfect for the city?', options: ['It is very fast, and he can fit a friend on the back.', 'It is small, and riding along makes him feel free.', 'It helps him travel quickly to college and there is always space for parking.'], answer: 2, explanation: 'Xe giúp cậu đi nhanh đến trường thay vì phải đi bộ nối chuyến metro; cậu còn nói luôn có chỗ đỗ xe.' },
      { prompt: 'What is the speaker in section E’s new hobby, and what inspired him to start it?', options: ['Collecting Japanese chef’s knives, inspired by travel to Japan.', 'Cooking, inspired by watching MasterChef on TV.', 'Organizing dinner parties for friends to practise his social skills.'], answer: 1, explanation: 'Anh nói “Cooking is my new hobby” và bắt đầu sau khi xem MasterChef trên TV.' },
      { prompt: 'What is the most distinguishing trait of the cat in section B?', options: ['She is large, independent, and makes little noise.', 'She is very affectionate and purrs loudly when the speaker comes home.', 'She is playful and often hides from the speaker.'], answer: 1, explanation: 'Chú mèo rất tình cảm, chạy đến khi chủ về và “purring away like mad”, đồng thời gây khá nhiều tiếng ồn.' }
    ]
  },
  ...listeningPart2,
  b2HighAchievingTeenagers,
  b2HowToImproveYourMemory
]

const lmsExam = {
  ...listeningExamsBase[0],
  id: 'lms-01', folderId: 'lms', number: 1,
  title: 'Two sports centres',
  description: 'Bài nghe về hai trung tâm thể thao · đề LMS 10 câu',
  audio: '/audio/bai-1-gyms.mp3',
  questions: [
    { prompt: 'Gym A has _______.', options: ['a few activities at different times', 'lots of activities in the evenings', 'has many training activities', 'lots of activities at different times of day'], answer: 3, explanation: 'Maya nói trung tâm có nhiều hoạt động vào những thời điểm khác nhau trong ngày (“a lot of different activities at different times of the day”).' },
    { prompt: 'Gym A _______ ten years ago.', options: ['opened', 'was innovated', 'moved into a new building', 'built a sauna'], answer: 0, explanation: 'Maya nói học viên đã tham gia từ khi trung tâm “opened ten years ago”. Không có thông tin trung tâm chuyển nhà hay xây phòng xông hơi vào thời điểm đó.' },
    { prompt: 'In gym A, you can have a massage _______.', options: ['free if you are a member', 'if you book in advance', 'at a reasonable price', 'without paying extra'], answer: 2, explanation: 'Maya cho biết giá dịch vụ mát-xa hợp lý (“very reasonable prices for massages”). Bài không nói mát-xa miễn phí hay cần đặt trước.' },
    { prompt: 'You can borrow _______ from the gym.', options: ['towels', 'towels and yoga mats', 'nothing', 'yoga mats'], answer: 3, explanation: 'Khách phải tự mang khăn tắm, nhưng không cần mang thảm cho lớp yoga/Pilates. Vì vậy thảm có sẵn để dùng ở trung tâm, còn khăn thì không.' },
    { prompt: 'The prices you pay allow you to _______.', options: ['use all facilities inside the centre and food', 'use the gym and join two classes a week', 'use the gym and the sauna', 'go to all classes provided by the centre'], answer: 1, explanation: 'Gói thành viên cho phép sử dụng phòng gym và tham gia hai lớp mỗi tuần. Muốn học thêm hoặc dùng sauna phải trả thêm phí.' },
    { prompt: 'Gym B can give you advice about _______.', options: ['training, lifestyle and diet', 'how to keep fit', 'how to become a professional athlete', 'sports injuries and diet'], answer: 0, explanation: 'Bill nói nhóm chuyên gia hỗ trợ chương trình tập luyện và tư vấn về lối sống, chế độ ăn (“exercise programmes ... lifestyle and diet”).' },
    { prompt: 'In the main gym, you must _______.', options: ['use a towel', 'wear trainers', 'wear protective clothes', 'take a bottle of water'], answer: 1, explanation: 'Bill yêu cầu chỉ vào khu gym chính khi mang giày tập (“you can only come in here with trainers on”).' },
    { prompt: 'The shop in centre B _______.', options: ['provides health advice to customers who buy products', 'sells sportswear and sports drinks of famous brands', 'sells products at a higher price than other gyms in the area', 'organizes a very wide range of activities for the centre members'], answer: 1, explanation: 'Bill nói cửa hàng bán đồ thể thao, nước uống thể thao và thực phẩm bổ sung mang nhãn hiệu riêng của trung tâm. Đáp án B là lựa chọn gần nhất về loại sản phẩm, nhưng cụm “of famous brands” trong câu hỏi không khớp audio: audio nói “our own brand”.' },
    { prompt: 'The lifeguard can also _______.', options: ['give you swimming lessons', 'give you some tips to improve your swimming', 'organize your swimming timetable', 'demonstrate the best way to swim'], answer: 1, explanation: 'Nhân viên cứu hộ còn đưa ra những mẹo bơi không chính thức (“offer informal swimming tips”), chứ không phải tổ chức thời khóa biểu hay dạy lớp bơi.' },
    { prompt: 'The timetable for the classes is _______.', options: ['in a brochure', 'on the noticeboard', 'available online', 'provided upon request'], answer: 0, explanation: 'Bill đưa cho khách một tờ giới thiệu có lịch các lớp (“Here’s a brochure with the timetables”).' }
  ]
}

export const listeningExams = [...listeningExamsBase, lmsExam].map(exam => ({
  ...exam,
  transcript: fullTranscripts[exam.id] || exam.transcript
}))
