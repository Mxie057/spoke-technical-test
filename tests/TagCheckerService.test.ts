import { TagCheckerService } from "../src/services/TagCheckerService";

describe("TagCheckerService", () => {
  let service: TagCheckerService;

  beforeEach(() => {
    service = new TagCheckerService();
  });

  test("Corect: Centred and Bold", () => {
    const input = "The following text<C><B>is centred and in boldface</B></C>";
    const result = service.validate(input);
    expect(result).toBe("Correctly tagged paragraph");
  });

  test("Correct: Ignores malformed tags", () => {
    const input = "<B>This <\\g>is <B>boldface</B> in <<*> a</B> <\\6> <<d>sentence";
    const result = service.validate(input);
    expect(result).toBe("Correctly tagged paragraph");
  });

  test("Incorrect: Detects wrongly nested tags", () => {
    const input = "<B><C> This should be centred and in boldface, but the tags are wrongly nested </B></C>";
    const result = service.validate(input);
    expect(result).toBe("Expected </C> found </B>");
  });

  test("Incorrect: Extra closing tag", () => {
    const input = "<B>This should be in boldface, but there is an extra closing tag</B></C>";
    const result = service.validate(input);
    expect(result).toBe("Expected # found </C>");
  });

  test("Incorrect: Missing closing tag", () => {
    const input = "<B><C>This should be centred and in boldface, but there is a missing closing tag</C>";
    const result = service.validate(input);
    expect(result).toBe("Expected </B> found #");
  });
});