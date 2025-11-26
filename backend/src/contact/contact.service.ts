import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ContactMessage } from './contact.entity';
import { CreateContactDto } from './dto/contact.dto';

@Injectable()
export class ContactService {
  constructor(
    @InjectRepository(ContactMessage)
    private contactRepository: Repository<ContactMessage>,
  ) {}

  async findAll(): Promise<ContactMessage[]> {
    return this.contactRepository.find({ order: { createdAt: 'DESC' } });
  }

  async create(createContactDto: CreateContactDto): Promise<{ success: boolean }> {
    const message = this.contactRepository.create(createContactDto);
    await this.contactRepository.save(message);
    return { success: true };
  }

  async markAsRead(id: number): Promise<ContactMessage> {
    const message = await this.contactRepository.findOne({ where: { id } });
    if (message) {
      message.read = true;
      return this.contactRepository.save(message);
    }
    return null;
  }
}

