// Sample posts for UI display only
// These posts will be displayed when there are no real posts from Firebase

// Helper to create timestamps (days ago)
const daysAgo = (days) => {
  const date = new Date();
  date.setDate(date.getDate() - days);
  return date;
};

export const samplePosts = [
  {
    id: 'sample-1',
    authorName: 'Sarah Johnson',
    authorHeadline: 'Software Engineering Intern at Google',
    authorPhoto: 'https://i.pravatar.cc/150?img=1',
    text: 'Just finished my first month as a Software Engineering Intern at Google! 🚀\n\nIt\'s been an incredible journey so far. I\'ve learned so much about scalable systems, code reviews, and collaborative development. Big thanks to my mentor for guiding me through every step!\n\n#internlife #google #softwareengineering #learning',
    imageUrl: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600',
    createdAt: daysAgo(1),
    likeCount: 156,
    commentCount: 23,
    shareCount: 8,
    comments: [
      {
        id: 1,
        userName: "John",
        text: "Great post!"
      }
    ],
  },
  {
    id: 'sample-2',
    authorName: 'Michael Chen',
    authorHeadline: 'Computer Science Student | Full Stack Developer',
    authorPhoto: 'https://i.pravatar.cc/150?img=3',
    text: '6 months ago I couldn\'t write a single line of code. Today, I just deployed my first full-stack web application! 🎉\n\nThe journey wasn\'t easy - countless hours of debugging, studying, and building projects. But it was totally worth it.\n\nTo anyone starting out: keep pushing forward. Your hard work will pay off!\n\n#codingjourney #webdevelopment #fullstack #nevergiveup',
    imageUrl: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=600',
    createdAt: daysAgo(2),
    likeCount: 234,
    commentCount: 45,
    shareCount: 12,
    comments: [],
  },
  {
    id: 'sample-3',
    authorName: 'Emily Rodriguez',
    authorHeadline: 'Dean\'s List | Computer Science Major at MIT',
    authorPhoto: 'https://i.pravatar.cc/150?img=5',
    text: 'Honored to make the Dean\'s List for the third consecutive semester! 🎓\n\nThis achievement represents countless late nights, early mornings, and a lot of coffee. But it also wouldn\'t have been possible without the amazing support from my professors and peers.\n\nSpecial shoutout to everyone who believed in me when I doubted myself. This is for all of us!\n\n#deanslist #mit #computerscience #academicachievement',
    createdAt: daysAgo(3),
    likeCount: 412,
    commentCount: 67,
    shareCount: 28,
    comments: [],
  },
  {
    id: 'sample-4',
    authorName: 'David Kim',
    authorHeadline: 'ML Enthusiast | Python Developer',
    authorPhoto: 'https://i.pravatar.cc/150?img=8',
    text: 'Just completed the "Deep Learning Specialization" by Andrew Ng on Coursera! 🎯\n\nOver the past 5 months, I\'ve learned about neural networks, convolutional networks, sequence models, and more. The hands-on projects really helped solidify my understanding.\n\nNext up: Building my own image classification model!\n\n#machinelearning #deeplearning #ai #coursera #python',
    imageUrl: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=600',
    createdAt: daysAgo(4),
    likeCount: 189,
    commentCount: 31,
    shareCount: 15,
    comments: [],
  },
  {
    id: 'sample-5',
    authorName: 'Jessica Patel',
    authorHeadline: 'Product Manager | Building Products People Love',
    authorPhoto: 'https://i.pravatar.cc/150?img=9',
    text: 'Excited to announce that our team just launched our new mobile app! 📱\n\nAfter 4 months of research, design sprints, and development, we finally shipped it to 50,000+ users. The feedback has been incredible so far!\n\nKey learnings from this launch:\n1. User feedback is invaluable\n2. Iterate quickly\n3. Celebrate small wins\n\nThank you to everyone who made this possible! 🙌\n\n#productlaunch #productmanagement #mobileapp #startup',
    imageUrl: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=600',
    createdAt: daysAgo(5),
    likeCount: 567,
    commentCount: 89,
    shareCount: 43,
    comments: [],
  },
  {
    id: 'sample-6',
    authorName: 'Alex Thompson',
    authorHeadline: 'Junior Developer | Open Source Contributor',
    authorPhoto: 'https://i.pravatar.cc/150?img=11',
    text: 'Proud to have my first PR merged into a major open source project! 🎉\n\nNever thought I\'d be contributing to projects used by millions of developers worldwide. This experience taught me that anyone can contribute, no matter where you are in your coding journey.\n\nTo new developers: Start small, read the documentation, and don\'t be afraid to ask questions!\n\n#opensource #github #programming #firstpr',
    createdAt: daysAgo(6),
    likeCount: 298,
    commentCount: 52,
    shareCount: 19,
    comments: [],
  },
];

export default samplePosts;
