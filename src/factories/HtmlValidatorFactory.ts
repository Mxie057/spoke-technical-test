import { TagCheckerService } from '../services/TagCheckerService';
import { TagCheckerHandler } from '../handlers/TagCheckerHandler';

export class HtmlValidatorFactory 
{
  static createHandler(action: string) {
    if (action == "tagChecker") {
      const service = new TagCheckerService();
      return new TagCheckerHandler(service);
    }
    // An Example of another potential implementation for the Html Validator Factory
    //
    // if (action == "attributeChecker") {
    //   const service = new AttributeCheckerService();
    //   return new AttributeCheckerHandler(service);
    // }
    else {
      throw new Error(`No handler found for action: ${action}`);
    } 
  } 
}