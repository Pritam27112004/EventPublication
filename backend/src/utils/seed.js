require('dotenv').config({ path: __dirname + '/../../.env' });
const mongoose = require('mongoose');
const Admin = require('../models/Admin');
const Event = require('../models/Event');
const Registration = require('../models/Registration');
const connectDB = require('../config/db');

const seedData = async () => {
  try {
    console.log('[Seed] Connecting to MongoDB...');
    await connectDB();

    console.log('[Seed] Clearing existing collections...');
    await Promise.all([
      Admin.deleteMany({}),
      Event.deleteMany({}),
      Registration.deleteMany({}),
    ]);

    // 1. Create Default Admin
    console.log('[Seed] Creating IEEE CS Administrator account...');
    const admin = await Admin.create({
      name: 'IEEE CS Chapter Administrator',
      email: 'admin@ieeecs.org',
      password: 'Admin@123456',
      role: 'ADMIN',
    });
    console.log(`[Seed] Admin created: ${admin.email} (Password: Admin@123456)`);

    // 2. Create Sample IEEE CS Events
    console.log('[Seed] Seeding sample IEEE CS Events...');
    const futureDate1 = new Date();
    futureDate1.setDate(futureDate1.getDate() + 14);

    const futureDate2 = new Date();
    futureDate2.setDate(futureDate2.getDate() + 25);

    const futureDate3 = new Date();
    futureDate3.setDate(futureDate3.getDate() + 40);

    const futureDate4 = new Date();
    futureDate4.setDate(futureDate4.getDate() + 5);

    const pastDate1 = new Date();
    pastDate1.setDate(pastDate1.getDate() - 15);

    const pastDate2 = new Date();
    pastDate2.setDate(pastDate2.getDate() - 30);

    const sampleEvents = [
      {
        title: 'AI & The Future of Computing: From Deep Learning to Generative AGI',
        slug: 'ai-future-of-computing-generative-agi',
        description:
          'Join us for an intensive deep dive into modern artificial intelligence architectures, large multimodal models, self-supervised learning, and the path toward next-generation intelligent systems. This session features live demonstrations, architectural teardowns, and an interactive Q&A session with leading industry researchers.',
        eventType: 'Technical Session',
        date: futureDate1,
        startTime: '10:00 AM',
        endTime: '01:30 PM',
        venue: 'Auditorium Hall B & Live Stream',
        mode: 'Hybrid',
        speakerName: 'Dr. Aris Thorne',
        speakerDesignation: 'Principal AI Scientist, DeepTech Labs & IEEE Senior Member',
        registrationDeadline: new Date(futureDate1.getTime() - 24 * 60 * 60 * 1000),
        maxParticipants: 200,
        bannerImage:
          'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=1200&q=80',
        status: 'REGISTRATION_OPEN',
        tags: ['Artificial Intelligence', 'Machine Learning', 'Deep Learning', 'IEEE CS'],
        prerequisites: 'Basic knowledge of Python and introductory linear algebra.',
        contactEmail: 'events@ieeecs.org',
      },
      {
        title: 'IEEE National Hackathon 2026: Code for NextGen Humanity',
        slug: 'ieee-national-hackathon-2026',
        description:
          'A flagship 36-hour non-stop hackathon challenging student developers, designers, and innovators to build cutting-edge solutions addressing Sustainability, Healthcare, Autonomous Systems, and Cybersecurity. Prizes worth $10,000+, mentorship from industry leaders, and networking with top tech companies.',
        eventType: 'Hackathon',
        date: futureDate2,
        startTime: '09:00 AM',
        endTime: '09:00 PM',
        venue: 'CS Department Innovation Center',
        mode: 'Offline',
        speakerName: 'Sarah Jenkins & Mentorship Board',
        speakerDesignation: 'VP of Engineering, CloudCore & IEEE Fellow',
        registrationDeadline: new Date(futureDate2.getTime() - 48 * 60 * 60 * 1000),
        maxParticipants: 300,
        bannerImage:
          'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1200&q=80',
        status: 'REGISTRATION_OPEN',
        tags: ['Hackathon', 'Innovation', 'Web Dev', 'Mobile', 'Prizes'],
        prerequisites: 'Laptop, development environment, and enthusiastic mindset!',
        contactEmail: 'hackathon@ieeecs.org',
      },
      {
        title: 'Quantum Computing Fundamentals & Qiskit Algorithms Masterclass',
        slug: 'quantum-computing-fundamentals-qiskit',
        description:
          'Step into the realm of quantum mechanics applied to computing. Learn qubits, superposition, quantum entanglement, and implement Shor and Grover algorithms hands-on using IBM Qiskit framework on real quantum hardware cloud simulators.',
        eventType: 'Workshop',
        date: futureDate3,
        startTime: '02:00 PM',
        endTime: '06:00 PM',
        venue: 'Virtual Classroom via Zoom & Google Meet',
        mode: 'Online',
        speakerName: 'Prof. David K. Henderson',
        speakerDesignation: 'Chair of Quantum Information Systems & IEEE CS Distinguished Visitor',
        registrationDeadline: new Date(futureDate3.getTime() - 12 * 60 * 60 * 1000),
        maxParticipants: 150,
        bannerImage:
          'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&w=1200&q=80',
        status: 'REGISTRATION_OPEN',
        tags: ['Quantum Computing', 'Qiskit', 'Physics', 'Algorithms'],
        prerequisites: 'Basic Python programming and matrix mathematics.',
        contactEmail: 'quantum@ieeecs.org',
      },
      {
        title: 'Cybersecurity Defense & Offensive Security Live Demonstration',
        slug: 'cybersecurity-defense-offensive-security',
        description:
          'An authoritative workshop exploring modern threat vectors, zero-day mitigation, network penetration testing, and secure software development lifecycle (SSDLC). Experience live ethical hacking demonstrations and defense strategies.',
        eventType: 'Workshop',
        date: futureDate4,
        startTime: '11:00 AM',
        endTime: '04:00 PM',
        venue: 'Cyber Security Lab (Room 402)',
        mode: 'Offline',
        speakerName: 'Elena Rostova',
        speakerDesignation: 'Chief Information Security Officer (CISO) & IEEE Security Specialist',
        registrationDeadline: new Date(futureDate4.getTime() - 24 * 60 * 60 * 1000),
        maxParticipants: 120,
        bannerImage:
          'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1200&q=80',
        status: 'REGISTRATION_OPEN',
        tags: ['Cybersecurity', 'InfoSec', 'Ethical Hacking', 'Network Security'],
        prerequisites: 'Familiarity with networking concepts (TCP/IP) and Linux command line.',
        contactEmail: 'security@ieeecs.org',
      },
      {
        title: 'Cloud-Native Distributed Systems with Kubernetes & Microservices',
        slug: 'cloud-native-kubernetes-microservices',
        description:
          'Comprehensive technical webinar exploring container orchestration, service mesh with Istio, observability with Prometheus & Grafana, and resilient distributed microservice architectures in production.',
        eventType: 'Webinar',
        date: futureDate1,
        startTime: '05:00 PM',
        endTime: '07:30 PM',
        venue: 'IEEE WebEx Live Stream',
        mode: 'Online',
        speakerName: 'Marcus Vance',
        speakerDesignation: 'Staff Infrastructure Architect, Global Scale Systems',
        registrationDeadline: new Date(futureDate1.getTime() - 6 * 60 * 60 * 1000),
        maxParticipants: 250,
        bannerImage:
          'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80',
        status: 'REGISTRATION_OPEN',
        tags: ['Cloud', 'Kubernetes', 'DevOps', 'Microservices'],
        prerequisites: 'Understanding of Docker and web architecture.',
        contactEmail: 'cloud@ieeecs.org',
      },
      {
        title: 'IEEE Computer Society Annual Technology Summit & Paper Presentations',
        slug: 'ieee-cs-annual-technology-summit-2026',
        description:
          'The premier annual academic and industrial gathering showcasing peer-reviewed research papers, keynote speeches by distinguished IEEE fellows, industry panel discussions, and career exhibition booths.',
        eventType: 'Conference',
        date: futureDate2,
        startTime: '08:30 AM',
        endTime: '05:30 PM',
        venue: 'Grand Convention Center',
        mode: 'Hybrid',
        speakerName: 'Distinguished IEEE Keynote Panel',
        speakerDesignation: 'IEEE CS Board of Governors & Industry Leaders',
        registrationDeadline: new Date(futureDate2.getTime() - 72 * 60 * 60 * 1000),
        maxParticipants: 500,
        bannerImage:
          'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1200&q=80',
        status: 'PUBLISHED',
        tags: ['Conference', 'Research', 'Keynote', 'Publications'],
        prerequisites: 'Open to all students, researchers, and industry professionals.',
        contactEmail: 'summit@ieeecs.org',
      },
      {
        title: 'Edge AI & Embedded Machine Learning on Microcontrollers',
        slug: 'edge-ai-embedded-ml-microcontrollers',
        description:
          'Hands-on session on model compression, quantization, and deploying TinyML models onto ARM Cortex and ESP32 microcontrollers for real-time sensor processing.',
        eventType: 'Workshop',
        date: pastDate1,
        startTime: '10:00 AM',
        endTime: '02:00 PM',
        venue: 'Embedded Systems Laboratory',
        mode: 'Offline',
        speakerName: 'Dr. Priya Sharma',
        speakerDesignation: 'Embedded AI Researcher & IEEE Associate',
        registrationDeadline: new Date(pastDate1.getTime() - 24 * 60 * 60 * 1000),
        maxParticipants: 80,
        bannerImage:
          'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80',
        status: 'COMPLETED',
        tags: ['Edge AI', 'TinyML', 'IoT', 'Embedded'],
        prerequisites: 'C++ programming basics.',
        contactEmail: 'events@ieeecs.org',
      },
    ];

    const createdEvents = await Event.insertMany(sampleEvents);
    console.log(`[Seed] Created ${createdEvents.length} events successfully.`);

    // 3. Seed Realistic Registrations for Event 1 & Event 2
    console.log('[Seed] Seeding sample participant registrations...');
    const event1 = createdEvents[0];
    const event2 = createdEvents[1];

    const sampleParticipants = [
      {
        fullName: 'Pritam Ghosh',
        email: 'pritam.ghosh@student.edu',
        phone: '+91 98765 43210',
        college: 'National Institute of Technology',
        department: 'Computer Science and Engineering',
        year: '3rd Year',
        ieeeMember: true,
        ieeeMembershipId: '98472891',
      },
      {
        fullName: 'Ananya Sharma',
        email: 'ananya.s@techuniv.ac.in',
        phone: '+91 98123 45678',
        college: 'Institute of Engineering & Technology',
        department: 'Information Technology',
        year: '4th Year',
        ieeeMember: true,
        ieeeMembershipId: '98473105',
      },
      {
        fullName: 'Rahul Verma',
        email: 'rahul.verma@enggcollege.edu',
        phone: '+91 97234 56789',
        college: 'Delhi Technological University',
        department: 'Electronics & Communication',
        year: '2nd Year',
        ieeeMember: false,
        ieeeMembershipId: '',
      },
      {
        fullName: 'Deepika Iyer',
        email: 'deepika.iyer@univ.edu',
        phone: '+91 96345 67890',
        college: 'BITS Pilani',
        department: 'Computer Science',
        year: '3rd Year',
        ieeeMember: true,
        ieeeMembershipId: '99012344',
      },
      {
        fullName: 'Siddharth Nair',
        email: 'siddharth.n@research.org',
        phone: '+91 95456 78901',
        college: 'IIT Madras',
        department: 'Data Science & AI',
        year: 'Postgraduate (M.Tech/MCA/MS)',
        ieeeMember: true,
        ieeeMembershipId: '97881200',
      },
      {
        fullName: 'Rohan Mehta',
        email: 'rohan.m@polytechnic.edu',
        phone: '+91 94567 89012',
        college: 'Vellore Institute of Technology',
        department: 'Software Engineering',
        year: '1st Year',
        ieeeMember: false,
        ieeeMembershipId: '',
      },
      {
        fullName: 'Sneha Kulkarni',
        email: 'sneha.k@engineering.ac.in',
        phone: '+91 93678 90123',
        college: 'College of Engineering Pune',
        department: 'Computer Technology',
        year: '4th Year',
        ieeeMember: true,
        ieeeMembershipId: '96541298',
      },
      {
        fullName: 'Karthik Raja',
        email: 'karthik.raja@annauniv.edu',
        phone: '+91 92789 01234',
        college: 'Anna University',
        department: 'Computer Science and Engineering',
        year: '3rd Year',
        ieeeMember: false,
        ieeeMembershipId: '',
      },
    ];

    const year = new Date().getFullYear();
    let regCounter = 1;

    for (let i = 0; i < sampleParticipants.length; i++) {
      const p = sampleParticipants[i];
      const targetEvent = i < 5 ? event1 : event2;
      const regId = `IEEECS-${year}-${String(regCounter).padStart(5, '0')}`;
      regCounter++;

      const dateOffset = new Date();
      dateOffset.setHours(dateOffset.getHours() - (i * 4 + 1));

      await Registration.create({
        eventId: targetEvent._id,
        registrationId: regId,
        fullName: p.fullName,
        email: p.email,
        phone: p.phone,
        college: p.college,
        department: p.department,
        year: p.year,
        ieeeMember: p.ieeeMember,
        ieeeMembershipId: p.ieeeMembershipId,
        registeredAt: dateOffset,
      });
    }

    // Update counts on events
    const count1 = await Registration.countDocuments({ eventId: event1._id });
    event1.registrationCount = count1;
    await event1.save();

    const count2 = await Registration.countDocuments({ eventId: event2._id });
    event2.registrationCount = count2;
    await event2.save();

    console.log(`[Seed] Seeded ${sampleParticipants.length} sample registrations across events.`);
    console.log('[Seed] Database initialization completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('[Seed Error]:', error);
    process.exit(1);
  }
};

seedData();

