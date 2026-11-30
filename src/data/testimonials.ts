export interface Testimonial {
  id: string;
  photo?: string;
  name: string;
  designation: string;
  organization?: string;
  feedback: string;
}

export function getInitials(name: string): string {
  return name
    .replace(/^(Dr\.|Prof\.|Adv\.|Advocate)\s+/i, "")
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

export const testimonials: Testimonial[] = [
  {
    id: "syed-basharat-ahmed-bukhari",
    name: "Syed Basharat Ahmed Bukhari",
    designation: "Former Cabinet Minister of Jammu and Kashmir",
    feedback:
      "It gives me immense happiness to appreciate the outstanding educational services of YES India Foundation. Over the years, the organization has built a strong reputation for promoting quality education, leadership, discipline, creativity, and social responsibility among students from diverse backgrounds. Their commitment towards educational upliftment in different regions of India is highly praiseworthy and socially impactful. The foundation's balanced focus on academics, character formation, mentorship, and extracurricular development reflects a progressive and visionary educational philosophy. I sincerely appreciate the dedication of the entire YES team and wish the organization continued growth, recognition, and success in its inspiring educational journey.",
  },
  {
    id: "gurlad-singh-kahlon",
    name: "Advocate Gurlad Singh Kahlon",
    designation: "President, Guru Nanak Social Mission, Delhi",
    feedback:
      "YES India Foundation is playing a truly transformative role in strengthening the educational landscape of our country, particularly in underserved, rural, and remote regions where quality education often remains inaccessible. Their dedicated and structured approach towards academic excellence, discipline, skill development, and value-based learning reflects a deep commitment to nation-building and social empowerment. What distinguishes YES India Foundation is not merely the expansion of educational opportunities, but the vision with which they are nurturing future generations - creating responsible, aware, and confident citizens who can contribute meaningfully to society and the nation. From both a legal and social perspective, institutions like YES India Foundation serve as powerful instruments of inclusive development. By promoting accessible and quality education, they are helping bridge social and economic disparities while strengthening the foundations of an equitable society.",
  },
  {
    id: "shafi-ahmed-wani",
    name: "Dr. Shafi Ahmed Wani",
    designation: "MLA - Jammu & Kashmir",
    feedback:
      "YES India Foundation has been rendering remarkable service in the field of education and social transformation across India. Their institutions are not merely centres of academic learning, but platforms that nurture discipline, leadership, moral values, and social responsibility among students. I deeply appreciate the organization's commitment to reaching educationally backward regions and creating meaningful opportunities for young learners from different communities. The visionary leadership and dedicated team behind this movement deserve sincere appreciation. I strongly believe that YES India Foundation will continue to contribute greatly towards building an enlightened, empowered, and value-oriented educational culture for future generations in India.",
  },
  {
    id: "peer-sayyid-bapu-jilani",
    name: "Peer Sayyid Bapu Ghulam Husain Shah Jilani",
    designation: "The Founder of Jamia Siddiqia and Tahreek e-Siddiqi, Rajasthan",
    feedback:
      "YES India Foundation has emerged as an admirable educational movement dedicated to academic excellence and moral development. Their approach towards integrating modern education with ethical and cultural values is highly appreciable and relevant in today's rapidly changing world. Through various educational initiatives and student-centered programs, the foundation has inspired young minds to dream bigger and contribute positively to society. I congratulate the leadership, educators, and administrators who are tirelessly working for this noble mission. Their sincere efforts in nurturing responsible, skilled, disciplined, and value-oriented students will undoubtedly leave a lasting impact on the educational future of our nation.",
  },
  {
    id: "seyd-musarath-hussain-shah",
    photo: "/feedback/prof_seyd-1.jpg",
    name: "Prof. Seyd Musarath Hussain Shah",
    designation: "Principal, Govt. Degree College Mandi, Jammu & Kashmir",
    feedback:
      "Our locality, Jammu and Kashmir is a challenging hilly region, where reaching to remote communities is difficult. Economically and educationally, these areas remain underdeveloped. So, here comes the importance of organizations which can satisfy the needs of people. YES India Foundation is one of such organizations which proved very successful in our region. I have seen for the last 15 years, they have made successful interventions in the system here as I have been invited in many programs as guest in the title, the principal and professor of Degree College Poonch. So, their main focus is to remain on the dimension of creating scientific temperament among younger generation and contribute towards the promotion of different culture and civilizations here. My opinion about this organization is that it has done a wonderful job in this challenging area.",
  },
  {
    id: "saifudheen-bhat",
    name: "Adv. Saifudheen Bhat",
    designation: "MLA, Jammu & Kashmir",
    feedback:
      "I am greatly impressed by the educational and social contributions of YES India Foundation. The organization has successfully combined academic excellence with ethical and cultural values, helping students grow into confident, responsible, and socially committed individuals. Their sincere efforts among underprivileged and educationally backward communities reflect a strong vision for nation-building through education. The foundation's initiatives in mentorship, leadership development, talent nurturing, and student empowerment are highly commendable. I wholeheartedly appreciate the committed educators and administrators behind this movement and wish them continued success in shaping generations with knowledge, character, creativity, and purpose.",
  },
  {
    id: "althaf-husain-shah",
    photo: "/feedback/shah.jpg",
    name: "Althaf Husain Shah",
    designation: "Retired Senior Superintendent of Police, Jammu & Kashmir",
    feedback:
      "These are my words, inspired by the remarkable vision and impact of YES India Foundation. It is a prestigious foundation, led by Shoukat Sab and his dedicated team. The success of the Foundation is a direct reflection of his sincerity, discipline and hard work. He remained deeply focused on his goals without bothering the society's, people's and parents' support. Despite facing numerous struggles, he triumphed, transforming a middle school into a higher secondary school and expanding from one institution to many. He is a great personality as he prioritizes the education of the underprivileged, orphans and the support of widows.",
  },
  {
    id: "shameem-ahmed-bandy",
    photo: "/feedback/dr-shameem1.jpg",
    name: "Dr. Shameem Ahmed Bandy",
    designation: "Professor, Government Degree College, Jammu & Kashmir",
    feedback:
      'YES India Foundation was established in 2007 under the leadership of its Managing Director, Mr. Shoukat Bukhari. He journeyed from Kerala, known as "God\'s Own Country," to the hills of Jammu and Kashmir, recognizing the challenges and backwardness faced by the region. Driven by a desire to make a meaningful impact, he aimed to help this community so they can compete with the people of cities like Delhi and Madras. He realized that education was the key that could truly cause to happen this transformative change. So, he visited the far-flung and backward areas of Jammu and Kashmir and addressed the people to discuss possible solutions. He reminded them of Darwin\'s theory—survival of the fittest and the struggle for existence. And he opened number of schools and other educational institutions.',
  },
  {
    id: "shah-muhammed-tantray",
    photo: "/feedback/exmla.jpg",
    name: "Shah Muhammed Tantray",
    designation: "Former MLA, Poonch, Jammu & Kashmir",
    feedback:
      "YES India Foundation was established in 2007 and I have had the privilege of staying connected with the Foundation from its very beginning. The objective of the Foundation is to provide quality education in both rural and urban areas, empower poor communities and instill moral values through education and charitable initiatives. No one can deny the tremendous contribution of YES India Foundation in the field of education in Jammu & Kashmir as well as eight other states of India under the visionary leadership of Shoukat Bukhari Sab and his dedicated team. His visionary educational plan has empowered students to compete with their peers across India. A heartfelt thanks to Shoukat Sab and his dedicated team for their invaluable contribution.",
  },
  {
    id: "mehboob-khan-sindhi",
    photo: "/feedback/mehboob_khan.jpg",
    name: "Mehboob Khan Sindhi",
    designation: "District President, Rajiv Gandhi Panchayati Raj Organization, Balotra - Rajasthan",
    feedback:
      "The educational services carried out by YES India Foundation are truly inspiring and transformative. Their consistent efforts to provide quality and value-based education in various parts of India have positively influenced thousands of students and families. The organization's emphasis on holistic development has made its institutions centres of learning, discipline, creativity, and social awareness. I especially admire the spirit of dedication and service shown by the leadership, teachers, and volunteers associated with this noble movement. May YES India Foundation continue its inspiring journey of educational empowerment, social upliftment, and nation-building for many more years to come.",
  },
  {
    id: "shaik-mahboob-saheb-latheefi",
    name: "Shaik Mahboob Saheb Latheefi",
    designation: "President, Noor Kamaliya Educational Society, Anantapur, Andhra Pradesh",
    feedback:
      "This foundation is not merely an organization that runs educational institutions; it has dedicated itself to a much larger mission: character building, moral development, and nurturing the emotional well-being of students. It is heartening to see this foundation led by Dr. Shaukat Nayeemi Al-Bukhari, a renowned and respected figure. He is working tirelessly to establish an excellent educational system. Expanding Impact, YES India Foundation has already established and is managing more than 50 schools across India. Their reach is truly impressive, spanning multiple states. Beyond Academics, their commitment goes beyond just grades and marks. They aim to mold students into responsible citizens, compassionate human beings and productive members of society. This holistic approach is a testament to the hard work and dedication of the foundation's staff, teachers, and volunteers who work with immense effort and sincerity. I pray that Allah grants this foundation even greater success and progress.",
  },
  {
    id: "shoukath-hussain-naqshbandi",
    name: "Adv. Shoukath Hussain Naqshbandi",
    designation: "Exe. Additional Advocate General, High Court, Srinagar, Jammu & Kashmir",
    feedback:
      "YES India Foundation is emerging as a powerful force in the field of education and social upliftment. Their commitment to providing quality education in remote and underserved areas is truly commendable. The structured planning, disciplined execution, and focus on character building reflect a long-term vision for nation-building. As a legal professional, I appreciate their transparency, organizational system, and dedication towards creating responsible citizens. I strongly believe YES India Foundation will continue to play a vital role in shaping a better and educated society.",
  },
  {
    id: "s-khaja-atahar-parvez",
    name: "S Khaja Atahar Parvez",
    designation: "Vice President, Noor Kamaliya Educational Society, Anantapur, Andhra Pradesh",
    feedback:
      "Alhamdulillah, since 2018, we have been associated with the YES India Foundation. Our relationship with the foundation is beyond what can be explained in just a few minutes. Their services are invaluable and they work exceptionally hard from the ground up to perfection. I would like to share a classic example of their success story here. We had a student who joined us in the 8th grade. He was a Hafiz-e-Quran, but he didn't even know the basics of the alphabet or mathematics. Now, Alhamdulillah, he has secured 960 marks in his +2 (12th grade) education. Imagine how YES has shaped that boy's future! The team of YES India Foundation, led by Janab Shaukat Naeemi Al-Bukhari, is extraordinary. Whenever we encounter a serious problem in Yaseen College of Integrated Studies here, Shaukat Sahab never loses his temper. He listens carefully, analyzes the situation and provides us with solutions. The same goes for his team—they are a beautiful, committed group that works 24/7. I wish them all the best for their future projects and success in both worlds.",
  },
];
