import { TestBed } from '@angular/core/testing';
import { PagerComponent } from './pager.component';

describe('PagerComponent', () => {
  function create(page: number, totalPages: number) {
    const fixture = TestBed.createComponent(PagerComponent);
    fixture.componentRef.setInput('page', page);
    fixture.componentRef.setInput('totalPages', totalPages);
    fixture.detectChanges();
    const emitted: number[] = [];
    fixture.componentInstance.pageChange.subscribe(p => emitted.push(p));
    return { fixture, emitted, el: fixture.nativeElement as HTMLElement };
  }

  it('draws nothing for a single page', () => {
    expect(create(1, 1).el.querySelector('nav')).toBeNull();
  });

  it('shows the first and last page around the window, with ellipses', () => {
    const { el } = create(10, 20);
    const labels = Array.from(el.querySelectorAll('.page-btn, .page-ellipsis')).map(b => b.textContent!.trim());
    expect(labels).toEqual(['', '1', '…', '8', '9', '10', '11', '12', '…', '20', '']);
    expect(el.querySelector('[aria-current="page"]')!.textContent!.trim()).toBe('10');
  });

  it('emits only real page changes', () => {
    const { fixture, emitted } = create(1, 3);
    const pager = fixture.componentInstance;
    pager.go(0);
    pager.go(1);
    pager.go(4);
    pager.go(2);
    expect(emitted).toEqual([2]);
  });
});
