import { TagPatterns } from "../constants/models/TagPatterns";

export class TagCheckerService 
{
  public validate(input: string): string {
    const tags = input.match(TagPatterns.SINGLE_LETTER_TAG) || [];
    const pendingTags: string[] = [];
  
    for (const tag of tags) {
      if (tag.startsWith("</")) {
        if (pendingTags.length == 0){
          return `Expected # found ${tag}`;
        } 
  
        const lastOpen = pendingTags.pop()!;
        const expectedTag = this.getClosingTag(lastOpen);
  
        if (tag != expectedTag) {
          return `Expected ${expectedTag} found ${tag}`;
        }
      } 
      else {
        pendingTags.push(tag);
      }
    }
  
    if (pendingTags.length > 0) {
      return `Expected ${this.getClosingTag(pendingTags.pop()!)} found #`;
    }
  
    return "Correctly tagged paragraph";
  }

  private getClosingTag(lastOpenTag: string): string {
    return `</${lastOpenTag.slice(1)}`;
  }
}