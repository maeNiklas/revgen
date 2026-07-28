import { PrismaClient } from "../src/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import bcrypt from "bcryptjs";

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter });

async function main() {
  const passwordHash = await bcrypt.hash("password123", 10);

  const user = await prisma.user.upsert({
    where: { email: "demo@revgen.se" },
    update: {},
    create: {
      name: "Demo Testsson",
      email: "demo@revgen.se",
      passwordHash,
      role: "ADMIN",
    },
  });

  const acme = await prisma.company.create({
    data: {
      name: "Acme AB",
      domain: "acme.se",
      industry: "Tillverkning",
      phone: "08-123 456 78",
      website: "https://acme.se",
      address: "Kungsgatan 1, Stockholm",
      ownerId: user.id,
    },
  });

  const northwind = await prisma.company.create({
    data: {
      name: "Northwind Handel AB",
      domain: "northwind.se",
      industry: "Detaljhandel",
      phone: "031-987 65 43",
      website: "https://northwind.se",
      address: "Avenyn 12, Göteborg",
      ownerId: user.id,
    },
  });

  const anna = await prisma.contact.create({
    data: {
      firstName: "Anna",
      lastName: "Andersson",
      email: "anna@acme.se",
      phone: "070-111 22 33",
      title: "Inköpschef",
      companyId: acme.id,
      ownerId: user.id,
    },
  });

  const erik = await prisma.contact.create({
    data: {
      firstName: "Erik",
      lastName: "Eriksson",
      email: "erik@acme.se",
      phone: "070-222 33 44",
      title: "VD",
      companyId: acme.id,
      ownerId: user.id,
    },
  });

  const maria = await prisma.contact.create({
    data: {
      firstName: "Maria",
      lastName: "Nilsson",
      email: "maria@northwind.se",
      phone: "070-333 44 55",
      title: "Marknadschef",
      companyId: northwind.id,
      ownerId: user.id,
    },
  });

  await prisma.deal.create({
    data: {
      title: "Årslicens CRM-plattform",
      value: 250000,
      currency: "SEK",
      stage: "PROPOSAL",
      companyId: acme.id,
      ownerId: user.id,
      contacts: { create: [{ contactId: anna.id }, { contactId: erik.id }] },
    },
  });

  await prisma.deal.create({
    data: {
      title: "Implementationsprojekt",
      value: 400000,
      currency: "SEK",
      stage: "NEGOTIATION",
      companyId: acme.id,
      ownerId: user.id,
      contacts: { create: [{ contactId: erik.id }] },
    },
  });

  await prisma.deal.create({
    data: {
      title: "Pilotavtal Q3",
      value: 75000,
      currency: "SEK",
      stage: "LEAD",
      companyId: northwind.id,
      ownerId: user.id,
      contacts: { create: [{ contactId: maria.id }] },
    },
  });

  console.log("Seed klar. Logga in med demo@revgen.se / password123");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
