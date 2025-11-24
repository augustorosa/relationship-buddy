import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // Create demo user
  const passwordHash = await bcrypt.hash('demo123', 10);
  const user = await prisma.user.upsert({
    where: { email: 'demo@example.com' },
    update: {},
    create: {
      email: 'demo@example.com',
      passwordHash,
    },
  });

  console.log('✅ Created demo user:', user.email);

  // Create some tags
  const mentorTag = await prisma.tag.upsert({
    where: { userId_name: { userId: user.id, name: 'Mentor' } },
    update: {},
    create: {
      userId: user.id,
      name: 'Mentor',
      color: '#10B981',
    },
  });

  const investorTag = await prisma.tag.upsert({
    where: { userId_name: { userId: user.id, name: 'Investor' } },
    update: {},
    create: {
      userId: user.id,
      name: 'Investor',
      color: '#3B82F6',
    },
  });

  const colleagueTag = await prisma.tag.upsert({
    where: { userId_name: { userId: user.id, name: 'Colleague' } },
    update: {},
    create: {
      userId: user.id,
      name: 'Colleague',
      color: '#8B5CF6',
    },
  });

  console.log('✅ Created tags');

  // Create sample contacts
  const contacts = [
    {
      fullName: 'John Smith',
      primaryEmail: 'john.smith@example.com',
      phone: '+1-555-0101',
      company: 'Tech Corp',
      title: 'CEO',
      location: 'San Francisco, CA',
      linkedinUrl: 'https://linkedin.com/in/johnsmith',
      tags: [mentorTag.id],
    },
    {
      fullName: 'Sarah Johnson',
      primaryEmail: 'sarah.j@example.com',
      phone: '+1-555-0102',
      company: 'Venture Capital',
      title: 'Partner',
      location: 'New York, NY',
      tags: [investorTag.id],
    },
    {
      fullName: 'Mike Chen',
      primaryEmail: 'mike.chen@example.com',
      company: 'Startup Inc',
      title: 'CTO',
      location: 'Austin, TX',
      tags: [colleagueTag.id],
    },
    {
      fullName: 'Emily Davis',
      primaryEmail: 'emily.davis@example.com',
      phone: '+1-555-0104',
      company: 'Design Studio',
      title: 'Creative Director',
      tags: [colleagueTag.id],
    },
    {
      fullName: 'David Wilson',
      primaryEmail: 'david.wilson@example.com',
      company: 'Consulting Group',
      title: 'Senior Partner',
      location: 'Boston, MA',
      linkedinUrl: 'https://linkedin.com/in/davidwilson',
      tags: [mentorTag.id, investorTag.id],
    },
  ];

  for (const contactData of contacts) {
    const { tags, ...contactFields } = contactData;
    const contact = await prisma.contact.create({
      data: {
        ...contactFields,
        userId: user.id,
        contactTags: {
          create: tags.map((tagId) => ({
            tagId,
          })),
        },
      },
    });
    console.log(`✅ Created contact: ${contact.fullName}`);
  }

  console.log('🎉 Seeding completed!');
}

main()
  .catch((e) => {
    console.error('❌ Seeding failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

