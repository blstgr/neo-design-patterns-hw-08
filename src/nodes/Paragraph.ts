import { DocNode } from "../interfaces/DocNode";
import { DocRenderer } from "../interfaces/DocRenderer";
import { RenderEventPublisher } from "../RenderEventPublisher";

export class Paragraph implements DocNode {
  constructor(
      private text: string,
      private renderer: DocRenderer
  ) {}

  render(): string {
    const start = performance.now();
    const rendered = this.renderer.renderParagraph(this.text);
    const end = performance.now();

    RenderEventPublisher.notify({
      type: "Paragraph",
      content: rendered,
      renderTime: end - start
    });

    return rendered;
  }
}