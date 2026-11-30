import { TestBed } from '@angular/core/testing';
import { IssuesPanelComponent, IssuePanelItem } from './issues-panel.component';

describe('IssuesPanelComponent', () => {
  function create(items: IssuePanelItem[]) {
    const fixture = TestBed.createComponent(IssuesPanelComponent);
    fixture.componentRef.setInput('items', items);
    fixture.detectChanges();
    return { fixture, el: fixture.nativeElement as HTMLElement };
  }

  it('counts errors apart from warnings and notes', () => {
    const { fixture } = create([
      { severity: 'error', text: 'a' },
      { severity: 'warning', text: 'b' },
      { severity: 'info', text: 'c' }
    ]);
    expect(fixture.componentInstance.errorCount()).toBe(1);
    expect(fixture.componentInstance.otherCount()).toBe(2);
  });

  it('reports the picked row and the quick fix by index, and shows a fix button only when labelled', () => {
    const { fixture, el } = create([
      { severity: 'warning', text: 'first' },
      { severity: 'error', text: 'second', fixLabel: 'Fix it' }
    ]);
    const picked: number[] = [];
    const fixed: number[] = [];
    fixture.componentInstance.picked.subscribe(i => picked.push(i));
    fixture.componentInstance.fixed.subscribe(i => fixed.push(i));

    const texts = el.querySelectorAll<HTMLButtonElement>('.issue-text');
    texts[1].click();
    const fixes = el.querySelectorAll<HTMLButtonElement>('.issue .btn');
    expect(fixes.length).toBe(1);
    fixes[0].click();

    expect(picked).toEqual([1]);
    expect(fixed).toEqual([1]);
  });

  it('collapses the list from the header', () => {
    const { fixture, el } = create([{ severity: 'warning', text: 'x' }]);
    el.querySelector<HTMLButtonElement>('.issues-head')!.click();
    fixture.detectChanges();
    expect(el.querySelector('.issue-list')).toBeNull();
  });
});
