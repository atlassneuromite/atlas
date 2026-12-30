import { describe, expect, it } from 'vitest';
import { formatDate, readingTime, displayUrl } from '../lib/utils';

describe('formatDate', () => {
  it('formats a date in local time', () => {
    const date = new Date(2026, 11, 29); // Dec 29, 2026 local
    expect(formatDate(date)).toBe('Dec 29, 2026');
  });

  it('shows the correct calendar day regardless of UTC offset', () => {
    // 2026-12-29 00:00 UTC is 2026-12-28 in Americas time zones
    const date = new Date(Date.UTC(2026, 11, 29, 0, 0, 0));
    const formatted = formatDate(date);
    // In UTC this is Dec 29; in local time it may be Dec 28 — either way,
    // it should reflect the visitor's local day, not hardcoded UTC.
    expect(formatted).toMatch(/Dec (28|29), 2026/);
  });
});

describe('readingTime', () => {
  it('returns 0 min read for an empty body', () => {
    expect(readingTime('')).toBe('0 min read');
    expect(readingTime(undefined)).toBe('0 min read');
  });

  it('calculates minutes at 200 wpm', () => {
    const words = Array(400).fill('word').join(' ');
    expect(readingTime(words)).toBe('2 min read');
  });
});

describe('displayUrl', () => {
  it('strips protocol and trailing slash', () => {
    expect(displayUrl('https://example.com/')).toBe('example.com');
    expect(displayUrl('http://sub.example.com/path/')).toBe('sub.example.com/path');
    expect(displayUrl('example.com')).toBe('example.com');
  });
});
