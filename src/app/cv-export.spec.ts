import { esportaPdf } from './cv-export';

describe('esportaPdf', () => {
  it('prints a copy of the page without the export button, then restores the title', async () => {
    const pagina = document.createElement('article');
    pagina.className = 'cv-page';
    pagina.innerHTML = '<div class="cv-no-export"><button>Download</button></div><h1>Andrea</h1>';
    document.title = 'NextNStream';

    let html = '';
    let titoloDuranteLaStampa = '';
    const print = vi.fn(function (this: Window) {
      html = this.document.body.innerHTML;
      titoloDuranteLaStampa = document.title;
      this.dispatchEvent(new Event('afterprint'));
    });
    const append = document.body.append.bind(document.body);
    vi.spyOn(document.body, 'append').mockImplementation((...nodes) => {
      append(...nodes);
      const iframe = nodes[0] as HTMLIFrameElement;
      iframe.contentWindow!.focus = () => undefined;
      iframe.contentWindow!.print = print.bind(iframe.contentWindow!);
    });

    esportaPdf(pagina, 'Ciccotta_Andrea_CV_2026_December');
    await new Promise((r) => setTimeout(r));

    expect(print).toHaveBeenCalledOnce();
    expect(html).toContain('<h1>Andrea</h1>');
    expect(html).not.toContain('Download');
    expect(titoloDuranteLaStampa).toBe('Ciccotta_Andrea_CV_2026_December');
    expect(document.title).toBe('NextNStream');
    expect(document.querySelector('iframe')).toBeNull();
  });
});
