import { TagCheckerService } from '../services/TagCheckerService';

export class TagCheckerHandler 
{
  private service: TagCheckerService;

  constructor(service: TagCheckerService) {
    this.service = service;
  }

  handle(paragraph: string): string {
    return this.service.validate(paragraph);
  }
}