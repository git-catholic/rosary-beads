import { HolyRosaryDisplayComponent } from './holy-rosary-display.component';

class FakePrayerSequence {
  constructor(public currentIndex = 0, private lastIndex = 81) {}
  hasNext(): boolean { return this.currentIndex < this.lastIndex; }
  hasPrevious(): boolean { return this.currentIndex > 0; }
  next(): void { this.currentIndex++; }
  previous(): void { this.currentIndex--; }
}

const makeComponent = (prayer: FakePrayerSequence) => {
  const component = Object.create(HolyRosaryDisplayComponent.prototype) as HolyRosaryDisplayComponent;
  (component as any).currentPrayer = prayer;
  (component as any).updateDisplayAndPositions = () => {};
  return component;
};

describe('HolyRosaryDisplayComponent onSwipeIndex', () => {
  it('moves to the swiped slide when the swiper jumps more than one slide', () => {
    const prayer = new FakePrayerSequence(8, 81);
    const component = makeComponent(prayer);

    component.onSwipeIndex(12); // e.g. quick swipe or tapping a pagination dot
    expect(prayer.currentIndex).toBe(12);

    component.onSwipeIndex(4);
    expect(prayer.currentIndex).toBe(4);
  });

  it('clamps at the start and end of the sequence', () => {
    const prayer = new FakePrayerSequence(2, 5);
    const component = makeComponent(prayer);

    component.onSwipeIndex(99);
    expect(prayer.currentIndex).toBe(5);

    component.onSwipeIndex(-3);
    expect(prayer.currentIndex).toBe(0);
  });

  it('does nothing for an equal or missing index', () => {
    const prayer = new FakePrayerSequence(7, 81);
    const component = makeComponent(prayer);

    component.onSwipeIndex(7);
    expect(prayer.currentIndex).toBe(7);

    component.onSwipeIndex(undefined as any);
    expect(prayer.currentIndex).toBe(7);
  });
});
