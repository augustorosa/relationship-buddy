import { Injectable } from '@nestjs/common';
import { PrismaService } from '../common/prisma/prisma.service';
import { parse } from 'csv-parse/sync';

@Injectable()
export class SyncService {
  constructor(private prisma: PrismaService) {}

  async importContactsFromCSV(userId: string, csvContent: string) {
    const records = parse(csvContent, {
      columns: true,
      skip_empty_lines: true,
      trim: true,
    });

    const contacts = [];
    const errors = [];

    for (const record of records) {
      try {
        // Map common CSV column names to our schema
        const contactData: any = {
          userId,
          fullName: record.name || record['Full Name'] || record['Name'] || '',
          primaryEmail: record.email || record['Email'] || record['E-mail'] || null,
          phone: record.phone || record['Phone'] || record['Mobile'] || null,
          company: record.company || record['Company'] || record['Organization'] || null,
          title: record.title || record['Title'] || record['Job Title'] || null,
          location: record.location || record['Location'] || record['City'] || null,
          linkedinUrl: record.linkedin || record['LinkedIn'] || record['LinkedIn URL'] || null,
        };

        // Remove null/empty values
        Object.keys(contactData).forEach((key) => {
          if (contactData[key] === null || contactData[key] === '') {
            delete contactData[key];
          }
        });

        if (!contactData.fullName) {
          errors.push({ row: record, error: 'Missing full name' });
          continue;
        }

        const contact = await this.prisma.contact.create({
          data: contactData,
        });

        contacts.push(contact);
      } catch (error) {
        errors.push({ row: record, error: error.message });
      }
    }

    return {
      imported: contacts.length,
      errors: errors.length,
      contacts,
      errorDetails: errors,
    };
  }
}

