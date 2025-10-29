import 'dotenv/config';
import { db } from '@/lib/db';
import { employees } from '@/lib/schema';
import { eq } from 'drizzle-orm';

const seedData = [
  {
    firstName: 'Ava',
    lastName: 'Mitchell',
    title: 'Engineering Manager',
    department: 'Engineering',
    email: 'ava.mitchell@company.com',
    phone: '+1 (415) 555-0111',
    location: 'San Francisco, CA',
    startDate: '2022-03-14',
    bio: 'Leads the platform engineering team with a focus on reliability, scalability, and developer experience. Passionate about building systems that empower teams.',
    photoUrl: 'https://randomuser.me/api/portraits/women/68.jpg',
  },
  {
    firstName: 'Liam',
    lastName: 'Johnson',
    title: 'Senior Software Engineer',
    department: 'Engineering',
    email: 'liam.johnson@company.com',
    phone: '+1 (415) 555-0112',
    location: 'Remote',
    startDate: '2021-08-22',
    bio: 'Full-stack developer specializing in React and Node.js. Enjoys building delightful user experiences and robust APIs.',
    photoUrl: 'https://randomuser.me/api/portraits/men/11.jpg',
  },
  {
    firstName: 'Sophia',
    lastName: 'Nguyen',
    title: 'Product Manager',
    department: 'Product',
    email: 'sophia.nguyen@company.com',
    phone: '+1 (415) 555-0113',
    location: 'Seattle, WA',
    startDate: '2020-10-05',
    bio: 'Product manager with a love for data-informed decisions and user-centric design. Champions customer outcomes.',
    photoUrl: 'https://randomuser.me/api/portraits/women/12.jpg',
  },
  {
    firstName: 'Noah',
    lastName: 'Patel',
    title: 'Product Designer',
    department: 'Design',
    email: 'noah.patel@company.com',
    phone: '+1 (415) 555-0114',
    location: 'Austin, TX',
    startDate: '2023-01-09',
    bio: 'Designs delightful interfaces and cohesive design systems. Believes in the power of simplicity and emotional resonance.',
    photoUrl: 'https://randomuser.me/api/portraits/men/22.jpg',
  },
  {
    firstName: 'Mia',
    lastName: 'Garcia',
    title: 'Data Scientist',
    department: 'Data',
    email: 'mia.garcia@company.com',
    phone: '+1 (415) 555-0115',
    location: 'New York, NY',
    startDate: '2019-07-18',
    bio: 'Builds machine learning models for personalization and recommendation systems. Passionate about using data to solve real-world problems.',
    photoUrl: 'https://randomuser.me/api/portraits/women/5.jpg',
  },
  {
    firstName: 'Ethan',
    lastName: 'Kim',
    title: 'DevOps Engineer',
    department: 'Infrastructure',
    email: 'ethan.kim@company.com',
    phone: '+1 (415) 555-0116',
    location: 'Remote',
    startDate: '2022-11-01',
    bio: 'Automates everything. Expertise in Kubernetes, CI/CD, and cloud infrastructure. Keeps the systems running smoothly.',
    photoUrl: 'https://randomuser.me/api/portraits/men/33.jpg',
  },
  {
    firstName: 'Isabella',
    lastName: 'Rodriguez',
    title: 'QA Engineer',
    department: 'Quality',
    email: 'isabella.rodriguez@company.com',
    phone: '+1 (415) 555-0117',
    location: 'Miami, FL',
    startDate: '2021-04-12',
    bio: 'Ensures high-quality releases through comprehensive testing and automation. Detail-oriented and committed to excellence.',
    photoUrl: 'https://randomuser.me/api/portraits/women/44.jpg',
  },
  {
    firstName: 'James',
    lastName: 'Wang',
    title: 'Security Engineer',
    department: 'Security',
    email: 'james.wang@company.com',
    phone: '+1 (415) 555-0118',
    location: 'Boston, MA',
    startDate: '2020-12-20',
    bio: 'Keeps systems safe and secure. Specializes in application security, threat modeling, and incident response.',
    photoUrl: 'https://randomuser.me/api/portraits/men/46.jpg',
  },
  {
    firstName: 'Charlotte',
    lastName: 'Lee',
    title: 'HR Manager',
    department: 'People',
    email: 'charlotte.lee@company.com',
    phone: '+1 (415) 555-0119',
    location: 'Chicago, IL',
    startDate: '2018-02-26',
    bio: 'People-first HR leader focused on creating an inclusive and supportive workplace culture. Advocates for employee growth.',
    photoUrl: 'https://randomuser.me/api/portraits/women/49.jpg',
  },
  {
    firstName: 'Benjamin',
    lastName: 'Davis',
    title: 'Business Analyst',
    department: 'Operations',
    email: 'benjamin.davis@company.com',
    phone: '+1 (415) 555-0120',
    location: 'Remote',
    startDate: '2019-09-30',
    bio: 'Analyzes and optimizes business processes. Uses data to drive strategic decisions and improve operational efficiency.',
    photoUrl: 'https://randomuser.me/api/portraits/men/52.jpg',
  },
  {
    firstName: 'Amelia',
    lastName: 'Martinez',
    title: 'Customer Success Manager',
    department: 'Customer Success',
    email: 'amelia.martinez@company.com',
    phone: '+1 (415) 555-0121',
    location: 'Denver, CO',
    startDate: '2020-05-11',
    bio: 'Champions customer outcomes and ensures clients get maximum value from our products. Build lasting relationships.',
    photoUrl: 'https://randomuser.me/api/portraits/women/55.jpg',
  },
  {
    firstName: 'Lucas',
    lastName: 'Chen',
    title: 'Mobile Engineer',
    department: 'Engineering',
    email: 'lucas.chen@company.com',
    phone: '+1 (415) 555-0122',
    location: 'Remote',
    startDate: '2021-06-07',
    bio: 'Develops native iOS and Android applications. Passionate about creating seamless mobile experiences.',
    photoUrl: 'https://randomuser.me/api/portraits/men/56.jpg',
  },
  {
    firstName: 'Harper',
    lastName: 'Hernandez',
    title: 'Recruiter',
    department: 'People',
    email: 'harper.hernandez@company.com',
    phone: '+1 (415) 555-0123',
    location: 'Los Angeles, CA',
    startDate: '2022-02-15',
    bio: 'Finds great talent and helps build amazing teams. Passionate about connecting people with opportunities they love.',
    photoUrl: 'https://randomuser.me/api/portraits/women/57.jpg',
  },
  {
    firstName: 'Henry',
    lastName: 'Lopez',
    title: 'Finance Analyst',
    department: 'Finance',
    email: 'henry.lopez@company.com',
    phone: '+1 (415) 555-0124',
    location: 'Remote',
    startDate: '2018-08-13',
    bio: 'Forecasts and budgets for the company. Uses financial modeling to support strategic decision-making.',
    photoUrl: 'https://randomuser.me/api/portraits/men/58.jpg',
  },
  {
    firstName: 'Evelyn',
    lastName: 'Gonzalez',
    title: 'Office Manager',
    department: 'Operations',
    email: 'evelyn.gonzalez@company.com',
    phone: '+1 (415) 555-0125',
    location: 'San Diego, CA',
    startDate: '2017-04-03',
    bio: 'Keeps the office running smoothly. Manages facilities, events, and ensures everyone has what they need to succeed.',
    photoUrl: 'https://randomuser.me/api/portraits/women/60.jpg',
  },
  {
    firstName: 'Alexander',
    lastName: 'Rivera',
    title: 'Support Engineer',
    department: 'Support',
    email: 'alexander.rivera@company.com',
    phone: '+1 (415) 555-0126',
    location: 'Remote',
    startDate: '2023-05-22',
    bio: 'Solves customer technical issues with empathy and expertise. First line of defense for customer problems.',
    photoUrl: 'https://randomuser.me/api/portraits/men/61.jpg',
  },
  {
    firstName: 'Abigail',
    lastName: 'Phillips',
    title: 'Marketing Manager',
    department: 'Marketing',
    email: 'abigail.phillips@company.com',
    phone: '+1 (415) 555-0127',
    location: 'Atlanta, GA',
    startDate: '2020-03-02',
    bio: 'Drives growth through creative marketing campaigns and data-driven strategies. Storyteller at heart.',
    photoUrl: 'https://randomuser.me/api/portraits/women/62.jpg',
  },
  {
    firstName: 'William',
    lastName: 'Baker',
    title: 'Solutions Architect',
    department: 'Engineering',
    email: 'william.baker@company.com',
    phone: '+1 (415) 555-0128',
    location: 'Remote',
    startDate: '2019-11-19',
    bio: 'Designs scalable and resilient system architectures. Helps customers integrate our solutions into their infrastructure.',
    photoUrl: 'https://randomuser.me/api/portraits/men/63.jpg',
  },
  {
    firstName: 'Emily',
    lastName: 'Parker',
    title: 'Content Strategist',
    department: 'Marketing',
    email: 'emily.parker@company.com',
    phone: '+1 (415) 555-0129',
    location: 'Portland, OR',
    startDate: '2021-01-25',
    bio: 'Crafts compelling content that resonates with audiences. Focuses on storytelling and brand voice.',
    photoUrl: 'https://randomuser.me/api/portraits/women/64.jpg',
  },
  {
    firstName: 'Michael',
    lastName: 'Hill',
    title: 'IT Support Specialist',
    department: 'IT',
    email: 'michael.hill@company.com',
    phone: '+1 (415) 555-0130',
    location: 'Remote',
    startDate: '2016-09-06',
    bio: 'Keeps devices and systems happy. First responder for IT issues and hardware support.',
    photoUrl: 'https://randomuser.me/api/portraits/men/65.jpg',
  },
];

async function main() {
  console.log('🌱 Seeding database...');

  for (const employeeData of seedData) {
    const [existing] = await db
      .select()
      .from(employees)
      .where(eq(employees.email, employeeData.email));

    if (existing) {
      // Update existing employee for idempotency
      await db
        .update(employees)
        .set({
          firstName: employeeData.firstName,
          lastName: employeeData.lastName,
          title: employeeData.title,
          department: employeeData.department,
          phone: employeeData.phone,
          location: employeeData.location,
          startDate: employeeData.startDate as any,
          bio: employeeData.bio,
          photoUrl: employeeData.photoUrl,
          updatedAt: new Date(),
        })
        .where(eq(employees.email, employeeData.email));
      console.log(`✓ Updated ${employeeData.firstName} ${employeeData.lastName}`);
    } else {
      // Insert new employee
      await db.insert(employees).values({
        ...employeeData,
        startDate: employeeData.startDate as any,
      });
      console.log(`✓ Created ${employeeData.firstName} ${employeeData.lastName}`);
    }
  }

  console.log('✅ Seed complete! 20 employees added/updated.');
}

main()
  .catch((err) => {
    console.error('❌ Seed failed:', err);
    process.exit(1);
  })
  .finally(() => {
    process.exit(0);
  });
