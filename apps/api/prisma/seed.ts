import { PrismaClient, Role } from '@prisma/client';
import * as bcrypt from 'bcryptjs';
import { randomUUID } from 'crypto';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  const passwordHash = await bcrypt.hash('Admin123!', 12);

  const tenant = await prisma.tenant.upsert({
    where: { slug: 'donbosco-tunis' },
    update: {},
    create: {
      name: 'Don Bosco Tunis',
      slug: 'donbosco-tunis',
      domain: 'donbosco.tn',
    },
  });

  const school = await prisma.school.upsert({
    where: { id: '00000000-0000-0000-0000-000000000001' },
    update: {},
    create: {
      id: '00000000-0000-0000-0000-000000000001',
      tenantId: tenant.id,
      name: 'École Don Bosco Tunis',
      slug: 'don-bosco-tunis',
      address: 'Tunis, Tunisie',
      phone: '+216 71 000 000',
      email: 'contact@donbosco.tn',
    },
  });

  const admin = await prisma.user.upsert({
    where: { email: 'admin@donbosco.tn' },
    update: {},
    create: {
      email: 'admin@donbosco.tn',
      passwordHash,
      firstName: 'Admin',
      lastName: 'Système',
      role: 'SUPER_ADMIN',
      status: 'ACTIVE',
      schoolId: school.id,
    },
  });

  const teachers = [
    { email: 'ahmed.hamdi@donbosco.tn', firstName: 'Ahmed', lastName: 'Hamdi' },
    { email: 'leila.benali@donbosco.tn', firstName: 'Leila', lastName: 'Ben Ali' },
    { email: 'karim.jouini@donbosco.tn', firstName: 'Karim', lastName: 'Jouini' },
    { email: 'fatma.mansour@donbosco.tn', firstName: 'Fatma', lastName: 'Mansour' },
    { email: 'mohamed.ghariani@donbosco.tn', firstName: 'Mohamed', lastName: 'Ghariani' },
  ];

  for (const t of teachers) {
    await prisma.user.upsert({
      where: { email: t.email },
      update: {},
      create: {
        ...t,
        passwordHash,
        role: 'TEACHER',
        status: 'ACTIVE',
        schoolId: school.id,
      },
    });
  }

  const subjects = [
    { name: 'Mathématiques', nameAr: 'رياضيات', code: 'MATH', color: '#FF6384' },
    { name: 'Physique-Chimie', nameAr: 'فيزياء-كيمياء', code: 'PC', color: '#36A2EB' },
    { name: 'Français', nameAr: 'فرنسية', code: 'FR', color: '#FFCE56' },
    { name: 'Arabe', nameAr: 'عربية', code: 'AR', color: '#4BC0C0' },
    { name: 'Informatique', nameAr: 'إعلامية', code: 'INFO', color: '#9966FF' },
    { name: 'Histoire-Géo', nameAr: 'تاريخ-جغرافيا', code: 'HG', color: '#FF9F40' },
  ];

  for (const s of subjects) {
    await prisma.subject.upsert({
      where: { id: randomUUID() },
      update: {},
      create: { ...s, schoolId: school.id },
    });
  }

  const year = await prisma.academicYear.upsert({
    where: { id: '00000000-0000-0000-0000-000000000002' },
    update: {},
    create: {
      id: '00000000-0000-0000-0000-000000000002',
      schoolId: school.id,
      name: '2025-2026',
      startDate: new Date('2025-09-15'),
      endDate: new Date('2026-06-30'),
      isCurrent: true,
    },
  });

  const classes = [
    { name: '3ème A', level: '3ème' },
    { name: '4ème B', level: '4ème' },
    { name: 'Terminale Sciences', level: 'Terminale' },
  ];

  for (const c of classes) {
    await prisma.classroom.upsert({
      where: { id: randomUUID() },
      update: {},
      create: {
        ...c,
        schoolId: school.id,
        academicYearId: year.id,
      },
    });
  }

  for (let i = 1; i <= 10; i++) {
    const email = `eleve${i}@donbosco.tn`;
    await prisma.user.upsert({
      where: { email },
      update: {},
      create: {
        email,
        passwordHash,
        firstName: `Élève`,
        lastName: `Test${i}`,
        role: 'STUDENT',
        status: 'ACTIVE',
        schoolId: school.id,
      },
    });
  }

  for (let i = 1; i <= 3; i++) {
    const email = `parent${i}@donbosco.tn`;
    await prisma.user.upsert({
      where: { email },
      update: {},
      create: {
        email,
        passwordHash,
        firstName: `Parent`,
        lastName: `Famille${i}`,
        role: 'PARENT',
        status: 'ACTIVE',
        schoolId: school.id,
      },
    });
  }

  console.log('✅ Seed completed successfully');
  console.log('   Admin: admin@donbosco.tn / Admin123!');
  console.log('   Teacher: ahmed.hamdi@donbosco.tn / Admin123!');
  console.log('   Student: eleve1@donbosco.tn / Admin123!');
}

main()
  .catch((e) => {
    console.error('❌ Seed failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
