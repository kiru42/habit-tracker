import { assertLocalDatabaseUrl } from './local-database.js';

describe('assertLocalDatabaseUrl', () => {
  it('accepte localhost et 127.0.0.1', () => {
    expect(assertLocalDatabaseUrl('postgres://u:p@localhost:5433/habit_tracker_dev').hostname).toBe(
      'localhost',
    );
    expect(assertLocalDatabaseUrl('postgres://u:p@127.0.0.1:5433/habit_tracker_dev').hostname).toBe(
      '127.0.0.1',
    );
  });

  it('refuse un hôte non local', () => {
    expect(() => assertLocalDatabaseUrl('postgres://u:p@db.example.com:5432/x')).toThrow(
      /non local.*db\.example\.com/,
    );
  });

  it('refuse une URL invalide ou absente, en nommant la variable', () => {
    expect(() => assertLocalDatabaseUrl('pas une url')).toThrow(/invalide/);
    expect(() => assertLocalDatabaseUrl(undefined, 'DATABASE_ADMIN_URL')).toThrow(/DATABASE_ADMIN_URL/);
  });
});
