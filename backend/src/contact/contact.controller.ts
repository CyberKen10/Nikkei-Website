import { Controller, Get, Post, Body, Param, Patch, ParseIntPipe } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { ContactService } from './contact.service';
import { ContactMessage } from './contact.entity';
import { CreateContactDto } from './dto/contact.dto';

@ApiTags('contact')
@Controller('contact')
export class ContactController {
  constructor(private readonly contactService: ContactService) {}

  @Get()
  @ApiOperation({ summary: 'Get all contact messages' })
  findAll(): Promise<ContactMessage[]> {
    return this.contactService.findAll();
  }

  @Post()
  @ApiOperation({ summary: 'Send a contact message' })
  create(@Body() createContactDto: CreateContactDto): Promise<{ success: boolean }> {
    return this.contactService.create(createContactDto);
  }

  @Patch(':id/read')
  @ApiOperation({ summary: 'Mark a message as read' })
  markAsRead(@Param('id', ParseIntPipe) id: number): Promise<ContactMessage> {
    return this.contactService.markAsRead(id);
  }
}

